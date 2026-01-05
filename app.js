const input = document.querySelector("#input");
const ul = document.querySelector("#ol");
const todoBtn = document.querySelector("#addToDO");

const alltodo = [];

function renderTodo() {
  let emptyInnerHtml = "";

  for (let i = 0; i < alltodo.length; i++) {
    emptyInnerHtml += `
    <li>
    <span class="todo-text">${alltodo[i]}</span>
     <div class="btn-Container">
        <button onclick="deleteBtn(${i})" class="delBtn">
            Delete
        </button>
        <button onclick="editBtn(${i})" class="edtBtn">
            Edit
        </button>
    </div>
    </li>
    `;
  }
  ul.innerHTML = emptyInnerHtml;
}

todoBtn.addEventListener("click", () => {
  if (input.value.trim() !== "") {
    alltodo.push(input.value);
    renderTodo();
    input.value = "";
  }
});

input.addEventListener("change", () => {
  if (input.value.trim() !== "") {
    alltodo.push(input.value);
    renderTodo();
    input.value = "";
  }
});

function deleteBtn(chaCha) {
  console.log("delete btn clicked", chaCha);
  alltodo.splice(chaCha, 1);
  renderTodo();
}

function editBtn(index) {
  console.log("edit btn clicked", index);
  const updateBtn = prompt("Enter your update", alltodo[index]);
  alltodo[index] = updateBtn;
  renderTodo();
}

// Theme Toggle Logic
const themeToggleBtn = document.getElementById("themeToggle");
const body = document.body;

// Check localStorage for theme preference
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  body.classList.add("dark-mode");
  themeToggleBtn.textContent = "☀️";
}

themeToggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    themeToggleBtn.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggleBtn.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }
});
