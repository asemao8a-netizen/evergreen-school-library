
const BOOKS = [
  // ENGLISH
  {
    id: 1,
    title: "The Little Prince",
    author: "Antoine de Saint-Exupéry",
    language: "English",
    category: "Fiction",
    color: "#dcecff",
    summary: "A young prince travels from planet to planet and meets different characters. Through his journey, he learns about friendship, responsibility, love, and what truly matters in life."
  },
  {
    id: 2,
    title: "Wonder",
    author: "R. J. Palacio",
    language: "English",
    category: "Fiction",
    color: "#fce4ec",
    summary: "August Pullman is a boy who has a facial difference and is entering school for the first time. He faces challenges, makes friends, and teaches the people around him about kindness, acceptance, and courage."
  },
  {
    id: 3,
    title: "The Hobbit",
    author: "J. R. R. Tolkien",
    language: "English",
    category: "Fantasy",
    color: "#e8f5e9",
    summary: "Bilbo Baggins is a quiet hobbit who unexpectedly joins a dangerous adventure with a group of dwarves. Their journey is full of challenges, unexpected friendships, and discoveries."
  },
  {
    id: 4,
    title: "A Brief History of Time",
    author: "Stephen Hawking",
    language: "English",
    category: "Science",
    color: "#e3f2fd",
    summary: "Stephen Hawking introduces readers to some of the biggest questions in physics. The book explores the universe, black holes, time, space, and the origins of everything."
  },
  {
    id: 5,
    title: "The Selfish Gene",
    author: "Richard Dawkins",
    language: "English",
    category: "Science",
    color: "#f3e5f5",
    summary: "This book explains evolution from the perspective of genes. Richard Dawkins explores how genes influence living organisms and their behaviour. It introduces important ideas about natural selection and biological evolution."
  },
  {
    id: 6,
    title: "Hidden Figures",
    author: "Margot Lee Shetterly",
    language: "English",
    category: "Biography",
    color: "#fff3e0",
    summary: "The book tells the stories of African-American women mathematicians who worked at NASA. Their calculations helped make important space missions possible."
  },
  {
    id: 7,
    title: "Atomic Habits",
    author: "James Clear",
    language: "English",
    category: "Self-development",
    color: "#e0f2f1",
    summary: "James Clear explains how small daily habits can lead to meaningful long-term changes. The book discusses how habits are formed and how people can build useful routines."
  },

  // RUSSIAN
  {
    id: 8,
    title: "Маленький принц",
    author: "Антуан де Сент-Экзюпери",
    language: "Russian",
    category: "Fiction",
    color: "#dcecff",
    summary: "Маленький принц путешествует по разным планетам и встречает необычных персонажей. Во время путешествия он размышляет о дружбе, любви, ответственности и одиночестве."
  },
  {
    id: 9,
    title: "Капитанская дочка",
    author: "Александр Пушкин",
    language: "Russian",
    category: "Classic",
    color: "#fce4ec",
    summary: "Пётр Гринёв отправляется на службу в Белогорскую крепость и оказывается участником исторических событий во время восстания Пугачёва. Произведение рассказывает о чести, верности и любви."
  },
  {
    id: 10,
    title: "Детство",
    author: "Лев Толстой",
    language: "Russian",
    category: "Classic",
    color: "#e8f5e9",
    summary: "Повесть рассказывает о детских годах Николеньки Иртеньева. Через воспоминания героя читатель знакомится с его семьёй, переживаниями, первыми открытиями и взрослением."
  },
  {
    id: 11,
    title: "Чудо",
    author: "Р. Дж. Паласио",
    language: "Russian",
    category: "Fiction",
    color: "#f3e5f5",
    summary: "Август Пулман впервые идёт в обычную школу. Из-за особенностей внешности ему приходится сталкиваться с трудностями и предубеждениями. История показывает важность доброты и принятия."
  },
  {
    id: 12,
    title: "Краткая история времени",
    author: "Стивен Хокинг",
    language: "Russian",
    category: "Science",
    color: "#e3f2fd",
    summary: "Стивен Хокинг знакомит читателей с устройством Вселенной, природой времени, чёрными дырами и происхождением космоса."
  },
  {
    id: 13,
    title: "Алые паруса",
    author: "Александр Грин",
    language: "Russian",
    category: "Romance",
    color: "#fff3e0",
    summary: "Ассоль с детства верит в предсказание о корабле с алыми парусами. Несмотря на насмешки окружающих, она сохраняет надежду. История рассказывает о мечте и вере в лучшее."
  },
  {
    id: 14,
    title: "Приключения Тома Сойера",
    author: "Марк Твен",
    language: "Russian",
    category: "Adventure",
    color: "#e0f2f1",
    summary: "Том Сойер — любознательный и непоседливый мальчик, который постоянно попадает в приключения. Вместе с друзьями он исследует мир и учится ответственности."
  },

  // KYRGYZ
  {
    id: 15,
    title: "Саманчынын жолу",
    author: "Чыңгыз Айтматов",
    language: "Kyrgyz",
    category: "Classic",
    color: "#e8f5e9",
    summary: "Повестте Толгонайдын өмүр жолу жана анын согуш жылдарындагы оор тагдыры баяндалат. Чыгармада эне мээрими, эмгек, сүйүү жана адамдын чыдамкайлыгы сүрөттөлөт."
  },
  {
    id: 16,
    title: "Ак кеме",
    author: "Чыңгыз Айтматов",
    language: "Kyrgyz",
    category: "Classic",
    color: "#e3f2fd",
    summary: "Чыгарманын башкы каарманы — чоң атасы менен жашаган кичинекей бала. Ал жаратылышка, жомокторго жана Ак кемеге ишенет. Повесть баланын таза дүйнөсү менен чоңдордун чындыгын көрсөтөт."
  },
  {
    id: 17,
    title: "Манас",
    author: "Элдик эпос",
    language: "Kyrgyz",
    category: "Epic",
    color: "#fff3e0",
    summary: "«Манас» — кыргыз элинин улуу баатырдык эпосу. Анда Манастын эрдиги, элин бириктирүү аракети, мекенди коргоо жана элдин биримдиги баяндалат."
  },
  {
    id: 18,
    title: "Жамийла",
    author: "Чыңгыз Айтматов",
    language: "Kyrgyz",
    category: "Romance",
    color: "#fce4ec",
    summary: "Чыгармада согуш мезгилиндеги айыл турмушу жана Жамийла менен Даниярдын ортосундагы өзгөчө сезим баяндалат. Окуя сүйүү, эркиндик жана адамдын тандоосу тууралуу."
  },
  {
    id: 19,
    title: "Биринчи мугалим",
    author: "Чыңгыз Айтматов",
    language: "Kyrgyz",
    category: "Classic",
    color: "#f3e5f5",
    summary: "Дүйшөн аттуу жаш мугалим алыскы айылга келип, балдарды окутууга аракет кылат. Чыгарма билимге умтулуу, эмгек жана мугалимдин ролу жөнүндө."
  },
  {
    id: 20,
    title: "Кылым карытар бир күн",
    author: "Чыңгыз Айтматов",
    language: "Kyrgyz",
    category: "Classic",
    color: "#e0f2f1",
    summary: "Романда адамзаттын тарыхы, эс тутуму, салттары жана келечеги тууралуу терең ойлор берилет. Чыгармада адамдык баалуулуктарды сактоо жана өткөндү унутпоо темалары көтөрүлөт."
  }
];

