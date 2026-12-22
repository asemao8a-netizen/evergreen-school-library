
const books = [
  {id:1,title:"The Little Prince",author:"Antoine de Saint-Exupéry",category:"Fiction",available:true,description:"A beautiful story about friendship, love and responsibility."},
  {id:2,title:"Wonder",author:"R. J. Palacio",category:"Fiction",available:true,description:"A story about kindness, courage and acceptance."},
  {id:3,title:"The Hobbit",author:"J. R. R. Tolkien",category:"Fiction",available:true,description:"An unexpected adventure full of courage and discovery."},
  {id:4,title:"A Brief History of Time",author:"Stephen Hawking",category:"Science",available:true,description:"Discover the mysteries of space, time and the universe."},
  {id:5,title:"The Selfish Gene",author:"Richard Dawkins",category:"Science",available:false,description:"An introduction to evolution and natural selection."},
  {id:6,title:"Hidden Figures",author:"Margot Lee Shetterly",category:"History",available:true,description:"The inspiring story of women mathematicians at NASA."},
  {id:7,title:"The Diary of a Young Girl",author:"Anne Frank",category:"History",available:false,description:"A historical diary about hope and growing up during wartime."},
  {id:8,title:"Atomic Habits",author:"James Clear",category:"Personal Growth",available:true,description:"Practical ideas for building positive habits."}
];

let users = JSON.parse(localStorage.getItem("evergreenUsers") || "[]");
let currentUser = JSON.parse(localStorage.getItem("evergreenUser") || "null");
let reservations = JSON.parse(localStorage.getItem("evergreenReservations") || "[]");
let selectedBook = null;

const $ = id => document.getElementById(id);

function saveData() {
  localStorage.setItem("evergreenUsers", JSON.stringify(users));
  localStorage.setItem("evergreenUser", JSON.stringify(currentUser));
  localStorage.setItem("evergreenReservations", JSON.stringify(reservations));
}

function toast(message) {
  const box = $("toast");
  box.textContent = message;
  box.classList.add("show");
  setTimeout(() => box.classList.remove("show"), 2500);
}

function renderBooks() {
  const grid = $("bookGrid");
  if (!grid) return;

  const query = $("searchInput").value.toLowerCase();
  const category = $("categoryFilter").value;
  const availability = $("availabilityFilter").value;

  const filtered = books.filter(book =>
    (book.title + book.author + book.description).toLowerCase().includes(query) &&
    (category === "All categories" || book.category === category) &&
    (availability !== "yes" || book.available)
  );

  $("totalBooks").textContent = books.length;

  grid.innerHTML = filtered.length ? filtered.map(book => `
    <article class="book-card">
      <div class="book-cover">
        <span>EVERGREEN</span>
        <strong>${book.title}</strong>
        <small>${book.author}</small>
      </div>
      <div class="book-info">
        <div class="book-meta">
          <span class="category">${book.category}</span>
          <span class="availability ${book.available ? "available" : "unavailable"}">
            ${book.available ? "Available" : "On loan"}
          </span>
        </div>
        <h3>${book.title}</h3>
        <p class="book-author">by ${book.author}</p>
        <p>${book.description}</p>
        <button class="btn ghost wide" onclick="openBook(${book.id})">
          Read summary
        </button>
      </div>
    </article>
  `).join("") : "<p>No books found.</p>";
}

function openBook(id) {
  selectedBook = books.find(book => book.id === id);
  if (!selectedBook) return;

  $("bookDetail").innerHTML = `
    <p class="eyebrow">${selectedBook.category}</p>
    <h2>${selectedBook.title}</h2>
    <p class="book-author">by ${selectedBook.author}</p>
    <p>${selectedBook.description}</p>
    <p class="availability ${selectedBook.available ? "available" : "unavailable"}">
      ${selectedBook.available ? "Available to reserve" : "Currently on loan"}
    </p>
    <button class="btn primary wide" id="reserveBtn"
      ${selectedBook.available ? "" : "disabled"}>
      Request reservation
    </button>
  `;

  $("reserveBtn").onclick = reserveBook;
  $("bookModal").classList.remove("hidden");
}

