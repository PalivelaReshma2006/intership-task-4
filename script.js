function show(id) {
  document.querySelectorAll("section").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function sendMsg(e) {
  e.preventDefault();
  alert("Message Sent!");
}

/* TO-DO */
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((t, i) => {
    list.innerHTML += `
      <li>
        ${t}
        <button onclick="deleteTask(${i})">Delete</button>
      </li>
    `;
  });

  document.getElementById("count").innerText = "Tasks: " + tasks.length;
}

function addTask() {
  let input = document.getElementById("taskInput");
  if (input.value.trim() === "") return;

  tasks.push(input.value);
  input.value = "";
  saveTasks();
}

function deleteTask(i) {
  tasks.splice(i, 1);
  saveTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

renderTasks();

/* PRODUCTS */
const products = [
  { name:"Phone", price:500, category:"electronics", rating:4.5, img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9" },
  { name:"Laptop", price:1000, category:"electronics", rating:4.8, img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8" },
  { name:"Shirt", price:50, category:"clothing", rating:4.2, img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab" },
  { name:"Jeans", price:80, category:"clothing", rating:4.3, img:"https://images.unsplash.com/photo-1542272604-787c3835535d" },
  { name:"Headphones", price:150, category:"electronics", rating:4.6, img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e" },
  { name:"Smart Watch", price:200, category:"electronics", rating:4.7, img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30" }
];

let filtered = [...products];

function display(arr) {
  let box = document.getElementById("productBox");
  box.innerHTML = "";

  arr.forEach(p => {
    box.innerHTML += `
      <div class="product">
        <img src="${p.img}">
        <h3>${p.name}</h3>
        <p>$${p.price}</p>
        <p>${p.category}</p>
        <p>⭐ ${p.rating}</p>
      </div>
    `;
  });
}

function filterProducts() {
  let val = document.getElementById("filter").value;
  filtered = val === "all" ? products : products.filter(p => p.category === val);
  display(filtered);
}

function sortProducts(type) {
  if(type === "low") filtered.sort((a,b)=>a.price-b.price);
  if(type === "high") filtered.sort((a,b)=>b.price-a.price);
  display(filtered);
}

function searchProducts(text) {
  let result = filtered.filter(p =>
    p.name.toLowerCase().includes(text.toLowerCase())
  );
  display(result);
}

display(products);