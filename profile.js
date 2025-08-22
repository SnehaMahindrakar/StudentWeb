function saveProfile() {
  const name = document.getElementById('name').value.trim();
  const roll = document.getElementById('roll').value.trim();
  const branch = document.getElementById('branch').value.trim();

  if (!name || !roll || !branch) {
    alert("Please fill all fields.");
    return;
  }

  const profileData = { name, roll, branch };
  localStorage.setItem('profileData', JSON.stringify(profileData));
  alert("Profile saved!");

  // Redirect to index (dashboard) page
  window.location.href = 'index.html';
}
