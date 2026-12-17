// Student object with a marks array
const student = {
  name: "Hassaan",
  age: 22,
  city: "Karachi",
  course: "Web Development",
  marks: [85, 78, 92, 88, 76]
};
let studentTotal = 0;
for (let i = 0; i < student.marks.length; i++) studentTotal += student.marks[i];
const studentPercentage = (studentTotal / 500) * 100;
let studentGrade;
if (studentPercentage >= 90) studentGrade = 'A';
else if (studentPercentage >= 80) studentGrade = 'B';
else if (studentPercentage >= 70) studentGrade = 'C';
else if (studentPercentage >= 60) studentGrade = 'D';
else studentGrade = 'F';
console.log(student);
console.log('Total:', studentTotal, 'Percentage:', studentPercentage.toFixed(2) + '%', 'Grade:', studentGrade);
document.getElementById('student-output').innerHTML =
  '<strong>' + student.name + '</strong>, age ' + student.age + ', from ' + student.city + '<br>' +
  'Course: ' + student.course + '<br>' +
  'Marks: [' + student.marks.join(', ') + ']<br>' +
  'Total: <strong>' + studentTotal + ' / 500</strong> &middot; Percentage: <strong>' + studentPercentage.toFixed(2) + '%</strong> &middot; Grade: <strong>' + studentGrade + '</strong>';

// Array of product objects
let products = [
  { id: 1, name: 'Wireless Mouse', price: 2500 },
  { id: 2, name: 'Mechanical Keyboard', price: 8500 },
  { id: 3, name: 'USB-C Hub', price: 4200 },
  { id: 4, name: 'Laptop Stand', price: 3800 },
  { id: 5, name: 'Monitor Light Bar', price: 6900 }
];
let nextId = 6;

function renderProducts(filterText) {
  const list = document.getElementById('product-list');
  const query = (filterText || '').toLowerCase();
  const visible = products.filter(p => p.name.toLowerCase().includes(query));
  if (visible.length === 0) {
    list.innerHTML = '<p>No products match your search.</p>';
  } else {
    let html = '<table><thead><tr><th>Product</th><th>Price (Rs)</th><th></th></tr></thead><tbody>';
    visible.forEach(p => {
      html += '<tr><td>' + p.name + '</td><td>' + p.price.toLocaleString() + '</td>' +
        '<td><button type="button" class="remove-btn" data-id="' + p.id + '">Remove</button></td></tr>';
    });
    html += '</tbody></table>';
    list.innerHTML = html;
  }
  let total = 0;
  for (let i = 0; i < products.length; i++) total += products[i].price;
  document.getElementById('product-total').innerHTML =
    'Showing <strong>' + visible.length + '</strong> of ' + products.length + ' products &middot; Total price of all products: <strong>Rs ' + total.toLocaleString() + '</strong>';
  console.log('Products:', products, 'Total:', total);
}
renderProducts('');

document.getElementById('product-search').addEventListener('input', (event) => {
  renderProducts(event.target.value);
});

document.getElementById('product-list').addEventListener('click', (event) => {
  const btn = event.target.closest('.remove-btn');
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const removed = products.find(p => p.id === id);
  products = products.filter(p => p.id !== id);
  console.log('Removed:', removed);
  renderProducts(document.getElementById('product-search').value);
});

// Add a new product object
document.getElementById('add-btn').addEventListener('click', () => {
  const name = document.getElementById('new-name').value.trim();
  const price = Number(document.getElementById('new-price').value);
  const output = document.getElementById('add-output');
  if (name === '' || isNaN(price) || price < 0) {
    output.classList.add('error');
    output.textContent = 'Enter a product name and a valid price.';
    return;
  }
  const product = { id: nextId++, name: name, price: price };
  products.push(product);
  console.log('Added:', product);
  output.classList.remove('error');
  output.innerHTML = 'Added <strong>' + name + '</strong> (Rs ' + price.toLocaleString() + ') to the list.';
  document.getElementById('new-name').value = '';
  document.getElementById('new-price').value = '';
  renderProducts(document.getElementById('product-search').value);
});

// Array methods playground
let fruits = ['Apple', 'Banana', 'Orange'];
function showFruits() {
  document.getElementById('methods-array').textContent = '[' + fruits.join(', ') + ']';
}
showFruits();
document.querySelectorAll('[data-method]').forEach(btn => {
  btn.addEventListener('click', () => {
    const method = btn.dataset.method;
    const value = document.getElementById('method-value').value.trim();
    const before = '[' + fruits.join(', ') + ']';
    let result = '';
    if (method === 'push') {
      if (value === '') { result = 'Type a value first, then push it.'; }
      else { fruits.push(value); result = 'push("' + value + '") added it to the end.'; }
    } else if (method === 'pop') {
      const removed = fruits.pop();
      result = removed === undefined ? 'The array is already empty.' : 'pop() removed "' + removed + '" from the end.';
    } else if (method === 'splice') {
      if (fruits.length === 0) result = 'Nothing to splice; the array is empty.';
      else { const removed = fruits.splice(1, 1); result = 'splice(1, 1) removed "' + removed[0] + '" at index 1.'; }
    } else if (method === 'indexOf') {
      result = 'indexOf("' + value + '") = ' + fruits.indexOf(value) + (fruits.indexOf(value) === -1 ? ' (not found)' : '');
    } else if (method === 'includes') {
      result = 'includes("' + value + '") = ' + fruits.includes(value);
    } else if (method === 'join') {
      result = 'join(" - ") = "' + fruits.join(' - ') + '"';
    }
    showFruits();
    console.log(method, 'before:', before, 'after:', fruits);
    document.getElementById('methods-output').innerHTML =
      'Before: ' + before + '<br>' + result + '<br>After: [' + fruits.join(', ') + ']';
  });
});
