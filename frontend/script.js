async function fetchAttendance() {
  try {
    const response = await fetch('http://10.240.247.242:3000/api/attendance');
    const data = await response.json();
    const tableBody = document.querySelector('#attendanceTable tbody');

    tableBody.innerHTML = '';

    data.forEach((record) => {
      const row = document.createElement('tr');

      const idCell = document.createElement('td');
      idCell.textContent = record.student_id;

      const nameCell = document.createElement('td');
      nameCell.textContent = record.student_name;

      const timestampCell = document.createElement('td');
      const timestamp = new Date(record.timestamp);
      timestampCell.textContent = timestamp.toLocaleString();

      row.appendChild(idCell);
      row.appendChild(nameCell);
      row.appendChild(timestampCell);

      tableBody.appendChild(row);
    });

  } catch (error) {
    console.error('Error fetching attendance:', error);
  }
}

fetchAttendance();

setInterval(fetchAttendance, 2000);
