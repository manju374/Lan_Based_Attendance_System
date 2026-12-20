document.getElementById("attendanceForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const studentId = document.getElementById("studentId").value.trim();
  const studentName = document.getElementById("studentName").value.trim();

  if (!studentId || !studentName) {
    alert("Please fill in both fields.");
    return;
  }

  try {
    const response = await fetch("http://localhost:3000/api/mark", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ student_id: studentId, student_name: studentName }),
    });

    const result = await response.json();
    const statusEl = document.getElementById("statusMessage");

    if (response.ok) {
      statusEl.textContent = "Attendance marked successfully!";
      statusEl.style.color = "green";
      document.getElementById("attendanceForm").reset();
    } else {
      statusEl.textContent = result.error || "Error marking attendance.";
      statusEl.style.color = "red";
    }
  } catch (error) {
    console.error("Error:", error);
    document.getElementById("statusMessage").textContent = "Server error.";
    document.getElementById("statusMessage").style.color = "red";
  }
});
