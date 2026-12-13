// Reusable Mock Test Engine
// Supports Accounting, German, Korean
// Sample questions are demonstration data only

const sampleQuestions = {
  accounting: [
    { id: 1, text: "What does NFRS stand for?", options: ["Nepal Financial Reporting Standards", "National Fiscal Revenue System", "New Financial Rules System", "Nepal Fiscal Reporting Standards"], correct: 0, type: "mcq" },
    { id: 2, text: "Which software is commonly used for accounting in Nepal?", options: ["Tally Prime", "Photoshop", "AutoCAD", "Premiere"], correct: 0, type: "mcq" },
    { id: 3, text: "PAN stands for?", options: ["Permanent Account Number", "Personal Account Number", "Public Account Number", "Private Account Number"], correct: 0, type: "mcq" },
    { id: 4, text: "What is the main purpose of a Trial Balance?", options: ["To check arithmetic accuracy", "To calculate profit", "To prepare tax return", "To record daily transactions"], correct: 0, type: "mcq" },
    { id: 5, text: "VAT is calculated on?", options: ["Value of goods/services", "Profit only", "Salary", "Fixed assets only"], correct: 0, type: "mcq" }
  ],
  german: [
    { id: 1, text: "What does 'Guten Tag' mean?", options: ["Good morning", "Good day", "Good night", "Goodbye"], correct: 1, type: "mcq" },
    { id: 2, text: "Which article is used for 'Haus'?", options: ["der", "die", "das", "den"], correct: 2, type: "mcq" },
    { id: 3, text: "How do you say 'Thank you' in German?", options: ["Bitte", "Danke", "Entschuldigung", "Hallo"], correct: 1, type: "mcq" },
    { id: 4, text: "Listening: (Demo audio question)", options: ["Option A", "Option B", "Option C", "Option D"], correct: 0, type: "audio" },
    { id: 5, text: "Writing task: Describe your daily routine in German. (Demo)", type: "writing" }
  ],
  korean: [
    { id: 1, text: "What is the Korean word for 'Hello'?", options: ["안녕하세요", "감사합니다", "미안합니다", "잘 가"], correct: 0, type: "mcq" },
    { id: 2, text: "EPS-TOPIK is related to?", options: ["Employment in Korea", "Tourism", "University admission", "Business visa"], correct: 0, type: "mcq" },
    { id: 3, text: "Image-based question (Demo)", options: ["A", "B", "C", "D"], correct: 1, type: "image" },
    { id: 4, text: "Listening question with MP3 (Demo)", options: ["1", "2", "3", "4"], correct: 2, type: "audio" },
    { id: 5, text: "Grammar: Choose the correct particle.", options: ["은/는", "이/가", "을/를", "에"], correct: 0, type: "mcq" }
  ]
};

class MockTestEngine {
  constructor(department, containerId) {
    this.department = department;
    // Load custom questions from admin dashboard if available
    const custom = JSON.parse(localStorage.getItem('dos_mcq_' + department) || '[]');
    this.questions = custom.length > 0 ? custom : (sampleQuestions[department] || []);
    this.current = 0;
    this.answers = {};
    this.marked = new Set();
    this.timeLeft = department === 'korean' ? 50 * 60 : 50 * 60; // 50 minutes
    this.timer = null;
    this.container = document.getElementById(containerId);
    this.init();
  }

  init() {
    this.renderStartScreen();
  }

  renderStartScreen() {
    this.container.innerHTML = `
      <div class="exam-container">
        <div class="question-box text-center">
          <h2>${this.department.toUpperCase()} Mock Test</h2>
          <p>Questions: ${this.questions.length} (Demo set)</p>
          <p>Duration: 50 minutes</p>
          <p><em>This is demonstration content. Real questions will come from the backend.</em></p>
          <button class="btn btn-primary" onclick="testEngine.startTest()">Start Test</button>
        </div>
      </div>`;
  }