function reserveBook() {
  if (!currentUser) {
    $("bookModal").classList.add("hidden");
    openAuth("login");
    toast("Please log in first.");
    return;
  }

  const exists = reservations.some(r =>
    r.bookId === selectedBook.id &&
    r.email === currentUser.email &&
    r.status !== "Rejected"
  );

  if (exists) {
    toast("You already requested this book.");
    return;
  }

  reservations.push({
    bookId: selectedBook.id,
    title: selectedBook.title,
    email: currentUser.email,
    status: "Pending",
    date: new Date().toLocaleDateString()
  });

  saveData();
  $("bookModal").classList.add("hidden");
  renderDashboard();
  toast("Reservation request submitted!");
}

function openAuth(mode) {
  $("authHeading").textContent =
    mode === "login" ? "Log in" : "Create account";
  $("authSubmit").textContent =
    mode === "login" ? "Log in" : "Create account";
  $("nameWrap").classList.toggle("hidden", mode === "login");
  $("fullName").required = mode === "signup";

  $("authSwitch").innerHTML = mode === "login"
    ? 'New here? <button type="button" id="switchAuth">Create an account</button>'
    : 'Already registered? <button type="button" id="switchAuth">Log in</button>';

  $("switchAuth").onclick = () =>
    openAuth(mode === "login" ? "signup" : "login");

  $("authError").textContent = "";
  $("authModal").classList.remove("hidden");
}

function authenticate(event) {
  event.preventDefault();

  const email = $("email").value.trim().toLowerCase();
  const password = $("password").value;
  const name = $("fullName").value.trim();

  if ($("authHeading").textContent === "Create account") {
    if (!name) return;
    if (users.some(user => user.email === email)) {
      $("authError").textContent = "This email is already registered.";
      return;
    }

    users.push({name, email, password});
    currentUser = {name, email};
  } else {
    const user = users.find(u =>
      u.email === email && u.password === password
    );

    if (!user) {
      $("authError").textContent = "Incorrect email or password.";
      return;
    }

    currentUser = {name:user.name, email:user.email};
  }

  saveData();
  $("authModal").classList.add("hidden");
  $("authForm").reset();
  renderAccount();
  renderDashboard();
  toast("Welcome to Evergreen Library!");
}

function renderAccount() {
  const area = $("accountArea");

  if (!currentUser) {
    area.innerHTML = `
      <button class="btn ghost" id="loginBtn">Log in</button>
      <button class="btn primary" id="signupBtn">Create account</button>
    `;
    $("loginBtn").onclick = () => openAuth("login");
    $("signupBtn").onclick = () => openAuth("signup");
  } else {
    area.innerHTML = `
      <button class="btn primary" id="accountBtn">My account</button>
    `;
    $("accountBtn").onclick = () => {
      $("dashboard").classList.remove("hidden");
      $("dashboard").scrollIntoView({behavior:"smooth"});
    };
  }
}

function renderDashboard() {
  if (!currentUser) {
    $("dashboard").classList.add("hidden");
    return;
  }

  $("dashboard").classList.remove("hidden");

  const mine = reservations.filter(r =>
    r.email === currentUser.email
  );

  $("dashboardContent").innerHTML = mine.length
    ? mine.map(r => `
        <article class="reservation-item">
          <div>
            <h3>${r.title}</h3>
            <p>${r.date}</p>
          </div>
          <span class="status">${r.status}</span>
        </article>
      `).join("")
    : "<p>You have no reservations yet.</p>";
}

function logout() {
  currentUser = null;
  saveData();
  renderAccount();
  renderDashboard();
  toast("You have logged out.");
}

document.addEventListener("DOMContentLoaded", () => {
  $("searchInput").addEventListener("input", renderBooks);
  $("categoryFilter").addEventListener("change", renderBooks);
  $("availabilityFilter").addEventListener("change", renderBooks);
  $("authForm").addEventListener("submit", authenticate);
  $("logoutBtn").addEventListener("click", logout);

  document.querySelectorAll("[data-close]").forEach(button => {
    button.onclick = () =>
      $(button.dataset.close).classList.add("hidden");
  });

  renderBooks();
  renderAccount();
  renderDashboard();
});
