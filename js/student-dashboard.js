// Student Dashboard Interactions

document.addEventListener('DOMContentLoaded', function() {
  // Sidebar section switching
  document.querySelectorAll('.sidebar-menu a[data-section]').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const section = this.getAttribute('data-section');

      // Update active link
      document.querySelectorAll('.sidebar-menu a').forEach(a => a.classList.remove('active'));
      this.classList.add('active');

      // Show selected section
      document.querySelectorAll('.dashboard-section').forEach(sec => sec.classList.add('hidden'));
      const target = document.getElementById(section);
      if (target) target.classList.remove('hidden');

      // Close mobile sidebar
      document.getElementById('sidebar')?.classList.remove('active');
    });
  });

  // Simple Canvas Chart (Demo)
  const canvas = document.getElementById('performanceChart');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#e9ecef';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Demo bars
    const scores = [65, 78, 82, 70, 85];
    const labels = ['Test 1', 'Test 2', 'Test 3', 'Test 4', 'Test 5'];
    const barWidth = 50;
    const gap = 30;

    scores.forEach((score, i) => {
      const x = 40 + i * (barWidth + gap);
      const height = (score / 100) * 160;
      ctx.fillStyle = '#2e7d32';
      ctx.fillRect(x, 180 - height, barWidth, height);
      ctx.fillStyle = '#333';
      ctx.font = '12px sans-serif';
      ctx.fillText(labels[i], x, 195);
      ctx.fillText(score + '%', x + 10, 170 - height);
    });
  }

  // Certificate status (Accounting only)
  const cert = JSON.parse(localStorage.getItem('dos_accounting_cert') || 'null');
  const certStatus = document.getElementById('certStatus');
  if (certStatus && cert && cert.passed) {
    certStatus.innerHTML = `
      <p style="color:#2e7d32;"><strong>Accounting Certificate Earned!</strong></p>
      <p>Score: ${cert.score}% | Date: ${cert.date}</p>
      <button class="btn btn-primary" onclick="generateCertificate(${cert.score})">View Certificate</button>
    `;
  }
});

function generateCertificate(score) {
  const settings = JSON.parse(localStorage.getItem('dos_cert_settings') || '{}');
  const title = settings.title || 'Certificate of Completion';
  const institute = settings.institute || 'DOS Multi Services Pvt. Ltd.';
  const template = localStorage.getItem('dos_cert_template');
  
  const win = window.open('', '_blank');
  win.document.write(`
    <html><head><title>Certificate</title>
    <style>body{font-family:Georgia,serif;text-align:center;padding:40px;} .cert{max-width:800px;margin:auto;background:white;padding:40px;border:10px solid #EB2030;} h1{color:#EB2030;} h2{color:#2E7D32;}</style>
    </head><body>
    <div class="cert" ${template ? `style="background-image:url('${template}');background-size:cover;"` : ''}>
      <h1>${title}</h1>
      <p>This is to certify that</p>
      <h2>Student Name</h2>
      <p>has successfully completed the</p>
      <h3>NFRS Based Professional Accounting Training</h3>
      <p style="font-size:1.4rem;">with a score of ${score}%</p>
      <p>Issued by ${institute}</p>
      <p>Date: ${new Date().toLocaleDateString()}</p>
      <p style="margin-top:40px;">_________________<br>Authorized Signature</p>
    </div>
    <p><button onclick="window.print()">Print / Save as PDF</button></p>
    </body></html>`);
  win.document.close();
}
