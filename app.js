import { initializeApp } from "https://firestore-database-342e5-default-rtdb.asia-southeast1.firebasedatabase.app/";
import { getFirestore, collection, addDoc, doc, updateDoc, deleteDoc, onSnapshot } from "https://firestore-database-342e5-default-rtdb.asia-southeast1.firebasedatabase.app/";

// 🔹 Replace with your Firebase config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const booksCol = collection(db, "books");

// DOM references
const grid = document.getElementById("grid");
const emptyState = document.getElementById("emptyState");
const form = document.getElementById("bookForm");

// Render books
function renderBooks(snapshot) {
  const data = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
  grid.innerHTML = "";
  if (data.length === 0) {
    emptyState.style.display = "block";
    return;
  } else emptyState.style.display = "none";

  data.forEach(book => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img class="cover" src="${book.coverImageURL}" alt="${book.title}">
      <div class="content">
        <div class="title">${book.title}</div>
        <div class="meta">by ${book.author}</div>
        <div class="price">₹ ${book.price}</div>
        <div class="actions">
          <button class="btn btn-warning" data-action="update" data-id="${book.id}">Update Author</button>
          <button class="btn btn-danger" data-action="delete" data-id="${book.id}">Delete</button>
          <button class="btn btn-secondary" data-action="view" data-id="${book.id}">View</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Realtime listener
onSnapshot(booksCol, renderBooks);

// Add book
form.addEventListener("submit", async e => {
  e.preventDefault();
  const title = form.title.value;
  const author = form.author.value;
  const price = Number(form.price.value);
  const coverImageURL = form.image.value;
  await addDoc(booksCol, { title, author, price, coverImageURL });
  form.reset();
});

// Card actions
grid.addEventListener("click", async e => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const id = btn.dataset.id;
  const action = btn.dataset.action;

  if (action === "delete") {
    await deleteDoc(doc(db, "books", id));
  }
  if (action === "update") {
    const newAuthor = prompt("Enter new author:");
    if (newAuthor) await updateDoc(doc(db, "books", id), { author: newAuthor });
  }
  if (action === "view") {
    const card = btn.closest(".card");
    document.getElementById("modalImg").src = card.querySelector
  }
})