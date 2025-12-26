const API = "http://localhost:3000/api/auth";

function getToken() {
  return localStorage.getItem("token");
}

function requireAuth() {
  if (!getToken()) {
    location.href = "login.html";
  }
}

function goProfile() {
  location.href = "profile.html";
}

function redirectIfLoggedIn() {
  if (getToken()) {
    location.href = "dashboard.html";
  }
}

function goDashboard() {
  window.location.href = "dashboard.html";
}

// HEADER NAME
async function loadGreeting() {
  const token = getToken();
  if (!token) return;

  try {
  const res = await fetch("http://localhost:3000/api/auth/profile", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  const result = await res.json();

  const profile =
    result.user || result.data || result;

  document.getElementById("greeting").textContent =
    `Hi, ${profile.username}!`;
  } catch (err) {
    console.error("Failed to load greeting", err);
  }
}

// LOAD NOTE
async function loadNotes() {
  const token = getToken();

  const res = await fetch("http://localhost:3000/api/notes", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  const notes = await res.json();
  const notesDiv = document.getElementById("notes");
  notesDiv.innerHTML = "";

  notes.forEach(note => {
    notesDiv.innerHTML += `
      <div
        class="bg-white/5 border border-white/10 rounded-xl
               p-5 flex flex-col justify-between
               hover:border-[#a16207]/40 transition"
      >
        <div>
          <h3 class="font-semibold text-[#fafaf9] mb-2">
            ${note.title}
          </h3>

          <p class="text-sm text-[#a8a29e] leading-relaxed">
            ${note.content}
          </p>
        </div>

        <button
          onclick="deleteNote('${note._id}')"
          class="mt-6 text-xs text-red-400 hover:text-red-300
                 transition self-end"
        >
          Delete
        </button>
      </div>
    `;
  });
}

// CREATE NOTE
async function createNote() {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;
  const token = getToken();

  await fetch("http://localhost:3000/api/notes", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify({ title, content })
  });

  document.getElementById("title").value = "";
  document.getElementById("content").value = "";

  loadNotes();
}

// DELETE NOTE
async function deleteNote(id) {
  const token = getToken();

  await fetch(`http://localhost:3000/api/notes/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": `Bearer ${token}`
    }
  });

  loadNotes();
}

// REGISTER
async function register() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const fullname = document.getElementById("fullname").value;

  const res = await fetch(`${API}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, fullname })
  });

  const data = await res.json();

  if (res.ok) {
    alert("Register berhasil, silakan login");
    window.location.href = "login.html";
  } else {
    document.getElementById("error").innerText = data.message;
  }
}

// LOGIN
async function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${API}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });

  const data = await res.json();

  if (data.accessToken) {
    localStorage.setItem("token", data.accessToken);
    window.location.href = "dashboard.html";
  } else {
    document.getElementById("error").innerText = data.message;
  }
}

// LOAD PROFILE
async function loadProfile() {
  const token = localStorage.getItem("token");
  if (!token) return location.href = "login.html";

  const res = await fetch(`${API}/profile`, {
    headers: {
      "Authorization": `Bearer ${token}`
    }
  });

  const data = await res.json();

  document.getElementById("profile-username").innerText = data.data.username;
  document.getElementById("fullname").value = data.data.fullname || "";
}

// UPDATE PROFILE
async function updateProfile() {
  const fullname = document.getElementById("fullname").value;
  const token = localStorage.getItem("token");

  await fetch(`${API}/profile`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify({ fullname })
  });

  alert("Profile updated");
}

// LOGOUT
function logout() {
  localStorage.removeItem("token");
  location.href = "login.html";
}

// DELETE PROFILE
async function deleteAccount() {
  const confirmDelete = confirm(
    "Are you sure? This action cannot be undone."
  );

  if (!confirmDelete) return;

  const token = getToken();

  const res = await fetch("http://localhost:3000/api/auth/profile", {
    method: "DELETE",
    headers: {
      "Authorization": `Bearer ${token}`
    }
  });

  if (res.ok) {
    localStorage.removeItem("token");
    alert("Account deleted successfully");
    window.location.href = "register.html";
  } else {
    alert("Failed to delete account");
  }
}

// AUTO LOAD
if (window.location.pathname.includes("profile")) {
  loadProfile();
}

if (window.location.pathname.includes("dashboard")) {
  requireAuth();
  loadNotes();
}
