// Job Portal Demo Data & Functions

const jobs = [
  {
    id: 1,
    title: "Accounting Instructor",
    category: "teaching",
    location: "Butwal",
    type: "Full-time",
    deadline: "2026-12-31",
    description: "Teach NFRS Accounting, Tally Prime, and Taxation. Experience in accounting software preferred."
  },
  {
    id: 2,
    title: "German Language Teacher (A1-B2)",
    category: "language",
    location: "Butwal",
    type: "Part-time / Full-time",
    deadline: "2026-12-25",
    description: "Teach German language from A1 to B2 levels. Goethe certification preferred."
  },
  {
    id: 3,
    title: "Korean EPS Instructor",
    category: "language",
    location: "Butwal",
    type: "Full-time",
    deadline: "2027-01-15",
    description: "Prepare students for EPS-TOPIK examination. Experience with EPS-UBT preferred."
  },
  {
    id: 4,
    title: "Office Administrator",
    category: "admin",
    location: "Butwal",
    type: "Full-time",
    deadline: "2026-12-20",
    description: "Handle admissions, student records, and general office administration."
  }
];

function renderJobs(list) {
  const container = document.getElementById('jobsList');
  if (!container) return;

  container.innerHTML = list.map(job => `
    <div class="job-card">
      <h3>${job.title}</h3>
      <div class="job-meta">
        <span>📍 ${job.location}</span>
        <span>💼 ${job.type}</span>
        <span>📅 Deadline: ${job.deadline}</span>
      </div>
      <p>${job.description}</p>
      <button class="btn btn-primary" onclick="applyForJob(${job.id}, '${job.title}')">Apply Now</button>
      <button class="btn btn-outline" style="margin-left:10px;" onclick="showJobDetails(${job.id})">View Details</button>
    </div>
  `).join('');

  // Populate apply dropdown
  const select = document.getElementById('applyPosition');
  if (select && select.options.length <= 1) {
    jobs.forEach(job => {
      const opt = document.createElement('option');
      opt.value = job.title;
      opt.textContent = job.title;
      select.appendChild(opt);
    });
  }
}

function filterJobs() {
  const search = document.getElementById('jobSearch')?.value.toLowerCase() || '';
  const category = document.getElementById('jobCategory')?.value || '';
  const filtered = jobs.filter(job =>
    job.title.toLowerCase().includes(search) &&
    (!category || job.category === category)
  );
  renderJobs(filtered);
}

function applyForJob(id, title) {
  document.getElementById('applySection')?.scrollIntoView({ behavior: 'smooth' });
  const select = document.getElementById('applyPosition');
  if (select) select.value = title;
  showNotification(`Applying for: ${title}`, 'info');
}

function showJobDetails(id) {
  const job = jobs.find(j => j.id === id);
  if (job) {
    showNotification(`${job.title}: ${job.description}`, 'info');
  }
}

// Employer Registration
document.addEventListener('DOMContentLoaded', function() {
  const employerForm = document.getElementById('employerForm');
  if (employerForm) {
    employerForm.addEventListener('submit', function(e) {
      e.preventDefault();
      if (!validateForm(this)) return;

      const employer = {
        id: Date.now(),
        company: document.getElementById('companyName').value,
        contact: document.getElementById('contactPerson').value,
        email: document.getElementById('employerEmail').value,
        mobile: document.getElementById('employerMobile').value,
        address: document.getElementById('companyAddress').value,
        status: 'Pending',
        date: new Date().toLocaleDateString()
      };

      let employers = JSON.parse(localStorage.getItem('dos_employers') || '[]');
      employers.push(employer);
      localStorage.setItem('dos_employers', JSON.stringify(employers));

      showNotification('Request submitted! Waiting for admin approval. (Demo)', 'success');
      this.reset();
    });
  }
});

// Update apply form to include Gmail verification note
const originalApply = document.getElementById('applyForm');
if (originalApply) {
  originalApply.addEventListener('submit', function(e) {
    e.preventDefault();
    if (validateForm(this)) {
      const email = this.querySelector('input[type="email"]').value;
      showNotification('Application submitted! Please verify your Gmail: ' + email + ' (Demo OTP sent)', 'success');
      // Simulate OTP verification
      setTimeout(() => {
        showNotification('Gmail verified successfully. Application recorded.', 'success');
      }, 1500);
      this.reset();
    }
  });
}
  renderJobs(jobs);

  const form = document.getElementById('applyForm');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      if (validateForm(this)) {
        showNotification('Application submitted successfully (Demo). You can track status after login.', 'success');
        this.reset();
      }
    });
  }
});
