console.log("Lets write js");
let editingIndex = -1;
let currentInvoice = null;

const activeItems = ["bg-[#383838]", "text-[#18C8B8]"];
const inactiveItems = ["bg-[#383838]", "text-[#18C8B8]"];
const navItems = document.querySelectorAll(".nav li");
navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navItems.forEach((ni) => {
      ni.classList.remove(...inactiveItems);
    });
    item.classList.add(...activeItems);
  });
});
document.getElementById("nav-expenses").classList.add(...activeItems);

const today = new Date().toDateString();
const cancelBtn = document.getElementById("cancel-btn");
const allInputs = [
  "input-merchant",
  "input-date",
  "input-total",
  "input-category",
  "input-description",
  "input-employee",
  "input-subject",
];
cancelBtn.addEventListener("click", () => {
  allInputs.forEach((inputs) => {
    document.getElementById(inputs).value = "";
  });
  document.getElementById("check-reimbursable").checked = false;
  document.getElementById("check-yes").checked = false;
  document.getElementById("check-no").checked = false;
  document.getElementById("input-date").value = today;
  resetDropZone();
  editingIndex = -1;
  document.querySelector(".upper h1").textContent = "New Expense";
});
document.getElementById("input-date").value = today;

//If i want to make the checkboxes work like radio buttons, when i want to match ui/ux design, i can use this code to make sure only one of the checkboxes is checked at a time.
// const checkYes = document.getElementById("check-yes");
// const checkNo  = document.getElementById("check-no");
// checkYes.addEventListener("change", () => {
//   if (checkYes.checked) {
//     checkNo.checked = false;
//   }
// });
// checkNo.addEventListener("change", () => {
//   if (checkNo.checked) {
//     checkYes.checked = false;
//   }
// });

document.getElementById("save-draft").addEventListener("click", () => {
  const draft = {};
  allInputs.forEach((id) => (draft[id] = document.getElementById(id).value));
  draft["check-reimbursable"] = document.getElementById("check-reimbursable").checked;
  draft["check-yes"] = document.getElementById("check-yes").checked;
  draft["check-no"] = document.getElementById("check-no").checked;
  localStorage.setItem("expenseDraft", JSON.stringify(draft));
  alert("Draft Saved");
});
// BLOCK 2 : LOAD from localStorage on page refresh
const saved = JSON.parse(localStorage.getItem("expenseDraft"));
if (saved) {
  allInputs.forEach((id) => (document.getElementById(id).value = saved[id] || ""));
  document.getElementById("check-reimbursable").checked = saved["check-reimbursable"];
  document.getElementById("check-yes").checked = saved["check-no"];
  document.getElementById("check-no").checked = saved["check-no"];
}

const dropzone = document.getElementById("drop-zone");
const fileinput = document.createElement("input");
fileinput.type = "file";
fileinput.accept = "images/*,.pdf";
fileinput.style.display = "none";
document.body.appendChild(fileinput);

dropzone.addEventListener("click", () => {
  fileinput.click();
});
dropzone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropzone.classList.add("border-[#00D8C0]");
});
dropzone.addEventListener("dragleave", () => {
  dropzone.classList.remove("border-[#00D0C0]");
});
dropzone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropzone.classList.remove("border-[#00D0C0]");
  const file = e.dataTransfer.files[0];
  showPreview(file);
});
fileinput.addEventListener("change", () => {
  const file = fileinput.files[0];
  showPreview(file);
});
function showPreview(file) {
  if (!file) return;
  dropzone.innerHTML = "";
  if (file.type.startsWith("image/")) {
    const reader = new FileReader();
    reader.onload = (e) => {
      currentInvoice = { type: "image", data: e.target.result };
      const img = document.createElement("img");
      img.src = e.target.result;
      img.className = "max-w-[35vh] h-auto rounded-md object-fit";
      dropzone.appendChild(img);
    };
    reader.readAsDataURL(file);
  } else {
    currentInvoice = { type: "pdf", data: file.name };
    const icon = document.createElement("span");
    icon.className = "material-symbols-outlined text-[#00D8C0] text-4xl";
    icon.textContent = "description";
    const name = document.createElement("p");
    name.textContent = file.name;
    //  file.name → the actual filename e.g., "invoice_march.pdf"
    name.className = "text-sm text-[#989898] mt-2 px-4 text-center";
    dropzone.appendChild(icon);
    dropzone.appendChild(name);
  }
}
function resetDropZone() {
  dropzone.innerHTML = `
  <span class="material-symbols-outlined">add</span>
  <p>Upload Your Invoice</p>`;
  fileinput.value = "";
  currentInvoice = null;
}

