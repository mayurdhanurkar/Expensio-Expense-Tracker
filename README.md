# 💸 Expensio — Expense Tracker

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&pause=1000&color=00D8C0&center=true&vCenter=true&width=620&lines=Expensio+%E2%80%94+Expense+Tracker;Vanilla+JavaScript+%7C+Tailwind+CSS+4;Add+%C2%B7+Edit+%C2%B7+Delete+%C2%B7+Upload+Invoices;Built+from+scratch%2C+no+tutorial" alt="Typing SVG" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.2-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" />
</p>

<p align="center">
  <a href="https://mayurdhanurkar.github.io/Expensio-Expense-Tracker"><b>🔗 Live Demo</b></a>
</p>

---

## 🌟 Why This Project Stands Out

This is my own project. I built it **without following any YouTube tutorial**, using just my own skills and a little bit of AI help along the way. Every feature came from me planning a real expense workflow and then working out how to build it in plain JavaScript, with no framework doing the heavy lifting.

---

## ✨ Features

- ➕ **Add expenses** with subject, merchant, date, total, category, description, and employee
- ✅ **Required-field validation** with an error toast if something is missing
- 💰 **Reimbursable** checkbox and **Add to report** Yes / No option
- ✏️ **Edit** any saved expense — the form pre-fills and the heading changes to "Edit Expense"
- 🗑️ **Delete** an expense, with a confirmation prompt first
- 📎 **Invoice upload** by click or drag and drop — image preview for pictures, icon + filename for PDFs
- 📝 **Save Draft** — your half-filled form survives a page refresh
- 🏠 **Home view** — all expenses listed in a table
- 🍞 **Toast notifications** for save and update actions
- 📱 **Responsive layout** — hamburger-style sidebar on mobile, full sidebar on desktop
- 💾 **Persistent data** — everything is stored in the browser's `localStorage`

---

## 🧠 JavaScript Concepts Used

| Concept | Where & How |
|---------|-------------|
| DOM manipulation | `getElementById`, `querySelectorAll`, `classList`, and `innerHTML` rendering for the table |
| `localStorage` + JSON | `expenses` for saved data, `expenseDraft` for the draft |
| `FileReader` API | Converts uploaded images to Base64 for preview and storage |
| Drag and drop events | `dragover`, `dragleave`, `drop` on the upload zone |
| Edit-state pattern | One `editingIndex` flag lets the same Save button handle create and update |
| Responsive JS | `window.innerWidth` checks and a `resize` listener for the mobile menu |
| Dynamic UI | Home and Expenses views switch by toggling the `hidden` class |

---

## 📂 Project Structure

```
Expensio-Expense-Tracker/
├── dist/                  # Compiled Tailwind CSS (output.css)
├── media/                 # Profile image and assets
├── src/                   # Tailwind input CSS
├── index.html             # Layout: sidebar, expense form, home view
├── scripts.js             # All app logic
├── tailwind.config.js
├── package.json
└── package-lock.json
```

---

## 🚀 How to Run

```bash
npm install
npm run build   # Tailwind watch mode: src/input.css -> dist/output.css
```

Then open `index.html` in your browser. Because `dist/output.css` is already committed, you can also open `index.html` directly without building.

---

## ⚠️ Known Limitations

I'd rather be upfront about these. They are my to-do list for the next version.

- **Image thumbnails in the table:** the table checks for `"Image"` but the saved value is `"image"`, so thumbnails don't show on the Home view.
- **Draft restore:** the "Add to report → Yes" radio is restored from the wrong saved key.
- **Upload filter:** the file input uses `images/*` instead of `image/*`.
- **Storage limits:** Base64 images in `localStorage` can hit the browser's size limit (about 5 MB). For PDFs only the filename is saved, not the file.
- **Security:** table rows are built with `innerHTML` from user input without escaping, which is an XSS risk. This needs sanitising or `textContent`.
- **Placeholder menu items:** Trips, Approvals, Settings, and Support are UI only for now.

---

## 📚 What I Learned

- ✅ Building a full CRUD app in **vanilla JavaScript**, with no framework
- ✅ Persisting data with `localStorage` and JSON
- ✅ Reading and previewing files with `FileReader` and drag and drop
- ✅ Using one flag (`editingIndex`) to share a form between create and edit
- ✅ Making a layout responsive with both Tailwind classes and JavaScript
- ✅ Debugging my own code, which is how I found the limitations above

---

## 🔮 Future Enhancements

- [ ] Fix the known limitations above
- [ ] Rebuild in **React + Vite** with proper component structure
- [ ] Move data to a real backend (Express + MongoDB)
- [ ] Totals and category charts on the Home view
- [ ] Search, filter, and sort expenses
- [ ] Export to CSV or PDF
- [ ] Build out the Trips and Approvals pages

---

> Made by [Mayur Dhanurkar](https://github.com/mayurdhanurkar) — built on my own, from scratch.
