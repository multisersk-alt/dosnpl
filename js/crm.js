// CRM Demo Data & Functions

let leads = [
  { id: 1, name: "Ram Sharma", mobile: "9841234567", email: "ram@email.com", department: "Accounting", course: "NFRS", source: "Facebook", staff: "Admin", followup: "2026-12-15", status: "Interested", remarks: "Wants to join next batch" },
  { id: 2, name: "Sita Gurung", mobile: "9856789012", email: "sita@email.com", department: "German", course: "A1", source: "Walk-in", staff: "Teacher", followup: "2026-12-18", status: "New", remarks: "Inquiry about fees" },
  { id: 3, name: "Hari Thapa", mobile: "9801234567", email: "hari@email.com", department: "Korean", course: "EPS", source: "Referral", staff: "Admin", followup: "2026-12-10", status: "Follow-up Required", remarks: "Called once" }
];

function renderLeads(list) {
  const tbody = document.getElementById('leadsTable');
  if (!tbody) return;
  tbody.innerHTML = list.map(lead => `
    <tr>
      <td>${lead.name}</td>
      <td>${lead.mobile}</td>
      <td>${lead.department}</td>
      <td><span class="status-badge status-${lead.status.toLowerCase().replace(' ', '-')}">${lead.status}</span></td>
      <td>${lead.followup || '-'}</td>
      <td>
        <button class="btn btn-outline" style="padding:0.3rem 0.6rem; font-size:0.8rem;" onclick="editLead(${lead.id})">Edit</button>
        <button class="btn btn-outline" style="padding:0.3rem 0.6rem; font-size:0.8rem; color:#dc3545;" onclick="deleteLead(${lead.id})">Delete</button>
      </td>
    </tr>
  `).join('');
}

function filterLeads() {
  const search = document.getElementById('leadSearch')?.value.toLowerCase() || '';
  const status = document.getElementById('leadStatus')?.value || '';
  const dept = document.getElementById('leadDept')?.value || '';
  const filtered = leads.filter(l =>
    (l.name.toLowerCase().includes(search) || l.mobile.includes(search)) &&
    (!status || l.status === status) &&
    (!dept || l.department === dept)
  );
  renderLeads(filtered);
}

function openLeadForm(lead = null) {
  document.getElementById('leadFormBox').classList.remove('hidden');
  document.getElementById('leadFormTitle').textContent = lead ? 'Edit Lead' : 'Add New Lead';
  if (lead) {
    document.getElementById('leadName').value = lead.name;
    document.getElementById('leadMobile').value = lead.mobile;
    document.getElementById('leadEmail').value = lead.email || '';
    document.getElementById('leadDepartment').value = lead.department;
    document.getElementById('leadCourse').value = lead.course || '';
    document.getElementById('leadSource').value = lead.source || '';
    document.getElementById('leadStaff').value = lead.staff || '';
    document.getElementById('leadFollowup').value = lead.followup || '';
    document.getElementById('leadStatusSelect').value = lead.status;
    document.getElementById('leadRemarks').value = lead.remarks || '';
    document.getElementById('leadForm').dataset.editId = lead.id;
  } else {
    document.getElementById('leadForm').reset();
    delete document.getElementById('leadForm').dataset.editId;
  }
}

function editLead(id) {
  const lead = leads.find(l => l.id === id);
  if (lead) openLeadForm(lead);
}

function deleteLead(id) {
  if (confirm('Delete this lead? (Demo only)')) {
    leads = leads.filter(l => l.id !== id);
    filterLeads();
    showNotification('Lead deleted (demo)', 'success');
  }
}

document.addEventListener('DOMContentLoaded', function() {
  // Existing sidebar code is in admin-dashboard.js
  // CRM form handling
  const leadForm = document.getElementById('leadForm');
  if (leadForm) {
    leadForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const data = {
        id: this.dataset.editId ? parseInt(this.dataset.editId) : Date.now(),
        name: document.getElementById('leadName').value,
        mobile: document.getElementById('leadMobile').value,
        email: document.getElementById('leadEmail').value,
        department: document.getElementById('leadDepartment').value,
        course: document.getElementById('leadCourse').value,
        source: document.getElementById('leadSource').value,
        staff: document.getElementById('leadStaff').value,
        followup: document.getElementById('leadFollowup').value,
        status: document.getElementById('leadStatusSelect').value,
        remarks: document.getElementById('leadRemarks').value
      };
      if (this.dataset.editId) {
        const idx = leads.findIndex(l => l.id === data.id);
        if (idx > -1) leads[idx] = data;
        showNotification('Lead updated (demo)', 'success');
      } else {
        leads.push(data);
        showNotification('Lead added (demo)', 'success');
      }
      this.reset();
      document.getElementById('leadFormBox').classList.add('hidden');
      filterLeads();
    });
  }

  // Initial render if CRM section is shown
  setTimeout(() => {
    if (document.getElementById('leadsTable')) filterLeads();
  }, 100);
});