document.getElementById("save-btn").addEventListener("click", () => {
  console.log("save button clicked");
  const isvalid = [
    "input-subject",
    "input-merchant",
    "input-total",
    "input-category",
    "input-employee",
    "input-date",
  ].every((id) => document.getElementById(id).value.trim() !== "");
  if (!isvalid) {
    showToast("⚠️ Please fill all required fields!", "error");
    return;
  }
  const expense = {};
  allInputs.forEach((id) => (expense[id] = document.getElementById(id).value));
  expense["check-reimbursable"] = document.getElementById("check-reimbursable").checked;
  expense["invoice"] = currentInvoice;
  const allExpenses = JSON.parse(localStorage.getItem("expenses")) || [];
  const wasEditing = editingIndex >= 0;
  if (editingIndex >= 0) {
    allExpenses[editingIndex] = expense;
    editingIndex = -1;
    document.querySelector(".upper h1").textContent = "New Expense";
  } else {
    allExpenses.push(expense);
  }
  localStorage.setItem("expenses", JSON.stringify(allExpenses));
  localStorage.removeItem("expenseDraft");
  document.getElementById("cancel-btn").click();
  showToast(wasEditing ? "✅ Expense Updated!" : "✅ Expense Saved!");
});
function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.textContent = message;
  toast.className = `fixed bottom-6 right-6 px-4 py-2 rounded-lg text-white text-sm z-50
    ${type === "error" ? "bg-red-500" : "bg-[#00D8C0]"}`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