  startTest() {
    this.renderQuestion();
    this.startTimer();
  }

  startTimer() {
    this.timer = setInterval(() => {
      this.timeLeft--;
      const mins = Math.floor(this.timeLeft / 60);
      const secs = this.timeLeft % 60;
      const timerEl = document.getElementById('timer');
      if (timerEl) timerEl.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
      if (this.timeLeft <= 0) {
        clearInterval(this.timer);
        this.submitTest();
      }
    }, 1000);
  }

  renderQuestion() {
    const q = this.questions[this.current];
    let optionsHtml = '';
    if (q.type === 'mcq' || q.type === 'audio' || q.type === 'image') {
      optionsHtml = q.options.map((opt, i) => `
        <label>
          <input type="radio" name="answer" value="${i}" ${this.answers[q.id] === i ? 'checked' : ''} onchange="testEngine.selectAnswer(${i})">
          ${opt}
        </label>`).join('');
    } else if (q.type === 'writing') {
      optionsHtml = `<textarea id="writingAnswer" rows="6" style="width:100%;" placeholder="Type your answer here...">${this.answers[q.id] || ''}</textarea>`;
    }

    const audioHtml = q.type === 'audio' ? `<p><audio controls><source src="" type="audio/mpeg">Your browser does not support audio. (Demo)</audio></p>` : '';
    const imageHtml = q.type === 'image' ? `<p><img src="https://via.placeholder.com/300x150?text=Demo+Image" alt="Question image" style="max-width:100%;"></p>` : '';

    this.container.innerHTML = `
      <div class="exam-container">
        <div class="exam-header">
          <span>Question ${this.current + 1} of ${this.questions.length}</span>
          <span class="timer" id="timer">50:00</span>
        </div>
        <div class="question-box">
          <h3>Q${this.current + 1}. ${q.text}</h3>
          ${audioHtml}
          ${imageHtml}
          <div class="options">${optionsHtml}</div>
        </div>
        <div class="nav-palette" id="palette"></div>
        <div class="exam-controls">
          <button class="btn btn-outline" onclick="testEngine.prev()" ${this.current === 0 ? 'disabled' : ''}>Previous</button>
          <button class="btn btn-outline" onclick="testEngine.markForReview()">Mark for Review</button>
          <button class="btn btn-primary" onclick="testEngine.next()">${this.current === this.questions.length - 1 ? 'Submit' : 'Next'}</button>
        </div>
      </div>`;
    this.renderPalette();
  }

  renderPalette() {
    const palette = document.getElementById('palette');
    if (!palette) return;
    palette.innerHTML = this.questions.map((q, i) => {
      let cls = 'palette-btn';
      if (this.answers[q.id] !== undefined) cls += ' answered';
      if (this.marked.has(q.id)) cls += ' marked';
      if (i === this.current) cls += ' current';
      return `<button class="${cls}" onclick="testEngine.goTo(${i})">${i + 1}</button>`;
    }).join('');
  }

  selectAnswer(index) {
    this.answers[this.questions[this.current].id] = index;
  }

  markForReview() {
    const id = this.questions[this.current].id;
    if (this.marked.has(id)) this.marked.delete(id);
    else this.marked.add(id);
    this.renderPalette();
  }

  prev() {
    if (this.current > 0) {
      this.saveWriting();
      this.current--;
      this.renderQuestion();
    }
  }

  next() {
    this.saveWriting();
    if (this.current < this.questions.length - 1) {
      this.current++;
      this.renderQuestion();
    } else {
      this.submitTest();
    }
  }

  goTo(index) {
    this.saveWriting();
    this.current = index;
    this.renderQuestion();
  }

  saveWriting() {
    const textarea = document.getElementById('writingAnswer');
    if (textarea) {
      this.answers[this.questions[this.current].id] = textarea.value;
    }
  }

