let results = [];
let editIndex = null;

document.getElementById("addBtn").addEventListener("click", addResult);
document.getElementById("updateBtn").addEventListener("click", updateResult);
document.getElementById("search").addEventListener("keyup", renderTable);
document.getElementById("sort").addEventListener("change", renderTable);

function calculateGrade(marks) {
  if (marks >= 90) return "A+";
  if (marks >= 80) return "A";
  if (marks >= 70) return "B";
  if (marks >= 60) return "C";
  if (marks >= 50) return "D";
  return "Fail";
}

function addResult() {
  const name = document.getElementById("name").value;
  const marks = Number(document.getElementById("marks").value);

  if (!name || isNaN(marks)) return alert("Enter valid name & marks!");

  results.push({ name, marks, grade: calculateGrade(marks) });

  clearForm();
  renderTable();
}

function deleteResult(index) {
  results.splice(index, 1);
  renderTable();
}

function editResult(index) {
  const data = results[index];
  document.getElementById("name").value = data.name;
  document.getElementById("marks").value = data.marks;

  editIndex = index;

  document.getElementById("addBtn").classList.add("hidden");
  document.getElementById("updateBtn").classList.remove("hidden");
}

function updateResult() {
  const name = document.getElementById("name").value;
  const marks = Number(document.getElementById("marks").value);

  results[editIndex] = {
    name,
    marks,
    grade: calculateGrade(marks),
  };

  editIndex = null;
  clearForm();
  renderTable();

  document.getElementById("addBtn").classList.remove("hidden");
  document.getElementById("updateBtn").classList.add("hidden");
}

function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("marks").value = "";
}

function renderTable() {
  const searchText = document.getElementById("search").value.toLowerCase();
  const sortType = document.getElementById("sort").value;

  let filtered = results.filter(r =>
    r.name.toLowerCase().includes(searchText)
  );

  if (sortType === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));
  if (sortType === "marks") filtered.sort((a, b) => b.marks - a.marks);
  if (sortType === "grade") filtered.sort((a, b) => a.grade.localeCompare(b.grade));

  const table = document.getElementById("resultTable");
  table.innerHTML = "";

  filtered.forEach((r, i) => {
    table.innerHTML += `
      <tr>
        <td>${r.name}</td>
        <td>${r.marks}</td>
        <td class="grade-${gradeClass(r.grade)}">${r.grade}</td>
        <td>
          <button class="action-btn edit-btn" onclick="editResult(${i})">Edit</button>
          <button class="action-btn delete-btn" onclick="deleteResult(${i})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function gradeClass(grade) {
  return grade === "A+" ? "Aplus" :
         grade === "A"  ? "A" :
         grade === "B"  ? "B" :
         grade === "C"  ? "C" :
         grade === "D"  ? "D" : "Fail";
}