const STORAGE = {
  books: "evergreenV2Books",
  requests: "evergreenV2Requests",
  users: "evergreenV2Users",
  current: "evergreenV2CurrentUser",
  access: "evergreenV2AccessRequests",
  librarian: "evergreenV2LibrarianEmail"
};

const INITIAL_LIBRARIAN_EMAIL = "librarian@evergreen.com";
const INITIAL_LIBRARIAN_PASSWORD = "Library2026!";

function load(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// Current user is stored separately in each browser tab.
function loadCurrentUser() {
  try {
    const saved = sessionStorage.getItem(STORAGE.current);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

let books = load(STORAGE.books, BOOKS);
let requests = load(STORAGE.requests, []);
let users = load(STORAGE.users, []);
let accessRequests = load(STORAGE.access, []);
let currentUser = loadCurrentUser();

let activeLibrarianEmail = load(
  STORAGE.librarian,
  INITIAL_LIBRARIAN_EMAIL
);

function persistAll() {
  save(STORAGE.books, books);
  save(STORAGE.requests, requests);
  save(STORAGE.users, users);
  save(STORAGE.access, accessRequests);
  save(STORAGE.librarian, activeLibrarianEmail);

  if (currentUser) {
    sessionStorage.setItem(
      STORAGE.current,
      JSON.stringify(currentUser)
    );
  } else {
    sessionStorage.removeItem(STORAGE.current);
  }
}

function initialize() {
  let librarian = users.find(
    user => user.email === activeLibrarianEmail
  );

  if (!librarian) {
    librarian = {
      id: Date.now(),
      name: "Evergreen Librarian",
      email: activeLibrarianEmail,
      password: INITIAL_LIBRARIAN_PASSWORD,
      role: "Librarian"
    };

    users.push(librarian);
  }

  users.forEach(user => {
    user.role =
      user.email === activeLibrarianEmail
        ? "Librarian"
        : "User";
  });

  if (currentUser) {
    currentUser =
      users.find(user => user.email === currentUser.email) || null;
  }

  persistAll();
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function getElement(...ids) {
  for (const id of ids) {
    const element = document.getElementById(id);
    if (element) return element;
  }
  return null;
}

function openModal(element) {
  if (!element) return;
  element.classList.remove("hidden");
  element.style.display = "flex";
}

function closeModal(element) {
  if (!element) return;
  element.classList.add("hidden");
  element.style.display = "none";
}

// Only the currently assigned librarian has librarian permissions.
function isLibrarian() {
  return Boolean(
    currentUser &&
    currentUser.email === activeLibrarianEmail
  );
}

function isAvailable(bookId) {
  return !requests.some(request =>
    Number(request.bookId) === Number(bookId) &&
    ["Pending", "Approved", "Borrowed"].includes(request.status)
  );
}

function getBook(bookId) {
  return books.find(book => Number(book.id) === Number(bookId));
}

function renderBooks() {
  const container = getElement("bookGrid", "booksGrid", "catalogGrid");
  if (!container) return;

  const search = (
    getElement("searchInput", "search")?.value || ""
  ).toLowerCase();

  const language = getElement("languageFilter")?.value || "All";
  const category = getElement("categoryFilter")?.value || "All";
  const availability = getElement("availabilityFilter")?.value || "All";

  const filtered = books.filter(book => {
    const matchesSearch =
      book.title.toLowerCase().includes(search) ||
      book.author.toLowerCase().includes(search) ||
      book.category.toLowerCase().includes(search);

    const matchesLanguage =
      language === "All" || book.language === language;

    const matchesCategory =
      category === "All" || book.category === category;

    const available = isAvailable(book.id);

    const matchesAvailability =
      availability === "All" ||
      (availability === "Available" && available) ||
      (availability === "Unavailable" && !available);

    return matchesSearch &&
      matchesLanguage &&
      matchesCategory &&
      matchesAvailability;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>No books found</h3>
        <p>Try changing your search or filters.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(book => {
    const available = isAvailable(book.id);

    return `
      <article class="book-card">
        <div class="book-cover"
             style="background:${escapeHTML(book.color)}">
          <span class="cover-language">${escapeHTML(book.language)}</span>
          <h3>${escapeHTML(book.title)}</h3>
          <p>${escapeHTML(book.author)}</p>
        </div>

        <div class="book-info">
          <span class="book-category">${escapeHTML(book.category)}</span>
          <span class="availability ${available ? "available" : "unavailable"}">
            ${available ? "Available" : "Unavailable"}
          </span>
          <button class="primary-button"
                  data-book-details="${book.id}">
            Read summary
          </button>
        </div>
      </article>
    `;
  }).join("");
}

function showBook(bookId) {
  const book = getBook(bookId);
  if (!book) return;

  const available = isAvailable(book.id);

  const myActiveRequest = currentUser
    ? requests.find(request =>
        Number(request.bookId) === Number(book.id) &&
        request.userEmail === currentUser.email &&
        ["Pending", "Approved", "Borrowed"].includes(request.status)
      )
    : null;

  const details = getElement(
    "bookDetails",
    "bookModalContent",
    "bookContent"
  );

  if (!details) return;

  details.innerHTML = `
    <div class="book-detail">
      <div class="book-cover detail-cover"
           style="background:${escapeHTML(book.color)}">
        <span>${escapeHTML(book.language)}</span>
        <h2>${escapeHTML(book.title)}</h2>
        <p>${escapeHTML(book.author)}</p>
      </div>

      <div class="book-detail-info">
        <h2>${escapeHTML(book.title)}</h2>
        <p><strong>Author:</strong> ${escapeHTML(book.author)}</p>
        <p><strong>Language:</strong> ${escapeHTML(book.language)}</p>
        <p><strong>Category:</strong> ${escapeHTML(book.category)}</p>
        <p><strong>Availability:</strong>
          ${available ? "Available" : "Currently unavailable"}
        </p>

        <h3>Book summary</h3>
        <p>${escapeHTML(book.summary)}</p>

        ${
          myActiveRequest
            ? `<p class="request-notice">
                Your request status: <strong>${escapeHTML(myActiveRequest.status)}</strong>
              </p>`
            : available && currentUser && !isLibrarian()
              ? `<button class="primary-button"
                         data-request-book="${book.id}">
                   Request to borrow
                 </button>`
              : !currentUser
                ? `<p>Please sign in to request this book.</p>`
                : ""
        }
      </div>
    </div>
  `;

  openModal(getElement("bookModal", "bookDetailsModal"));
}

function requestBook(bookId) {
  if (!currentUser) {
    alert("Please sign in before requesting a book.");
    openAuth("login");
    return;
  }

  if (isLibrarian()) {
    alert("Librarians cannot request books through this account.");
    return;
  }

  const book = getBook(bookId);
  if (!book) return;

  if (!isAvailable(bookId)) {
    alert("This book is currently unavailable.");
    return;
  }

  requests.push({
    id: Date.now(),
    bookId: Number(bookId),
    bookTitle: book.title,
    userName: currentUser.name,
    userEmail: currentUser.email,
    status: "Pending",
    date: new Date().toLocaleDateString()
  });

  persistAll();
  renderBooks();
  showBook(bookId);

  alert("Your request has been sent to the librarian.");
}

function openAuth(mode = "login") {
  const modal = getElement("authModal", "loginModal");
  const title = getElement("authTitle");
  const submit = getElement("authSubmit", "authButton");
  const nameField = getElement("authName");
  const roleField = getElement("authRole");
  const passwordField = getElement("authPassword");

  if (title) {
    title.textContent = mode === "register" ? "Create account" : "Sign in";
  }

  if (submit) {
    submit.textContent = mode === "register" ? "Register" : "Sign in";
  }

  if (nameField) {
    nameField.parentElement.style.display =
      mode === "register" ? "" : "none";
  }

  if (roleField) {
    roleField.value = "User";
    roleField.parentElement.style.display = "none";
  }

  const form = getElement("authForm");
  if (form) form.dataset.mode = mode;

  if (passwordField) passwordField.value = "";

  openModal(modal);
}

function handleAuth(event) {
  event.preventDefault();

  const form = getElement("authForm");
  const mode = form?.dataset.mode || "login";

  const name = getElement("authName")?.value.trim() || "";
  const email = (
    getElement("authEmail")?.value.trim() || ""
  ).toLowerCase();
  const password = getElement("authPassword")?.value || "";

  if (!email || !password) {
    alert("Please enter your email and password.");
    return;
  }

  if (mode === "register") {
    if (!name) {
      alert("Please enter your name.");
      return;
    }

    if (users.some(user => user.email === email)) {
      alert("An account with this email already exists.");
      return;
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      role: "User"
    };

    users.push(newUser);
    currentUser = newUser;

    persistAll();
    closeModal(getElement("authModal", "loginModal"));
    updateAccountButton();
    showDashboard();

    return;
  }

  const foundUser = users.find(user =>
    user.email === email && user.password === password
  );

  if (!foundUser) {
    alert("Incorrect email or password.");
    return;
  }

  currentUser = foundUser;

  persistAll();
  closeModal(getElement("authModal", "loginModal"));
  updateAccountButton();
  showDashboard();
}

function updateAccountButton() {
  const button = getElement("accountButton", "loginButton");
  if (!button) return;

  if (currentUser) {
    button.textContent = currentUser.name;
    button.onclick = showDashboard;
  } else {
    button.textContent = "Sign in";
    button.onclick = () => openAuth("login");
  }
}

function showDashboard() {
  if (!currentUser) {
    openAuth("login");
    return;
  }

  const container = getElement(
    "dashboardContent",
    "dashboardBody",
    "dashboardModalContent"
  );

  if (!container) return;

  if (isLibrarian()) {
    librarianDashboard(container);
  } else {
    userDashboard(container);
  }

  openModal(getElement("dashboardModal"));
}

function userDashboard(container) {
  const myRequests = requests.filter(
    request => request.userEmail === currentUser.email
  );

  const myAccessRequest = accessRequests
    .filter(request => request.userEmail === currentUser.email)
    .slice(-1)[0];

  container.innerHTML = `
    <div class="dashboard-header">
      <div>
        <h2>My account</h2>
        <p>Welcome, ${escapeHTML(currentUser.name)}</p>
        <span class="role-label">User</span>
      </div>
      <button class="secondary-button" data-logout>Sign out</button>
    </div>

    <section class="dashboard-section">
      <h3>My book requests</h3>

      ${
        myRequests.length
          ? myRequests.map(request => `
              <div class="request-card">
                <div>
                  <strong>${escapeHTML(request.bookTitle)}</strong>
                  <p>${escapeHTML(request.date)}</p>
                </div>
                <span class="status status-${request.status.toLowerCase()}">
                  ${escapeHTML(request.status)}
                </span>
              </div>
            `).join("")
          : "<p>You have not requested any books yet.</p>"
      }
    </section>

    <section class="dashboard-section">
      <h3>Librarian access</h3>
      <p>
        You can request librarian access. The current librarian
        will review your request.
      </p>

      ${
        myAccessRequest
          ? `<p>Your latest request:
               <strong>${escapeHTML(myAccessRequest.status)}</strong>
             </p>`
          : ""
      }

      ${
        !myAccessRequest || myAccessRequest.status === "Rejected"
          ? `<button class="primary-button" data-request-librarian>
               Request librarian access
             </button>`
          : ""
      }
    </section>
  `;
}

function librarianDashboard(container) {
  const pendingRequests = requests.filter(
    request => request.status === "Pending"
  );

  const allRequests = [...requests].reverse();

  const pendingAccess = accessRequests.filter(
    request => request.status === "Pending"
  );

  container.innerHTML = `
    <div class="dashboard-header">
      <div>
        <h2>Librarian dashboard</h2>
        <p>Welcome, ${escapeHTML(currentUser.name)}</p>
        <span class="role-label">Librarian</span>
      </div>
      <button class="secondary-button" data-logout>Sign out</button>
    </div>

    <section class="dashboard-section">
      <h3>Book requests (${pendingRequests.length} pending)</h3>

      ${
        allRequests.length
          ? allRequests.map(request => `
              <div class="request-card librarian-request">
                <div>
                  <strong>${escapeHTML(request.bookTitle)}</strong>
                  <p>Requested by: ${escapeHTML(request.userName)}</p>
                  <p>${escapeHTML(request.userEmail)}</p>
                  <p>${escapeHTML(request.date)}</p>
                  <span class="status">
                    ${escapeHTML(request.status)}
                  </span>
                </div>

                <div class="request-actions">
                  ${
                    request.status === "Pending"
                      ? `
                        <button data-request-status="${request.id}"
                                data-status="Approved">
                          Approve
                        </button>
                        <button data-request-status="${request.id}"
                                data-status="Rejected">
                          Reject
                        </button>
                      `
                      : ""
                  }

                  ${
                    request.status === "Approved"
                      ? `<button data-request-status="${request.id}"
                                 data-status="Borrowed">
                           Mark as borrowed
                         </button>`
                      : ""
                  }

                  ${
                    request.status === "Borrowed"
                      ? `<button data-request-status="${request.id}"
                                 data-status="Returned">
                           Mark as returned
                         </button>`
                      : ""
                  }
                </div>
              </div>
            `).join("")
          : "<p>There are no book requests yet.</p>"
      }
    </section>

    <section class="dashboard-section">
      <h3>Librarian access requests (${pendingAccess.length})</h3>

      ${
        pendingAccess.length
          ? pendingAccess.map(request => `
              <div class="request-card">
                <div>
                  <strong>${escapeHTML(request.userName)}</strong>
                  <p>${escapeHTML(request.userEmail)}</p>
                  <p>Requested librarian access</p>
                </div>

                <div class="request-actions">
                  <button data-access-status="${request.id}"
                          data-status="Approved">
                    Approve
                  </button>
                  <button data-access-status="${request.id}"
                          data-status="Rejected">
                    Reject
                  </button>
                </div>
              </div>
            `).join("")
          : "<p>No pending librarian access requests.</p>"
      }
    </section>

    <section class="dashboard-section">
      <h3>Add a new book</h3>

      <form id="addBookForm" class="add-book-form">
        <input name="title" placeholder="Book title" required>
        <input name="author" placeholder="Author" required>

        <select name="language" required>
          <option value="English">English</option>
          <option value="Russian">Russian</option>
          <option value="Kyrgyz">Kyrgyz</option>
        </select>

        <input name="category" placeholder="Category" required>
        <textarea name="summary"
                  placeholder="Book summary"
                  required></textarea>

        <button type="submit" class="primary-button">
          Add book
        </button>
      </form>
    </section>
  `;
}

function changeRequestStatus(requestId, newStatus) {
  if (!isLibrarian()) {
    alert("Only the librarian can manage book requests.");
    return;
  }

  const request = requests.find(
    item => Number(item.id) === Number(requestId)
  );

  if (!request) return;

  const allowedTransitions = {
    Pending: ["Approved", "Rejected"],
    Approved: ["Borrowed"],
    Borrowed: ["Returned"]
  };

  if (!allowedTransitions[request.status]?.includes(newStatus)) {
    alert("This status change is not allowed.");
    return;
  }

  request.status = newStatus;

  persistAll();
  showDashboard();
  renderBooks();
}

function requestLibrarianAccess() {
  if (!currentUser || isLibrarian()) return;

  const existing = accessRequests.find(request =>
    request.userEmail === currentUser.email &&
    request.status === "Pending"
  );

  if (existing) {
    alert("Your librarian access request is already pending.");
    return;
  }

  accessRequests.push({
    id: Date.now(),
    userName: currentUser.name,
    userEmail: currentUser.email,
    status: "Pending",
    date: new Date().toLocaleDateString()
  });

  persistAll();
  showDashboard();

  alert("Your request has been sent to the librarian.");
}

function changeAccessStatus(requestId, newStatus) {
  if (!isLibrarian()) {
    alert("Only the current librarian can review access requests.");
    return;
  }

  const request = accessRequests.find(
    item => Number(item.id) === Number(requestId)
  );

  if (!request || request.status !== "Pending") return;

  if (newStatus === "Rejected") {
    request.status = "Rejected";
    persistAll();
    showDashboard();
    return;
  }

  if (newStatus === "Approved") {
    const newLibrarian = users.find(
      user => user.email === request.userEmail
    );

    if (!newLibrarian) {
      alert("User account not found.");
      return;
    }

    users.forEach(user => {
      user.role = "User";
    });

    newLibrarian.role = "Librarian";
    activeLibrarianEmail = newLibrarian.email;
    request.status = "Approved";

    currentUser =
      users.find(user => user.email === currentUser.email) || null;

    persistAll();
    updateAccountButton();
    showDashboard();

    alert(
      "Librarian access approved. The new librarian can sign in."
    );
  }
}

function addBook(event) {
  event.preventDefault();

  if (!isLibrarian()) {
    alert("Only the librarian can add books.");
    return;
  }

  const form = event.target;
  const data = new FormData(form);

  const newBook = {
    id: Date.now(),
    title: data.get("title").trim(),
    author: data.get("author").trim(),
    language: data.get("language"),
    category: data.get("category").trim(),
    color: "#e8eaf6",
    summary: data.get("summary").trim()
  };

  if (!newBook.title || !newBook.author || !newBook.summary) {
    alert("Please complete all fields.");
    return;
  }

  books.push(newBook);

  persistAll();
  renderBooks();
  showDashboard();

  alert("The book has been added to the catalogue.");
}

function logout() {
  currentUser = null;
  persistAll();

  closeModal(getElement("dashboardModal"));
  closeModal(getElement("bookModal", "bookDetailsModal"));

  updateAccountButton();
  renderBooks();
}

// Refresh shared data when another tab changes localStorage.
window.addEventListener("storage", event => {
  if (event.key === STORAGE.books) {
    books = load(STORAGE.books, BOOKS);
    renderBooks();
  }

  if (event.key === STORAGE.requests) {
    requests = load(STORAGE.requests, []);
    renderBooks();

    if (getElement("dashboardModal") &&
        !getElement("dashboardModal").classList.contains("hidden")) {
      showDashboard();
    }
  }

  if (event.key === STORAGE.users) {
    users = load(STORAGE.users, []);
    currentUser = currentUser
      ? users.find(user => user.email === currentUser.email) || null
      : null;

    updateAccountButton();
  }

  if (event.key === STORAGE.access) {
    accessRequests = load(STORAGE.access, []);
    if (isLibrarian()) showDashboard();
  }

  if (event.key === STORAGE.librarian) {
    activeLibrarianEmail = load(
      STORAGE.librarian,
      INITIAL_LIBRARIAN_EMAIL
    );

    users = load(STORAGE.users, []);
    currentUser = currentUser
      ? users.find(user => user.email === currentUser.email) || null
      : null;

    updateAccountButton();

    if (getElement("dashboardModal") &&
        !getElement("dashboardModal").classList.contains("hidden")) {
      showDashboard();
    }
  }
});

document.addEventListener("DOMContentLoaded", () => {
  initialize();
  renderBooks();
  updateAccountButton();

  const authForm = getElement("authForm");
  if (authForm) {
    authForm.addEventListener("submit", handleAuth);
  }

  [
    "searchInput",
    "search",
    "languageFilter",
    "categoryFilter",
    "availabilityFilter"
  ].forEach(id => {
    const element = document.getElementById(id);
    if (element) {
      element.addEventListener("input", renderBooks);
      element.addEventListener("change", renderBooks);
    }
  });

  document.addEventListener("click", event => {
    const detailsButton = event.target.closest("[data-book-details]");
    if (detailsButton) {
      showBook(detailsButton.dataset.bookDetails);
      return;
    }

    const requestButton = event.target.closest("[data-request-book]");
    if (requestButton) {
      requestBook(requestButton.dataset.requestBook);
      return;
    }

    const requestStatusButton =
      event.target.closest("[data-request-status]");

    if (requestStatusButton) {
      changeRequestStatus(
        requestStatusButton.dataset.requestStatus,
        requestStatusButton.dataset.status
      );
      return;
    }

    const accessButton = event.target.closest("[data-request-librarian]");
    if (accessButton) {
      requestLibrarianAccess();
      return;
    }

    const accessStatusButton =
      event.target.closest("[data-access-status]");

    if (accessStatusButton) {
      changeAccessStatus(
        accessStatusButton.dataset.accessStatus,
        accessStatusButton.dataset.status
      );
      return;
    }

    const logoutButton = event.target.closest("[data-logout]");
    if (logoutButton) {
      logout();
    }
  });

  document.addEventListener("submit", event => {
    if (event.target.id === "addBookForm") {
      addBook(event);
    }
  });
});