  submitTest() {
    clearInterval(this.timer);
    let correct = 0;
    let totalMcq = 0;
    this.questions.forEach(q => {
      if (q.type === 'mcq' || q.type === 'audio' || q.type === 'image') {
        totalMcq++;
        if (this.answers[q.id] === q.correct) correct++;
      }
    });
    const score = totalMcq ? Math.round((correct / totalMcq) * 100) : 0;

    let certificateHtml = '';
    if (this.department === 'accounting') {
      const settings = JSON.parse(localStorage.getItem('dos_cert_settings') || '{"passScore":50}');
      const passScore = parseInt(settings.passScore) || 50;
      if (score >= passScore) {
        certificateHtml = `
          <div style="margin-top:2rem; padding:1.5rem; border:2px solid #2e7d32; border-radius:8px; background:#f8fff8;">
            <h3 style="color:#2e7d32;">Congratulations! Certificate Generated</h3>
            <p>You scored ${score}% (Required: ${passScore}%)</p>
            <button class="btn btn-primary" onclick="generateCertificate(${score})">View / Download Certificate</button>
          </div>`;
        localStorage.setItem('dos_accounting_cert', JSON.stringify({ score, date: new Date().toLocaleDateString(), passed: true }));
      } else {
        certificateHtml = `
          <div style="margin-top:2rem; padding:1.5rem; border:2px solid #dc3545; border-radius:8px; background:#fff8f8;">
            <h3 style="color:#dc3545;">Certificate Not Generated</h3>
            <p>You scored ${score}%. Minimum required is ${passScore}%.</p>
            <p>Please try again to earn your certificate.</p>
          </div>`;
        localStorage.removeItem('dos_accounting_cert');
      }
    }

    this.container.innerHTML = `
      <div class="results-box">
        <h2>Test Completed</h2>
        <div class="score-display">${score}%</div>
        <p>Correct: ${correct} / ${totalMcq} (MCQ only)</p>
        ${certificateHtml}
        <p style="margin-top:1rem;"><em>Demo results. Writing/Speaking require manual evaluation in the backend.</em></p>
        <button class="btn btn-primary" onclick="location.reload()">Try Again</button>
        <a href="../student-dashboard.html" class="btn btn-outline" style="margin-left:10px;">Back to Dashboard</a>
      </div>`;
  }
}

function generateCertificate(score) {
  const settings = JSON.parse(localStorage.getItem('dos_cert_settings') || '{}');
  const title = settings.title || 'Certificate of Completion';
  const institute = settings.institute || 'DOS Multi Services Pvt. Ltd.';
  const template = localStorage.getItem('dos_cert_template');
  
  const win = window.open('', '_blank');
  win.document.write(`
    <html>
    <head><title>Certificate</title>
    <style>
      body { font-family: 'Georgia', serif; text-align: center; padding: 40px; background: #f9f9f9; }
      .cert { max-width: 800px; margin: 0 auto; background: white; padding: 40px; border: 10px solid #EB2030; box-shadow: 0 0 20px rgba(0,0,0,0.1); }
      h1 { color: #EB2030; font-size: 2.5rem; }
      h2 { color: #2e7d32; }
      .score { font-size: 1.5rem; margin: 20px 0; }
    </style>
    </head>
    <body>
      <div class="cert" ${template ? `style="background-image:url('${template}'); background-size:cover;"` : ''}>
        <h1>${title}</h1>
        <p>This is to certify that</p>
        <h2>Student Name</h2>
        <p>has successfully completed the</p>
        <h3>NFRS Based Professional Accounting Training</h3>
        <div class="score">with a score of ${score}%</div>
        <p>Issued by ${institute}</p>
        <p>Date: ${new Date().toLocaleDateString()}</p>
        <p style="margin-top:40px;">_________________<br>Authorized Signature</p>
      </div>
      <p><button onclick="window.print()">Print / Save as PDF</button></p>
    </body>
    </html>
  `);
  win.document.close();
}

let testEngine;
function startMockTest(department) {
  testEngine = new MockTestEngine(department, 'examRoot');
}
