window.onload = function() {
  // Load marks for chart
  const ctx = document.getElementById('marksChart').getContext('2d');
  const marksData = JSON.parse(localStorage.getItem('marks') || '[]');

  const labels = marksData.map(m => m.subject);
  const data = marksData.map(m => m.marks);

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Marks',
        data,
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true,
          max: 100
        }
      }
    }
  });
};
