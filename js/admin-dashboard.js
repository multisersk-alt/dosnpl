// Admin Dashboard Interactions

function showSection(id) {
  document.querySelectorAll('.dashboard-section').forEach(sec => sec.classList.add('hidden'));
  document.getElementById(id)?.classList.remove('hidden');
  document.querySelectorAll('.sidebar-menu a').forEach(a => a.classList.remove('active'));
  document.querySelector(`[data-section="${id}"]`)?.classList.add('active');
  document.getElementById('sidebar')?.classList.remove('active');
}

document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.sidebar-menu a[data-section]').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      showSection(this.getAttribute('data-section'));
    });
  });
});

// Google Map Settings
function saveMapSettings() {
  const embed = document.getElementById('mapEmbed').value.trim();
  const directions = document.getElementById('mapDirections').value.trim();
  const height = document.getElementById('mapHeight').value || 350;

  if (!embed.includes('google.com/maps')) {
    showNotification('Please enter a valid Google Maps embed URL', 'error');
    return;
  }

  const settings = { embed, directions, height };
  localStorage.setItem('dos_map_settings', JSON.stringify(settings));
  showNotification('Map settings saved. Refresh Contact page to see changes.', 'success');

  // Preview
  document.getElementById('mapPreview').innerHTML = `
    <iframe src="${embed}" width="100%" height="${height}" style="border:0;" loading="lazy"></iframe>
  `;
}

document.addEventListener('DOMContentLoaded', function() {
  const saved = JSON.parse(localStorage.getItem('dos_map_settings') || 'null');
  if (saved) {
    if (saved.embed) document.getElementById('mapEmbed').value = saved.embed;
    if (saved.directions) document.getElementById('mapDirections').value = saved.directions;
    if (saved.height) document.getElementById('mapHeight').value = saved.height;
  }
});
function renderEmployers() {
  const tbody = document.getElementById('employersTable');
  if (!tbody) return;
  const employers = JSON.parse(localStorage.getItem('dos_employers') || '[]');
  tbody.innerHTML = employers.map(emp => `
    <tr>
      <td>${emp.company}</td>
      <td>${emp.contact}</td>
      <td>${emp.email}</td>
      <td><span class="status-badge status-${emp.status.toLowerCase()}">${emp.status}</span></td>
      <td>
        ${emp.status === 'Pending' ? `
          <button class="btn btn-primary" style="padding:0.3rem 0.6rem; font-size:0.8rem;" onclick="approveEmployer(${emp.id})">Approve</button>
          <button class="btn btn-outline" style="padding:0.3rem 0.6rem; font-size:0.8rem; color:#dc3545;" onclick="rejectEmployer(${emp.id})">Reject</button>
        ` : emp.status}
      </td>
    </tr>
  `).join('') || '<tr><td colspan="5">No employer requests yet.</td></tr>';
}

function approveEmployer(id) {
  let employers = JSON.parse(localStorage.getItem('dos_employers') || '[]');
  const emp = employers.find(e => e.id === id);
  if (emp) {
    emp.status = 'Approved';
    localStorage.setItem('dos_employers', JSON.stringify(employers));
    showNotification(emp.company + ' approved to post jobs', 'success');
    renderEmployers();
  }
}

function rejectEmployer(id) {
  let employers = JSON.parse(localStorage.getItem('dos_employers') || '[]');
  const emp = employers.find(e => e.id === id);
  if (emp) {
    emp.status = 'Rejected';
    localStorage.setItem('dos_employers', JSON.stringify(employers));
    showNotification(emp.company + ' rejected', 'error');
    renderEmployers();
  }
}

document.addEventListener('DOMContentLoaded', function() {
  setTimeout(renderEmployers, 300);
});
function saveSocialLinks() {
  const links = {
    facebook: document.getElementById('socialFacebook').value.trim(),
    instagram: document.getElementById('socialInstagram').value.trim(),
    youtube: document.getElementById('socialYoutube').value.trim(),
    tiktok: document.getElementById('socialTiktok').value.trim(),
    linkedin: document.getElementById('socialLinkedin').value.trim(),
    whatsapp: document.getElementById('socialWhatsapp').value.trim()
  };
  localStorage.setItem('dos_social_links', JSON.stringify(links));
  showNotification('Social media links saved. Refresh any page to see them in the footer.', 'success');
}

