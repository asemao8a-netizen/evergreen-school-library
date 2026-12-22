
const BOOKS = [
  // ENGLISH — 7 BOOKS
  {
    id: 1, title: "The Little Prince", author: "Antoine de Saint-Exupéry",
    language: "English", category: "Classic", color: "#315b68",
    summary: "The Little Prince tells the story of a young prince who travels from planet to planet, meeting different characters and learning about life. When he arrives on Earth, he meets a pilot stranded in the desert. Through their conversations, the prince discovers the importance of friendship, love, responsibility and seeing beyond appearances. The book reminds readers that the most meaningful things in life cannot always be seen."
  },
  {
    id: 2, title: "Wonder", author: "R. J. Palacio",
    language: "English", category: "Fiction", color: "#a66c50",
    summary: "August Pullman is a boy who was born with a facial difference. After being homeschooled for years, he begins attending a mainstream school. He faces challenges, makes friends and experiences both kindness and prejudice. The story is told through different characters, showing how one person's actions can influence an entire community. It explores empathy, courage, acceptance and the meaning of kindness."
  },
  {
    id: 3, title: "The Hobbit", author: "J. R. R. Tolkien",
    language: "English", category: "Fantasy", color: "#65734e",
    summary: "Bilbo Baggins is a quiet hobbit who enjoys a peaceful life. Everything changes when the wizard Gandalf and a group of dwarves invite him on an unexpected adventure. Their journey takes them through dangerous forests, mountains and unfamiliar lands as they try to reclaim the dwarves' lost treasure. Bilbo gradually discovers courage, cleverness and strengths he never knew he had."
  },
  {
    id: 4, title: "A Brief History of Time", author: "Stephen Hawking",
    language: "English", category: "Science", color: "#38466c",
    summary: "Stephen Hawking introduces readers to some of the biggest questions in modern physics. He explores the nature of space and time, the expanding universe, black holes and the search for a unified scientific theory. The book makes complex scientific ideas more accessible and encourages readers to think about humanity's place in the universe."
  },
  {
    id: 5, title: "The Selfish Gene", author: "Richard Dawkins",
    language: "English", category: "Science", color: "#53745e",
    summary: "This influential science book explains evolution from the perspective of genes. Richard Dawkins discusses how natural selection works and why certain behaviours appear in living organisms. The book introduces ideas from biology and evolutionary theory while encouraging readers to consider how genes influence the development of life."
  },
  {
    id: 6, title: "Hidden Figures", author: "Margot Lee Shetterly",
    language: "English", category: "Fiction", color: "#725b78",
    summary: "Hidden Figures tells the story of African American women mathematicians who worked at NASA during the Space Race. Their calculations helped make important space missions possible, despite the discrimination and barriers they faced. The book highlights intelligence, perseverance, teamwork and the importance of recognizing contributions that history has sometimes overlooked."
  },
  {
    id: 7, title: "Atomic Habits", author: "James Clear",
    language: "English", category: "Personal Growth", color: "#9b7850",
    summary: "James Clear explains how small daily actions can gradually create significant changes. The book introduces practical ideas for building useful habits, changing routines and making progress through consistency. It focuses on systems rather than relying only on motivation and encourages readers to make positive behaviours easier to repeat."
  },

  // RUSSIAN — 7 BOOKS
  {
    id: 8, title: "Маленький принц", author: "Антуан де Сент-Экзюпери",
    language: "Russian", category: "Classic", color: "#315b68",
    summary: "Маленький принц путешествует с одной планеты на другую и встречает необычных взрослых, каждый из которых по-своему смотрит на мир. На Земле он знакомится с лисом и узнаёт о дружбе, любви и ответственности. Произведение напоминает, что настоящая ценность человека определяется не внешностью или богатством, а его отношением к другим."
  },
  {
    id: 9, title: "Капитанская дочка", author: "Александр Пушкин",
    language: "Russian", category: "Classic", color: "#8b5549",
    summary: "Пётр Гринёв отправляется на службу в Белогорскую крепость, где знакомится с Машей Мироновой. На фоне восстания Пугачёва герои сталкиваются с опасностями и сложными нравственными решениями. Роман раскрывает темы чести, верности, любви и ответственности за собственный выбор."
  },
  {
    id: 10, title: "Детство", author: "Лев Толстой",
    language: "Russian", category: "Classic", color: "#987c57",
    summary: "Повесть рассказывает о детстве Николеньки Иртеньева, его семье, первых переживаниях и постепенном взрослении. Через воспоминания героя читатель видит, как ребёнок начинает понимать окружающий мир, отношения между людьми и собственные чувства. Книга посвящена памяти, семье и формированию личности."
  },
  {
    id: 11, title: "Чудо", author: "Р. Дж. Паласио",
    language: "Russian", category: "Fiction", color: "#a66c50",
    summary: "Август Пулман родился с особенностью внешности и долгое время учился дома. Когда он впервые идёт в обычную школу, ему приходится привыкать к новым людям и непростым ситуациям. История показывает события глазами нескольких героев и помогает понять, насколько важны доброта, принятие и умение не судить человека по внешности."
  },
  {
    id: 12, title: "Краткая история времени", author: "Стивен Хокинг",
    language: "Russian", category: "Science", color: "#38466c",
    summary: "Стивен Хокинг знакомит читателей с фундаментальными вопросами физики: происхождением Вселенной, природой времени, чёрными дырами и развитием космоса. Автор старается объяснить сложные научные идеи доступным языком и показывает, как учёные исследуют устройство мира."
  },
  {
    id: 13, title: "Алые паруса", author: "Александр Грин",
    language: "Russian", category: "Fiction", color: "#a35c52",
    summary: "Ассоль с детства верит в предсказание о корабле с алыми парусами, который однажды приплывёт за ней. Окружающие не понимают её мечты, но девушка сохраняет надежду. Тем временем капитан Грэй узнаёт её историю и решает воплотить мечту в жизнь. Это произведение о надежде, вере и силе добрых поступков."
  },
  {
    id: 14, title: "Приключения Тома Сойера", author: "Марк Твен",
    language: "Russian", category: "Adventure", color: "#64805d",
    summary: "Том Сойер — находчивый и непоседливый мальчик, который живёт в небольшом американском городке. Вместе с друзьями он переживает множество приключений, попадает в необычные ситуации и постепенно учится ответственности. Книга рассказывает о детстве, дружбе, смелости и свободе."
  },

  // KYRGYZ — 6 BOOKS
  {
    id: 15, title: "Саманчынын жолу", author: "Чыңгыз Айтматов",
    language: "Kyrgyz", category: "Classic", color: "#84634f",
    summary: "Чыгармада Толгонайдын өмүр жолу, согуш мезгилиндеги оор сыноолору жана эне катары тарткан кайгысы баяндалат. Каарман өзүнүн башынан өткөн окуяларды Жер-Эне менен сырдашып айтып берет. Чыгарма адамдын кайратын, эмгекти, энелик сүйүүнү жана тынчтыктын баалуулугун ачып көрсөтөт."
  },
  {
    id: 16, title: "Ак кеме", author: "Чыңгыз Айтматов",
    language: "Kyrgyz", category: "Fiction", color: "#587b88",
    summary: "Повесттин башкы каарманы — чоң атасы менен жашаган кичинекей бала. Ал айлана-чөйрөдөгү адамдардын жашоосун өзүнүн таза кыялдары аркылуу кабыл алат. Ысык-Көлдөгү ак кеме анын үмүтүнүн жана кыял дүйнөсүнүн символуна айланат. Чыгарма баланын ички дүйнөсүн, табиятка болгон сүйүүнү жана адамдык мамилелерди сүрөттөйт."
  },
  {
    id: 17, title: "Манас", author: "Элдик эпос",
    language: "Kyrgyz", category: "Classic", color: "#8b6b3e",
    summary: "«Манас» — кыргыз элинин улуу баатырдык эпосу. Анда Манастын төрөлүшү, эр жетиши, элин бириктирүү аракети жана мекенин коргоо үчүн күрөшү баяндалат. Эпос кыргыз элинин тарыхый эс тутумун, каада-салтын, дүйнө таанымын жана баатырдык идеалдарын чагылдырат."
  },
  {
    id: 18, title: "Жамийла", author: "Чыңгыз Айтматов",
    language: "Kyrgyz", category: "Fiction", color: "#9b6c61",
    summary: "Окуя согуш мезгилиндеги айылда өтөт. Жамийла менен Даниярдын ортосунда өзгөчө сезим пайда болот. Окуяны жаш Сейиттин көз карашы аркылуу көрөбүз. Чыгарма сүйүү, эркиндик, адамдын ички дүйнөсү жана өз жолун тандоо жөнүндө ой жүгүртүүгө чакырат."
  },
  {
    id: 19, title: "Биринчи мугалим", author: "Чыңгыз Айтматов",
    language: "Kyrgyz", category: "Classic", color: "#637c59",
    summary: "Чыгармада айылга келген жаш мугалим Дүйшөндүн билим берүү үчүн жасаган аракеттери баяндалат. Ал балдарды окутууга, айрыкча Алтынайдын келечегине чоң көңүл бурат. Повесть билимдин күчүн, мугалимдин эмгегин жана адамдын тагдырын өзгөртө алган мүмкүнчүлүктөрдү көрсөтөт."
  },
  {
    id: 20, title: "Кылым карытар бир күн", author: "Чыңгыз Айтматов",
    language: "Kyrgyz", category: "Classic", color: "#555e77",
    summary: "Романда темир жолчу Эдигейдин бир күндүк сапары аркылуу адамдын эс тутуму, тарыхы, достугу жана жоопкерчилиги тууралуу кеңири ойлор берилет. Чыгарма жеке адамдын тагдырын коомдун жана бүтүндөй адамзаттын көйгөйлөрү менен байланыштырат."
  }
];

