// Exam Engine - connects to PHP backend
document.addEventListener('DOMContentLoaded', function() {
  const app = document.getElementById('examApp');
  if (!app) return;

  const attemptId = app.dataset.attempt;
  const duration = parseInt(app.dataset.duration);
  const questions = JSON.parse(app.dataset.questions);
  let current = 0;
  let answers = {};
  let marked = new Set();
  let timeLeft = duration;
  let timer;

  function render() {
    const q = questions[current];
    let opts = '';
    if (q.question_type === 'mcq' || q.question_type === 'audio' || q.question_type === 'image') {
      const options = [q.option_a, q.option_b, q.option_c, q.option_d].filter(Boolean);
      opts = options.map((opt, i) => `
        <label><input type="radio" name="ans" value="${i}" ${answers[q.id] == i ? 'checked' : ''} onchange="saveAnswer(${q.id}, ${i})"> ${opt}</label>
      `).join('');
    } else {
      opts = `<textarea id="textAns" rows="5" style="width:100%;" onchange="saveAnswer(${q.id}, this.value)">${answers[q.id] || ''}</textarea>`;
    }

    const media = (q.image_path ? `<img src="uploads/${q.image_path}" style="max-width:100%; margin:1rem 0;">` : '') +
                  (q.audio_path ? `<audio controls src="uploads/${q.audio_path}" style="margin:1rem 0;"></audio>` : '');

    app.innerHTML = `
      <div class="exam-container">
        <div class="exam-header">
          <span>Q ${current + 1} / ${questions.length}</span>
          <span class="timer" id="timer">${Math.floor(timeLeft/60)}:${(timeLeft%60).toString().padStart(2,'0')}</span>
        </div>
        <div class="question-box">
          <h3>${q.question_text}</h3>
          ${media}
          <div class="options">${opts}</div>
        </div>
        <div class="nav-palette" id="palette"></div>
        <div class="exam-controls">
          <button class="btn btn-outline" onclick="goTo(${current-1})" ${current===0?'disabled':''}>Previous</button>
          <button class="btn btn-outline" onclick="toggleMark(${q.id})">Mark for Review</button>
          <button class="btn btn-primary" onclick="goTo(${current+1})">${current === questions.length-1 ? 'Submit' : 'Next'}</button>
        </div>
      </div>`;
    renderPalette();
  }

  function renderPalette() {
    const p = document.getElementById('palette');
    if (!p) return;
    p.innerHTML = questions.map((q, i) => {
      let cls = 'palette-btn';
      if (answers[q.id] !== undefined) cls += ' answered';
      if (marked.has(q.id)) cls += ' marked';
      if (i === current) cls += ' current';
      return `<button class="${cls}" onclick="goTo(${i})">${i+1}</button>`;
    }).join('');
  }

  window.saveAnswer = function(qid, val) {
    answers[qid] = val;
    fetch('api/save-answer.php', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ attempt_id: attemptId, question_id: qid, answer: val })
    });
  };

  window.toggleMark = function(qid) {
    marked.has(qid) ? marked.delete(qid) : marked.add(qid);
    renderPalette();
  };

  window.goTo = function(i) {
    if (i < 0) return;
    if (i >= questions.length) { submit(); return; }
    current = i;
    render();
  };

  function submit() {
    if (!confirm('Submit test?')) return;
    clearInterval(timer);
    fetch('api/submit-test.php', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ attempt_id: attemptId, answers })
    }).then(r => r.json()).then(data => {
      app.innerHTML = `<div class="results-box"><h2>Test Completed</h2><div class="score-display">${data.percentage}%</div><p>Score: ${data.score} / ${data.total}</p><p>${data.passed ? 'PASSED' : 'FAILED'}</p><a href="student-dashboard.php" class="btn btn-primary">Dashboard</a></div>`;
    });
  }

  timer = setInterval(() => {
    timeLeft--;
    const t = document.getElementById('timer');
    if (t) t.textContent = `${Math.floor(timeLeft/60)}:${(timeLeft%60).toString().padStart(2,'0')}`;
    if (timeLeft <= 0) { clearInterval(timer); submit(); }
  }, 1000);

  render();
});