const expenseView = document.getElementById("expense-view");
const homeView = document.getElementById("home-view");
document.getElementById("nav-home").addEventListener("click", () => {
  expenseView.classList.add("hidden");
  homeView.classList.remove("hidden");
  renderHome();
});
document.getElementById("nav-expenses").addEventListener("click", () => {
  homeView.classList.add("hidden");
  expenseView.classList.remove("hidden");
});
function renderHome() {
  const allExpenses = JSON.parse(localStorage.getItem("expenses")) || [];

  // ✅ FIX 2: return ONLY when array is empty
  if (allExpenses.length === 0) {
    homeView.innerHTML = `<p class="text-[#989898] w-[80vw] p-4">No expenses yet. Fill the Expense form to add one!</p>`;
    return;
  }
  let html = `
    <h2 class="text-lg font-bold mb-4 text-white w-[59vw]">All Expenses</h2>
    <table class="w-full text-sm text-left border-collapse ">
      <thead>
        <tr class="text-[#00D8C0] border-b border-[#383838]">
          <th class="py-2 pr-4">Subject</th>
          <th class="py-2 pr-4">Merchant</th>
          <th class="py-2 pr-4">Date</th>
          <th class="py-2 pr-4">Total</th>
          <th class="py-2 pr-4">Category</th>
          <th class="py-2 pr-4">Reimbursable</th>
          <th class="py-2 pr-4">Media</th>
          <th class="py-2 pr-4">Edit</th>
          <th class="py-2 pr-4">Delete</th>
        </tr>
      </thead>
      <tbody>
  `;

  allExpenses.forEach((exp, index) => {
    const inv = exp["invoice"];
    const invoiceHTML = inv
      ? inv.type === "Image"
        ? `<img src="${inv.data}" class="h-8 w-8 rounded object-cover" />`
        : // base64 image → tiny thumbnail
          `<span class="material-symbols-outlined text-[#00D8C0] text-sm">description</span>`
      : // PDF → document icon
        `<span class="text-[#989898]">—</span>`;

    html += `
      <tr class="border-b border-[#282828] hover:bg-[#202020] w-[59vw]">
        <td class="py-2 pr-4">${exp["input-subject"] || "—"}</td>
        <td class="py-2 pr-4">${exp["input-merchant"] || "—"}</td>
        <td class="py-2 pr-4">${exp["input-date"] || "—"}</td>
        <td class="py-2 pr-4 text-[#00D8C0] font-bold">${exp["input-total"] || "—"}</td>
        <td class="py-2 pr-4">${exp["input-category"] || "—"}</td>
        <td class="py-2 pr-4">${exp["check-reimbursable"] ? "✅ Yes" : "❌ No"}</td>
        <td class="py-2 pr-4">${invoiceHTML}</td>
        <td class="py-2 pr-4">
        <button onclick="editExpense(${index})" class="px-2 py-2 text-[#00D8C0] rounded-md hover:bg-[#303030] cursor-pointer">
          <span class="material-symbols-outlined">edit</span>
        </button>
        </td>
        <td class="py-2 pr-4">
        <button onclick="deleteExpense(${index})" class="px-2 py-2 text-[#00D8C0] rounded-md hover:bg-[#303030] cursor-pointer">
          <span class="material-symbols-outlined">delete</span>
        </button>
        </td>
        </div>
        </td>
      </tr>`;
  });
  html += `</tbody></table>`;
  homeView.innerHTML = html;
}
function editExpense(index) {
  const allExpenses = JSON.parse(localStorage.getItem("expenses")) || [];
  const exp = allExpenses[index];
  allInputs.forEach((id) => {
    document.getElementById(id).value = exp[id] || "";
  });
  document.getElementById("check-reimbursable").checked = exp["check-reimbursable"];
  if (exp["invoice"]) {
    const inv = exp["invoice"];
    currentInvoice = inv;
    dropzone.innerHTML = "";
    if (inv.type === "image") {
      const img = document.createElement("img");
      img.src = inv.data;
      img.className = "max-h-[35vh] rounded-md object-fit";
      dropzone.appendChild(img);
    } else {
      const icon = document.createElement("span");
      icon.className = "material-symbols-outlined text-[#00D8C0] text-4xl";
      icon.textContent = "description";
      const name = document.createElement("p");
      name.textContent = inv.data;
      name.className = "text-sm text-[#989898] mt-2 px-4 text-center";
      dropzone.appendChild(icon);
      dropzone.appendChild(name);
    }
  } else {
    resetDropZone();
  }
  editingIndex = index;
  homeView.classList.add("hidden");
  expenseView.classList.remove("hidden");
  document.querySelector(".upper h1").textContent = "Edit Expense";
  navItems.forEach((ni) => ni.classList.remove(...activeItems));
  document.getElementById("nav-expenses").classList.add(...activeItems);
}
function deleteExpense(index) {
  const confimed = confirm("Are you sure you want to delete this expense?");
  if (!confimed) return;
  const allExpenses = JSON.parse(localStorage.getItem("expenses")) || [];
  allExpenses.splice(index, 1);
  localStorage.setItem("expenses", JSON.stringify(allExpenses));
  renderHome();
}
allInputs.forEach((id) => {
  const el = document.getElementById(id);
  // grab each input/textarea

  el.addEventListener("focus", () => {
    el.classList.add("border", "border-[#00D8C0]");
    // adds a teal border when clicked/focused
  });

  el.addEventListener("blur", () => {
    el.classList.remove("border", "border-[#00D8C0]");
    // removes border when user clicks away
  });
});
const photoBtn = document.getElementById("photoid");
const leftBar = document.getElementById("left-bar");
const navbar = document.getElementById("navbar");
const navItems2 = document.querySelectorAll(".nav li span");
const appTitle = document.getElementById("app-title");
let menuOpen = false;
photoBtn.addEventListener("click", () => {
  if (window.innerWidth >= 640) return;
  menuOpen = !menuOpen;
  if (menuOpen) {
    leftBar.classList.add("menu-open");
    navbar.classList.remove("hidden");
    navItems2.forEach((ni) => ni.classList.remove("hidden"));
    appTitle.classList.remove("hidden");
    photoBtn.style.cursor = "pointer";
  } else {
    leftBar.classList.remove("menu-open");
    navbar.classList.add("hidden");
    appTitle.classList.add("hidden");
    navItems2.forEach((ni) => ni.classList.add("hidden"));
  }
});
document.querySelectorAll(".nav li").forEach((item) => {
  item.addEventListener("click", () => {
    if (window.innerWidth >= 640) return;
    if (menuOpen) {
      // only close if menu is currently open

      menuOpen = false;
      // reset the flag

      leftBar.classList.remove("menu-open");
      navbar.classList.add("hidden");
      appTitle.classList.add("hidden");
      // restore everything back to closed state
    }
  });
});
window.addEventListener("resize", () => {
  // fires every time the browser window is resized

  if (window.innerWidth >= 640 && menuOpen) {
    // if screen grew to desktop size AND menu was open

    menuOpen = false;
    // reset the flag

    leftBar.classList.remove("menu-open");
    navbar.classList.remove("hidden");
    // on desktop, navbar should ALWAYS be visible (not hidden)
    appTitle.classList.remove("hidden");
    // same for the title
    navItems2.forEach((ni) => ni.classList.add("hidden"));
  }else {
    // ── WENT BACK below sm (less than 640px) ────────────────────

    // Step 1: Reset menu to closed state
    menuOpen = false;
    // always start fresh as closed when entering mobile size

    // Step 2: Remove the overlay just in case
    leftBar.classList.remove("menu-open");

    // Step 3: Hide nav items again — mobile default is hidden
    navbar.classList.add("hidden");
    appTitle.classList.add("hidden");
    // Tailwind's "hidden sm:block" means hidden on mobile
    // but since JS removed "hidden" earlier, we add it back manually
    navItems2.forEach((ni) => ni.classList.add("hidden"));
  }
  
});
  