const STORAGE = {
  books: "evergreenV2Books",
  requests: "evergreenV2Requests",
  users: "evergreenV2Users",
  current: "evergreenV2CurrentUser"
};

let books = load(STORAGE.books, BOOKS);
let requests = load(STORAGE.requests, []);
let users = load(STORAGE.users, []);
let currentUser = load(STORAGE.current, null);
let isSignIn = false;

function load(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function saveAll() {
  localStorage.setItem(STORAGE.books, JSON.stringify(books));
  localStorage.setItem(STORAGE.requests, JSON.stringify(requests));
  localStorage.setItem(STORAGE.users, JSON.stringify(users));
  localStorage.setItem(STORAGE.current, JSON.stringify(currentUser));
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#039;"
  })[char]);
}

function getBook(id) {
  return books.find(book => book.id === Number(id));
}

function isAvailable(book) {
  return !requests.some(request =>
    request.bookId === book.id &&
    ["Approved", "Borrowed"].includes(request.status)
  );
}

function openModal(id) {
  document.getElementById(id).classList.remove("hidden");
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

function renderBooks() {
  const grid = document.getElementById("bookGrid");
  const search = document.getElementById("searchInput").value.toLowerCase();
  const language = document.getElementById("languageFilter").value;
  const category = document.getElementById("categoryFilter").value;
  const availability = document.getElementById("availabilityFilter").value;

  const filtered = books.filter(book => {
    const matchesSearch =
      book.title.toLowerCase().includes(search) ||
      book.author.toLowerCase().includes(search);

    const matchesLanguage = language === "all" || book.language === language;
    const matchesCategory = category === "all" || book.category === category;
    const available = isAvailable(book);
    const matchesAvailability =
      availability === "all" ||
      (availability === "available" && available) ||
      (availability === "unavailable" && !available);

    return matchesSearch && matchesLanguage && matchesCategory && matchesAvailability;
  });

  document.getElementById("bookCount").textContent = `${filtered.length} BOOKS`;
  document.getElementById("emptyState").classList.toggle("hidden", filtered.length > 0);

  grid.innerHTML = filtered.map(book => {
    const available = isAvailable(book);

    return `
      <article class="book-card">
        <div class="book-cover" style="--cover:${escapeHTML(book.color)}">
          <span class="cover-title">${escapeHTML(book.title)}</span>
          <span class="cover-author">${escapeHTML(book.author)}</span>
        </div>
        <div class="book-info">
          <span class="book-language">${escapeHTML(book.language)}</span>
          <h3>${escapeHTML(book.title)}</h3>
          <p class="book-author">${escapeHTML(book.author)}</p>
          <div class="book-meta">
            <span class="category-tag">${escapeHTML(book.category)}</span>
            <span class="availability-tag ${available ? "available" : "unavailable"}">
              ${available ? "Available" : "Unavailable"}
            </span>
          </div>
          <button class="card-button" data-read="${book.id}">Read summary →</button>
        </div>
      </article>
    `;
  }).join("");
}

function showBook(id) {
  const book = getBook(id);
  if (!book) return;

  const available = isAvailable(book);
  const ownRequest = currentUser && requests.find(request =>
    request.bookId === book.id &&
    request.userEmail === currentUser.email &&
    ["Pending", "Approved", "Borrowed"].includes(request.status)
  );

  document.getElementById("modalContent").innerHTML = `
    <div class="detail-layout">
      <div class="detail-cover" style="--cover:${escapeHTML(book.color)}">
        ${escapeHTML(book.title)}
      </div>
      <div class="detail-text">
        <span class="eyebrow">${escapeHTML(book.language)} · ${escapeHTML(book.category)}</span>
        <h2 id="modalTitle">${escapeHTML(book.title)}</h2>
        <p>By ${escapeHTML(book.author)}</p>
        <span class="availability-tag ${available ? "available" : "unavailable"}">
          ${available ? "Available" : "Currently unavailable"}
        </span>
      </div>
    </div>
    <div class="detail-summary">
      <h3>About this book</h3>
      <p>${escapeHTML(book.summary)}</p>
    </div>
    <div class="detail-action">
      ${currentUser && currentUser.role === "User" && available && !ownRequest
        ? `<button class="primary-button" data-request="${book.id}">Request to borrow →</button>`
        : ""}
      ${!currentUser
        ? `<button class="primary-button" data-open-auth>Sign in to request →</button>`
        : ""}
      ${ownRequest
        ? `<p class="status ${ownRequest.status.toLowerCase()}">Your request: ${escapeHTML(ownRequest.status)}</p>`
        : ""}
      ${currentUser && currentUser.role === "Librarian"
        ? `<p class="security-note">Librarian account: use the dashboard to manage requests.</p>`
        : ""}
    </div>
  `;

  openModal("bookModal");
}

function requestBook(id) {
  if (!currentUser || currentUser.role !== "User") {
    alert("Please sign in as a User to request a book.");
    return;
  }

  const book = getBook(id);
  if (!book || !isAvailable(book)) {
    alert("This book is currently unavailable.");
    return;
  }

  const duplicate = requests.some(request =>
    request.bookId === book.id &&
    request.userEmail === currentUser.email &&
    ["Pending", "Approved", "Borrowed"].includes(request.status)
  );

  if (duplicate) {
    alert("You already have an active request for this book.");
    return;
  }

  requests.push({
    id: Date.now(),
    bookId: book.id,
    bookTitle: book.title,
    userName: currentUser.name,
    userEmail: currentUser.email,
    status: "Pending",
    date: new Date().toLocaleDateString()
  });

  saveAll();
  renderBooks();
  closeModal("bookModal");
  alert("Your request has been submitted. Status: Pending.");
  showDashboard();
}

function openAuth(signIn = false) {
  isSignIn = signIn;
  document.getElementById("authTitle").textContent =
    signIn ? "Welcome back" : "Create your account";

  document.getElementById("authName").closest("label")?.classList.toggle("hidden", signIn);
  document.getElementById("authName").classList.toggle("hidden", signIn);
  document.getElementById("authRole").classList.toggle("hidden", signIn);
  document.querySelector('label[for="authRole"]').classList.toggle("hidden", signIn);
  document.querySelector('label[for="authName"]').classList.toggle("hidden", signIn);
  document.getElementById("switchAuthMode").textContent =
    signIn ? "Create an account" : "Sign in";
  document.getElementById("authMessage").textContent = "";
  document.getElementById("authForm").reset();
  openModal("authModal");
}

function handleAuth(event) {
  event.preventDefault();

  const name = document.getElementById("authName").value.trim();
  const email = document.getElementById("authEmail").value.trim().toLowerCase();
  const password = document.getElementById("authPassword").value;
  const role = document.getElementById("authRole").value;
  const message = document.getElementById("authMessage");

  if (isSignIn) {
    const user = users.find(item => item.email === email && item.password === password);

    if (!user) {
      message.textContent = "Incorrect email or password.";
      return;
    }

    currentUser = user;
  } else {
    if (users.some(item => item.email === email)) {
      message.textContent = "An account with this email already exists.";
      return;
    }

    currentUser = { name, email, password, role };
    users.push(currentUser);
  }

  saveAll();
  closeModal("authModal");
  updateAccountButton();
  showDashboard();
}

function updateAccountButton() {
  const button = document.getElementById("accountButton");

  if (currentUser) {
    button.textContent = currentUser.name.split(" ")[0];
    button.onclick = showDashboard;
  } else {
    button.textContent = "Sign in";
    button.onclick = () => openAuth(false);
  }
}

function showDashboard() {
  if (!currentUser) {
    openAuth(true);
    return;
  }

  const container = document.getElementById("dashboardContent");

  if (currentUser.role === "Librarian") {
    container.innerHTML = librarianDashboard();
  } else {
    container.innerHTML = userDashboard();
  }

  openModal("dashboardModal");
}

function userDashboard() {
  const myRequests = requests.filter(request =>
    request.userEmail === currentUser.email
  );

  return `
    <div class="dashboard-header">
      <span class="eyebrow">YOUR LIBRARY ACCOUNT</span>
      <h2 id="dashboardTitle">Hello, ${escapeHTML(currentUser.name)}!</h2>
      <p>Welcome to your personal reading space.</p>
    </div>

    <div class="dashboard-section">
      <h3>My book requests</h3>
      <div class="request-list">
        ${myRequests.length ? myRequests.map(request => `
          <div class="request-item">
            <div>
              <h4>${escapeHTML(request.bookTitle)}</h4>
              <p>Requested on ${escapeHTML(request.date)}</p>
              <span class="status ${request.status.toLowerCase()}">${escapeHTML(request.status)}</span>
            </div>
          </div>
        `).join("") : `<div class="empty-message">You have not requested any books yet.</div>`}
      </div>
    </div>

    <div class="dashboard-section">
      <h3>How borrowing works</h3>
      <p class="modal-intro">
        Pending → Approved → Borrowed → Returned.
        A librarian reviews your request and updates its status.
      </p>
    </div>

    <button class="logout-button" data-logout>Sign out</button>
  `;
}

function librarianDashboard() {
  return `
    <div class="dashboard-header">
      <span class="eyebrow">LIBRARY MANAGEMENT</span>
      <h2 id="dashboardTitle">Librarian dashboard</h2>
      <p>Manage book requests and the library collection.</p>
    </div>

    <div class="dashboard-section">
      <h3>All book requests</h3>
      <div class="request-list">
        ${requests.length ? requests.map(request => `
          <div class="request-item">
            <div>
              <h4>${escapeHTML(request.bookTitle)}</h4>
              <p>Requested by ${escapeHTML(request.userName)} (${escapeHTML(request.userEmail)})</p>
              <p>${escapeHTML(request.date)}</p>
              <span class="status ${request.status.toLowerCase()}">${escapeHTML(request.status)}</span>
              <div class="action-row">
                ${request.status === "Pending" ? `
                  <button class="small-button" data-status="${request.id}" data-next="Approved">Approve</button>
                  <button class="small-button danger" data-status="${request.id}" data-next="Rejected">Reject</button>
                ` : ""}
                ${request.status === "Approved" ? `
                  <button class="small-button" data-status="${request.id}" data-next="Borrowed">Mark as borrowed</button>
                ` : ""}
                ${request.status === "Borrowed" ? `
                  <button class="small-button" data-status="${request.id}" data-next="Returned">Mark as returned</button>
                ` : ""}
              </div>
            </div>
          </div>
        `).join("") : `<div class="empty-message">There are no book requests yet.</div>`}
      </div>
    </div>

    <div class="dashboard-section">
      <h3>Add a new book</h3>
      <form id="addBookForm" class="dashboard-form">
        <input name="title" placeholder="Book title" required>
        <input name="author" placeholder="Author" required>
        <select name="language" required>
          <option value="English">English</option>
          <option value="Russian">Russian</option>
          <option value="Kyrgyz">Kyrgyz</option>
        </select>
        <select name="category" required>
          <option value="Fiction">Fiction</option>
          <option value="Fantasy">Fantasy</option>
          <option value="Science">Science</option>
          <option value="Personal Growth">Personal Growth</option>
          <option value="Classic">Classic</option>
          <option value="Adventure">Adventure</option>
        </select>
        <input name="color" type="color" value="#315b68" aria-label="Cover color">
        <textarea class="wide" name="summary" placeholder="Detailed book summary..." required></textarea>
        <button class="primary-button wide" type="submit">Add book to collection</button>
      </form>
    </div>

    <button class="logout-button" data-logout>Sign out</button>
  `;
}

function changeRequestStatus(id, nextStatus) {
  const request = requests.find(item => item.id === Number(id));
  if (!request) return;

  request.status = nextStatus;
  saveAll();
  renderBooks();
  showDashboard();
}

function addBook(event) {
  event.preventDefault();

  const form = event.target;
  const data = new FormData(form);

  const newBook = {
    id: Date.now(),
    title: data.get("title").trim(),
    author: data.get("author").trim(),
    language: data.get("language"),
    category: data.get("category"),
    color: data.get("color"),
    summary: data.get("summary").trim()
  };

  books.push(newBook);
  saveAll();
  renderBooks();
  showDashboard();
  alert("The book has been added to the collection.");
}

function logout() {
  currentUser = null;
  saveAll();
  closeModal("dashboardModal");
  updateAccountButton();
}

document.addEventListener("click", event => {
  const readButton = event.target.closest("[data-read]");
  if (readButton) {
    showBook(readButton.dataset.read);
    return;
  }

  const requestButton = event.target.closest("[data-request]");
  if (requestButton) {
    requestBook(requestButton.dataset.request);
    return;
  }

  const statusButton = event.target.closest("[data-status]");
  if (statusButton) {
    changeRequestStatus(statusButton.dataset.status, statusButton.dataset.next);
    return;
  }

  if (event.target.closest("[data-open-auth]")) {
    closeModal("bookModal");
    openAuth(true);
    return;
  }

  if (event.target.closest("[data-logout]")) {
    logout();
    return;
  }

  const closeButton = event.target.closest("[data-close]");
  if (closeButton) {
    closeModal(closeButton.dataset.close);
  }
});

document.getElementById("accountButton").addEventListener("click", () => {
  if (currentUser) showDashboard();
  else openAuth(false);
});

document.getElementById("authForm").addEventListener("submit", handleAuth);

document.getElementById("switchAuthMode").addEventListener("click", () => {
  openAuth(!isSignIn);
});

document.getElementById("searchInput").addEventListener("input", renderBooks);
document.getElementById("languageFilter").addEventListener("change", renderBooks);
document.getElementById("categoryFilter").addEventListener("change", renderBooks);
document.getElementById("availabilityFilter").addEventListener("change", renderBooks);

document.getElementById("dashboardContent").addEventListener("submit", event => {
  if (event.target.id === "addBookForm") addBook(event);
});

renderBooks();
updateAccountButton();
