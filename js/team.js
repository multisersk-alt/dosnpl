// OUR TEAM Management (localStorage demo)

let teamMembers = JSON.parse(localStorage.getItem('dos_team') || '[]');
let editingTeamId = null;
let teamPhotoData = '';

function previewTeamPhoto(input) {
  if (!input.files[0]) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    teamPhotoData = e.target.result;
    const preview = document.getElementById('teamPhotoPreview');
    preview.src = teamPhotoData;
    preview.style.display = 'block';
  };
  reader.readAsDataURL(input.files[0]);
}

function openTeamForm(member = null) {
  document.getElementById('teamFormBox').classList.remove('hidden');
  document.getElementById('teamFormTitle').textContent = member ? 'Edit Team Member' : 'Add Team Member';
  editingTeamId = member ? member.id : null;
  teamPhotoData = member?.photo || '';

  document.getElementById('teamName').value = member?.name || '';
  document.getElementById('teamDesignation').value = member?.designation || '';
  document.getElementById('teamDept').value = member?.department || 'Management';
  document.getElementById('teamBio').value = member?.bio || '';
  document.getElementById('teamQual').value = member?.qualification || '';
  document.getElementById('teamExp').value = member?.experience || '';
  document.getElementById('teamPhone').value = member?.phone || '';
  document.getElementById('teamEmail').value = member?.email || '';
  document.getElementById('teamFb').value = member?.facebook || '';
  document.getElementById('teamLi').value = member?.linkedin || '';
  document.getElementById('teamOrder').value = member?.order || (teamMembers.length + 1);
  document.getElementById('teamStatus').value = member?.status || 'active';

  const preview = document.getElementById('teamPhotoPreview');
  if (teamPhotoData) {
    preview.src = teamPhotoData;
    preview.style.display = 'block';
  } else {
    preview.style.display = 'none';
  }
}

function saveTeam(e) {
  e.preventDefault();
  const member = {
    id: editingTeamId || Date.now(),
    name: document.getElementById('teamName').value.trim(),
    designation: document.getElementById('teamDesignation').value.trim(),
    department: document.getElementById('teamDept').value,
    bio: document.getElementById('teamBio').value.trim(),
    qualification: document.getElementById('teamQual').value.trim(),
    experience: document.getElementById('teamExp').value.trim(),
    phone: document.getElementById('teamPhone').value.trim(),
    email: document.getElementById('teamEmail').value.trim(),
    facebook: document.getElementById('teamFb').value.trim(),
    linkedin: document.getElementById('teamLi').value.trim(),
    order: parseInt(document.getElementById('teamOrder').value) || 1,
    status: document.getElementById('teamStatus').value,
    photo: teamPhotoData
  };

  if (!member.name || !member.designation) {
    showNotification('Name and Designation are required', 'error');
    return;
  }

  if (editingTeamId) {
    const idx = teamMembers.findIndex(m => m.id === editingTeamId);
    if (idx > -1) teamMembers[idx] = member;
  } else {
    teamMembers.push(member);
  }

  localStorage.setItem('dos_team', JSON.stringify(teamMembers));
  showNotification('Team member saved (demo)', 'success');
  document.getElementById('teamFormBox').classList.add('hidden');
  renderTeamList();
}

function deleteTeam(id) {
  if (confirm('Delete this team member? (Demo only)')) {
    teamMembers = teamMembers.filter(m => m.id !== id);
    localStorage.setItem('dos_team', JSON.stringify(teamMembers));
    renderTeamList();
    showNotification('Team member deleted', 'success');
  }
}

function renderTeamList() {
  const list = document.getElementById('teamList');
  if (!list) return;
  const sorted = [...teamMembers].sort((a, b) => a.order - b.order);
  list.innerHTML = sorted.map(m => `
    <div style="display:flex; align-items:center; gap:1rem; padding:0.75rem; border-bottom:1px solid #eee;">
      <img src="${m.photo || 'assets/images/logo-circular.jpg'}" style="width:50px; height:50px; object-fit:cover; border-radius:50%;">
      <div style="flex:1;">
        <strong>${m.name}</strong> — ${m.designation}<br>
        <small>${m.department} | ${m.status}</small>
      </div>
      <button class="btn btn-outline" style="padding:0.3rem 0.6rem;" onclick="openTeamForm(${JSON.stringify(m).replace(/"/g, '"')})">Edit</button>
      <button class="btn btn-outline" style="padding:0.3rem 0.6rem; color:#dc3545;" onclick="deleteTeam(${m.id})">Delete</button>
    </div>
  `).join('') || '<p>No team members yet. Click "Add New Team Member".</p>';
}

document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('teamForm');
  if (form) form.addEventListener('submit', saveTeam);
  setTimeout(renderTeamList, 200);
});
