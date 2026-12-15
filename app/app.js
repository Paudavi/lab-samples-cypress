// LabSamples: a tiny app that looks like a lab data platform.
// Plain JavaScript on purpose: Cypress tests the page the browser renders,
// so the same tests would work if this were written in React.

const ID_PATTERN = /^S-\d{3}$/;

const state = {
  samples: [],
  filter: "ALL",
  search: "",
  unit: "Da",
};

const $ = (testId) => document.querySelector(`[data-testid="${testId}"]`);
const show = (el) => el.classList.remove("hidden");
const hide = (el) => el.classList.add("hidden");

// ---------- Session ----------
// After a successful login the API returns a Bearer token. The app keeps it in sessionStorage
// and sends it in the Authorization header of every API request.
function currentUser() {
  return sessionStorage.getItem("lab-token") ? sessionStorage.getItem("lab-user") : null;
}

function authHeaders() {
  return { Authorization: `Bearer ${sessionStorage.getItem("lab-token")}` };
}

function clearSession() {
  sessionStorage.removeItem("lab-token");
  sessionStorage.removeItem("lab-user");
}

function render() {
  const user = currentUser();
  const loginPage = document.getElementById("login-page");
  const samplesPage = document.getElementById("samples-page");
  const userBar = document.getElementById("user-bar");

  if (!user) {
    show(loginPage);
    hide(samplesPage);
    hide(userBar);
    return;
  }
  hide(loginPage);
  show(samplesPage);
  show(userBar);
  $("user-email").textContent = user;
  loadSamples();
}

$("login-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = $("login-email").value.trim();
  const password = $("login-password").value;
  const response = await fetch("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!response.ok) {
    show($("login-error"));
    return;
  }
  const { token } = await response.json();
  hide($("login-error"));
  sessionStorage.setItem("lab-token", token);
  sessionStorage.setItem("lab-user", email);
  render();
});

$("logout").addEventListener("click", async () => {
  await fetch("/api/logout", { method: "POST", headers: authHeaders() });
  clearSession();
  $("login-email").value = "";
  $("login-password").value = "";
  render();
});

// ---------- Samples ----------
async function loadSamples() {
  show($("loading"));
  hide($("load-error"));
  hide($("samples-table"));
  hide($("empty-state"));
  try {
    const response = await fetch("/api/samples", { headers: authHeaders(), cache: "no-store" });
    if (response.status === 401) {
      // The token expired or is invalid: back to the sign in page
      clearSession();
      render();
      return;
    }
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    state.samples = await response.json();
    hide($("loading"));
    renderSamples();
  } catch (error) {
    hide($("loading"));
    show($("load-error"));
  }
}

function formatMass(massDa) {
  return state.unit === "Da"
    ? `${massDa} Da`
    : `${(massDa / 1000).toFixed(3)} kDa`;
}

function visibleSamples() {
  const term = state.search.toLowerCase();
  return state.samples.filter((s) => {
    const matchesInstrument = state.filter === "ALL" || s.instrument === state.filter;
    const matchesSearch =
      term === "" || s.id.toLowerCase().includes(term) || s.name.toLowerCase().includes(term);
    return matchesInstrument && matchesSearch;
  });
}

function renderSamples() {
  const total = state.samples.length;
  const processed = state.samples.filter((s) => s.status === "Processed").length;
  $("summary-total").textContent = `${total} ${total === 1 ? "sample" : "samples"}`;
  $("summary-processed").textContent = `${processed} processed`;

  const rows = visibleSamples();
  const tbody = $("samples-table").querySelector("tbody");
  tbody.innerHTML = "";

  if (rows.length === 0) {
    hide($("samples-table"));
    show($("empty-state"));
    return;
  }
  hide($("empty-state"));
  show($("samples-table"));

  rows.forEach((s) => {
    const tr = document.createElement("tr");
    tr.setAttribute("data-testid", "sample-row");
    tr.innerHTML = `
      <td data-testid="sample-id"></td>
      <td data-testid="sample-name"></td>
      <td data-testid="sample-instrument"></td>
      <td data-testid="sample-mass"></td>
      <td data-testid="sample-status"></td>`;
    tr.querySelector('[data-testid="sample-id"]').textContent = s.id;
    tr.querySelector('[data-testid="sample-name"]').textContent = s.name;
    tr.querySelector('[data-testid="sample-instrument"]').textContent = s.instrument;
    tr.querySelector('[data-testid="sample-mass"]').textContent = formatMass(s.massDa);
    tr.querySelector('[data-testid="sample-status"]').textContent = s.status;
    tbody.appendChild(tr);
  });
}

$("filter-instrument").addEventListener("change", (e) => {
  state.filter = e.target.value;
  renderSamples();
});

$("search").addEventListener("input", (e) => {
  state.search = e.target.value;
  renderSamples();
});

$("unit-toggle").addEventListener("click", () => {
  state.unit = state.unit === "Da" ? "kDa" : "Da";
  $("unit-toggle").textContent = state.unit === "Da" ? "Show kDa" : "Show Da";
  renderSamples();
});

// ---------- Add a sample ----------
function validate({ id, name, instrument, mass }) {
  if (!ID_PATTERN.test(id)) return "Sample ID must look like S-001";
  if (state.samples.some((s) => s.id === id)) return `Sample ${id} already exists`;
  if (name === "") return "Name is required";
  if (instrument === "") return "Choose an instrument";
  const massDa = Number(mass);
  if (mass === "" || Number.isNaN(massDa) || massDa <= 0) return "Mass must be a positive number";
  return null;
}

$("add-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = {
    id: $("new-id").value.trim(),
    name: $("new-name").value.trim(),
    instrument: $("new-instrument").value,
    mass: $("new-mass").value.trim(),
  };
  const error = validate(input);
  if (error) {
    $("form-error").textContent = error;
    show($("form-error"));
    hide($("form-success"));
    return;
  }
  state.samples.push({
    id: input.id,
    name: input.name,
    instrument: input.instrument,
    massDa: Number(input.mass),
    status: "Queued",
  });
  hide($("form-error"));
  $("form-success").textContent = `Sample ${input.id} added`;
  show($("form-success"));
  event.target.reset();
  renderSamples();
});

render();
