// 4. The Recoil (Moving the box)
function moveBox() {
  const box = document.getElementById('moving-container');
  const x = Math.random() * 20 - 10;
  const y = Math.random() * 20 - 10;
  box.style.transform = `translate(${x}px, ${y}px)`;
}

// 7. Password Strength (Heat Map)
function checkStrength(input) {
  const bar = document.getElementById('strength-bar');
  const val = input.value.length;
  bar.style.height = "5px";
  bar.style.width = (val * 10) + "%";
  bar.style.backgroundColor = val > 8 ? "green" : "red";
}

// 9. Table Builder Function
const tableForm = document.getElementById('table-form');
const resultTable = document.getElementById('result-table').querySelector('tbody');

tableForm.addEventListener('submit', function(e) {
  e.preventDefault(); // Stop page reload
  
  const data = document.getElementById('cell-data').value;
  
  // Create a physical table row
  const newRow = document.createElement('tr');
  const newCell = document.createElement('td');
  newCell.textContent = data;
  
  newRow.appendChild(newCell);
  resultTable.appendChild(newRow);
  
  tableForm.reset(); // Clear the input
});