document.addEventListener('DOMContentLoaded', function() {
  const links = JSON.parse(localStorage.getItem('dos_social_links') || '{}');
  if (links.facebook) document.getElementById('socialFacebook').value = links.facebook;
  if (links.instagram) document.getElementById('socialInstagram').value = links.instagram;
  if (links.youtube) document.getElementById('socialYoutube').value = links.youtube;
  if (links.tiktok) document.getElementById('socialTiktok').value = links.tiktok;
  if (links.linkedin) document.getElementById('socialLinkedin').value = links.linkedin;
  if (links.whatsapp) document.getElementById('socialWhatsapp').value = links.whatsapp;
});
function previewCertTemplate(input) {
  if (!input.files[0]) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    document.getElementById('certPreview').src = e.target.result;
    document.getElementById('certPreview').style.display = 'block';
    localStorage.setItem('dos_cert_template', e.target.result);
  };
  reader.readAsDataURL(input.files[0]);
}

function saveCertSettings() {
  const settings = {
    passScore: document.getElementById('passScore').value || 50,
    title: document.getElementById('certTitle').value,
    institute: document.getElementById('certInstitute').value
  };
  localStorage.setItem('dos_cert_settings', JSON.stringify(settings));
  showNotification('Certificate rules saved. Passing score: ' + settings.passScore + '%', 'success');
}

document.addEventListener('DOMContentLoaded', function() {
  const settings = JSON.parse(localStorage.getItem('dos_cert_settings') || '{}');
  if (settings.passScore) document.getElementById('passScore').value = settings.passScore;
  if (settings.title) document.getElementById('certTitle').value = settings.title;
  if (settings.institute) document.getElementById('certInstitute').value = settings.institute;
  const template = localStorage.getItem('dos_cert_template');
  if (template) {
    document.getElementById('certPreview').src = template;
    document.getElementById('certPreview').style.display = 'block';
  }
});
function addMcq() {
  const dept = document.getElementById('mcqDept').value;
  const text = document.getElementById('mcqText').value.trim();
  const options = [
    document.getElementById('opt0').value,
    document.getElementById('opt1').value,
    document.getElementById('opt2').value,
    document.getElementById('opt3').value
  ];
  const correct = parseInt(document.getElementById('mcqCorrect').value);
  if (!text || options.some(o => !o)) return showNotification('Fill all fields', 'error');

  let questions = JSON.parse(localStorage.getItem('dos_mcq_' + dept) || '[]');
  questions.push({ id: Date.now(), text, options, correct, type: 'mcq' });
  localStorage.setItem('dos_mcq_' + dept, JSON.stringify(questions));
  showNotification('Question added for ' + dept, 'success');
  document.getElementById('mcqText').value = '';
  ['opt0','opt1','opt2','opt3'].forEach(id => document.getElementById(id).value = '');
  renderMcqList();
}

function renderMcqList() {
  const dept = document.getElementById('mcqDept')?.value || 'accounting';
  const list = document.getElementById('mcqList');
  if (!list) return;
  const questions = JSON.parse(localStorage.getItem('dos_mcq_' + dept) || '[]');
  list.innerHTML = questions.map((q, i) => `
    <div style="padding:0.75rem; border-bottom:1px solid #eee;">
      <strong>Q${i+1}:</strong> ${q.text}<br>
      <small>Correct: ${['A','B','C','D'][q.correct]}</small>
      <button onclick="deleteMcq('${dept}', ${q.id})" style="float:right; color:red; border:none; background:none; cursor:pointer;">Delete</button>
    </div>`).join('') || '<p>No custom questions yet.</p>';
}

function deleteMcq(dept, id) {
  let questions = JSON.parse(localStorage.getItem('dos_mcq_' + dept) || '[]');
  questions = questions.filter(q => q.id !== id);
  localStorage.setItem('dos_mcq_' + dept, JSON.stringify(questions));
  renderMcqList();
}

document.getElementById('mcqDept')?.addEventListener('change', renderMcqList);

