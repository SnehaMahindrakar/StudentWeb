// Profile
function saveProfile() {
  const name = document.getElementById('name').value.trim();
  const roll = document.getElementById('roll').value.trim();
  const branch = document.getElementById('branch').value.trim();

  if (!name || !roll || !branch) {
    alert("Please fill all fields");
    return;
  }

  const profile = { name, roll, branch };
  localStorage.setItem('profile', JSON.stringify(profile));
  document.getElementById('profileDisplay').innerText = `Saved: ${name}, ${roll}, ${branch}`;

  // Save to backend
  fetch('http://localhost:3000/api/profile', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(profile)
  })
    .then(() => console.log('Profile saved to DB'))
    .catch(e => console.error('Save failed:', e));

  loadProfileHeader();
}

function loadProfileHeader() {
  const profile = JSON.parse(localStorage.getItem('profile'));
  const container = document.getElementById('profileHeader');
  if (profile) {
    const initials = profile.name.split(' ').map(n => n[0].toUpperCase()).join('');
    container.innerHTML = `
      <div class="profile-icon">${initials}</div>
      <div>${profile.name}</div>
    `;
  } else {
    container.innerHTML = `
      <div class="profile-icon">?</div>
      <div>Guest</div>
    `;
  }
}

// Marks
function saveMarks() {
  const subject = document.getElementById('subject').value.trim();
  const marks = parseInt(document.getElementById('marks').value);
  if (!subject || isNaN(marks)) {
    alert("Please enter valid subject and marks");
    return;
  }

  let data = JSON.parse(localStorage.getItem('marks') || '[]');
  data.push({ subject, marks });
  localStorage.setItem('marks', JSON.stringify(data));
  displayMarks();
}

function displayMarks() {
  const data = JSON.parse(localStorage.getItem('marks') || '[]');
  if (data.length === 0) {
    document.getElementById('marksDisplay').innerText = "No marks entered yet.";
  } else {
    document.getElementById('marksDisplay').innerHTML =
      data.map(d => `${d.subject}: ${d.marks}`).join('\n');
  }
}

// Attendance
function saveAttendance() {
  const subject = document.getElementById('attSubject').value.trim();
  const attended = parseInt(document.getElementById('attended').value);
  const total = parseInt(document.getElementById('total').value);

  if (!subject || isNaN(attended) || isNaN(total) || total < attended) {
    alert("Enter valid attendance info");
    return;
  }

  let data = JSON.parse(localStorage.getItem('attendance') || '[]');
  data.push({ subject, attended, total });
  localStorage.setItem('attendance', JSON.stringify(data));
  displayAttendance();
}

function displayAttendance() {
  const data = JSON.parse(localStorage.getItem('attendance') || '[]');
  if (data.length === 0) {
    document.getElementById('attendanceDisplay').innerText = "No attendance data yet.";
  } else {
    document.getElementById('attendanceDisplay').innerHTML =
      data.map(d => `${d.subject}: ${d.attended}/${d.total} (${((d.attended/d.total)*100).toFixed(2)}%)`).join('\n');
  }
}

// SGPA
function calculateSGPA() {
  const gradesStr = document.getElementById('grades').value.trim();
  if (!gradesStr) {
    alert("Enter grades");
    return;
  }

  const grades = gradesStr.split(',').map(s => parseFloat(s.trim())).filter(g => !isNaN(g));
  if (grades.length === 0) {
    alert("Enter valid grades");
    return;
  }

  const sgpa = (grades.reduce((a,b) => a+b, 0)) / grades.length;
  document.getElementById('sgpaResult').innerText = `SGPA: ${sgpa.toFixed(2)}`;
}

// Summary
function displaySummary() {
  const profile = JSON.parse(localStorage.getItem('profile'));
  const marks = JSON.parse(localStorage.getItem('marks') || '[]');
  const attendance = JSON.parse(localStorage.getItem('attendance') || '[]');

  let summaryText = '';

  if (profile) {
    summaryText += `Name: ${profile.name}\nRoll No: ${profile.roll}\nBranch: ${profile.branch}\n\n`;
  } else {
    summaryText += "No profile info.\n\n";
  }

  if (marks.length > 0) {
    summaryText += "Marks:\n";
    marks.forEach(m => {
      summaryText += `${m.subject}: ${m.marks}\n`;
    });
    summaryText += '\n';
  } else {
    summaryText += "No marks data.\n\n";
  }

  if (attendance.length > 0) {
    summaryText += "Attendance:\n";
    attendance.forEach(a => {
      const percent = ((a.attended / a.total) * 100).toFixed(2);
      summaryText += `${a.subject}: ${a.attended}/${a.total} (${percent}%)\n`;
    });
  } else {
    summaryText += "No attendance data.\n";
  }

  document.getElementById('summaryData').innerText = summaryText;
}

window.onload = function () {
  loadProfileHeader();
  if (document.getElementById('marksDisplay')) displayMarks();
  if (document.getElementById('attendanceDisplay')) displayAttendance();
  if (document.getElementById('summaryData')) displaySummary();
};
window.addEventListener("DOMContentLoaded", function () {
  const profileData = localStorage.getItem("studentProfile");

  if (!profileData && window.location.pathname.includes("marks.html")) {
    alert("Please fill out your profile first.");
    window.location.href = "profile.html";
    return;
  }

  if (profileData) {
    const { name, roll, branch } = JSON.parse(profileData);
    const profileDiv = document.getElementById("profileHeader");
    if (profileDiv) {
      profileDiv.innerHTML = `<p><strong>${name}</strong> | Roll No: ${roll} | ${branch}</p>`;
    }
  }
});
