const input = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const list = document.getElementById("itemList");
const counter = document.getElementById("counter");

// Update Counter
function updateCounter() {
  counter.textContent = "Total Items: " + list.children.length;
}

// Task 1 + 2 (Add Item + Prevent Empty)
addBtn.addEventListener("click", () => {
  const text = input.value.trim();

  if (text === "") {
    alert("Item cannot be empty");
    return;
  }

  const li = document.createElement("li");
  li.textContent = text;

  list.appendChild(li);
  input.value = "";

  updateCounter();
});

// Task 3 (Delete using Event Delegation)
list.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    e.target.remove();
    updateCounter();
  }
});

// Task 4 (Mark Completed)
list.addEventListener("dblclick", (e) => {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("completed");
  }
});

// Task 5 (Clear All)
clearBtn.addEventListener("click", () => {
  list.innerHTML = "";
  updateCounter();
});