// News Management
function addNews() {
  const title = document.getElementById('newsTitle').value.trim();
  const content = document.getElementById('newsContent').value.trim();
  if (!title || !content) return showNotification('Fill title and content', 'error');
  let news = JSON.parse(localStorage.getItem('dos_news') || '[]');
  news.unshift({ id: Date.now(), title, content, date: new Date().toLocaleDateString() });
  localStorage.setItem('dos_news', JSON.stringify(news));
  showNotification('News published', 'success');
  document.getElementById('newsTitle').value = '';
  document.getElementById('newsContent').value = '';
  renderNewsList();
}

function renderNewsList() {
  const list = document.getElementById('newsList');
  if (!list) return;
  const news = JSON.parse(localStorage.getItem('dos_news') || '[]');
  list.innerHTML = news.map(n => `
    <div style="padding:0.75rem; border-bottom:1px solid #eee;">
      <strong>${n.title}</strong> <small>(${n.date})</small><br>
      <p>${n.content}</p>
      <button onclick="deleteNews(${n.id})" style="color:red; border:none; background:none; cursor:pointer;">Delete</button>
    </div>`).join('') || '<p>No custom news yet.</p>';
}

function deleteNews(id) {
  let news = JSON.parse(localStorage.getItem('dos_news') || '[]');
  news = news.filter(n => n.id !== id);
  localStorage.setItem('dos_news', JSON.stringify(news));
  renderNewsList();
}

document.addEventListener('DOMContentLoaded', function() {
  setTimeout(() => {
    renderMcqList();
    renderNewsList();
  }, 200);
});
function updatePhoto(input, key) {
  if (!input.files || !input.files[0]) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    const dataUrl = e.target.result;
    localStorage.setItem('dos_photo_' + key, dataUrl);
    const preview = document.getElementById('preview-' + key);
    if (preview) preview.src = dataUrl;
    showNotification(key + ' photo updated for preview', 'success');
  };
  reader.readAsDataURL(input.files[0]);
}

// Load saved photos on dashboard open
document.addEventListener('DOMContentLoaded', function() {
  ['founder1','founder2','hero','accounting','german','korean'].forEach(key => {
    const saved = localStorage.getItem('dos_photo_' + key);
    const preview = document.getElementById('preview-' + key);
    if (saved && preview) preview.src = saved;
  });
});
function previewPhotos(input) {
  const grid = document.getElementById('mediaGrid');
  Array.from(input.files).forEach(file => {
    const reader = new FileReader();
    reader.onload = function(e) {
      const item = document.createElement('div');
      item.className = 'media-item';
      item.innerHTML = `
        <img src="${e.target.result}" alt="Preview">
        <div class="info">${file.name}</div>
        <div class="media-actions">
          <button onclick="this.parentElement.parentElement.remove()">✕</button>
        </div>`;
      grid.appendChild(item);
    };
    reader.readAsDataURL(file);
  });
  showNotification('Photo preview added (local only)', 'success');
}

function previewVideo(input) {
  if (!input.files[0]) return;
  const grid = document.getElementById('mediaGrid');
  const url = URL.createObjectURL(input.files[0]);
  const item = document.createElement('div');
  item.className = 'media-item';
  item.innerHTML = `
    <video src="${url}" controls style="width:100%; height:140px;"></video>
    <div class="info">${input.files[0].name}</div>
    <div class="media-actions">
      <button onclick="this.parentElement.parentElement.remove()">✕</button>
    </div>`;
  grid.appendChild(item);
  showNotification('Video preview added (local only)', 'success');
}

function addYoutube() {
  const url = document.getElementById('youtubeUrl').value.trim();
  if (!url) return showNotification('Enter a YouTube URL', 'error');
  const grid = document.getElementById('mediaGrid');
  const item = document.createElement('div');
  item.className = 'media-item';
  item.innerHTML = `
    <div style="height:140px; background:#000; color:white; display:flex; align-items:center; justify-content:center;">YouTube Video</div>
    <div class="info">${url}</div>
    <div class="media-actions">
      <button onclick="this.parentElement.parentElement.remove()">✕</button>
    </div>`;
  grid.appendChild(item);
  document.getElementById('youtubeUrl').value = '';
  showNotification('YouTube video added to preview', 'success');
}
