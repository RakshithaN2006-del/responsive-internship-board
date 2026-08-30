const grid = document.getElementById("internshipGrid");
const searchInput = document.getElementById("searchInput");
const domainFilter = document.getElementById("domainFilter");
const clearBtn = document.getElementById("clearBtn");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");
const errorState = document.getElementById("errorState");
const retryBtn = document.getElementById("retryBtn");

let internships = [];

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderCards(items) {
  grid.innerHTML = items.map(item => `
    <article class="card">
      <div class="card-top">
        <span class="domain">${escapeHTML(item.domain)}</span>
      </div>
      <h3>${escapeHTML(item.title)}</h3>
      <p class="company">${escapeHTML(item.company)}</p>
      <p class="location" aria-label="Location">📍 ${escapeHTML(item.location)}</p>
      <p class="description">${escapeHTML(item.description)}</p>
      <div class="skills" aria-label="Required skills">
        ${item.skills.map(skill => `<span class="skill">${escapeHTML(skill)}</span>`).join("")}
      </div>
      <div class="card-footer">
        <span class="duration">${escapeHTML(item.duration)}</span>
        <a class="apply-btn" href="${escapeHTML(item.applyUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Apply for ${escapeHTML(item.title)}">View opportunity</a>
      </div>
    </article>
  `).join("");

  emptyState.hidden = items.length !== 0;
  grid.hidden = items.length === 0;
  resultsCount.textContent = `${items.length} ${items.length === 1 ? "internship" : "internships"} found`;
}

function filterItems() {
  const query = searchInput.value.trim().toLowerCase();
  const domain = domainFilter.value;

  const filtered = internships.filter(item => {
    const searchable = [
      item.title,
      item.company,
      item.domain,
      item.location,
      item.description,
      ...item.skills
    ].join(" ").toLowerCase();

    return searchable.includes(query) &&
      (domain === "all" || item.domain === domain);
  });

  renderCards(filtered);
}

function populateDomains() {
  const domains = [...new Set(internships.map(item => item.domain))].sort();
  domainFilter.innerHTML = '<option value="all">All domains</option>' +
    domains.map(domain => `<option value="${escapeHTML(domain)}">${escapeHTML(domain)}</option>`).join("");
}

async function loadInternships() {
  errorState.hidden = true;
  grid.hidden = false;
  resultsCount.textContent = "Loading internships...";

  try {
    const response = await fetch("data.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Failed to load data");

    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("Invalid data format");

    internships = data;
    populateDomains();
    filterItems();
  } catch (error) {
    grid.innerHTML = "";
    grid.hidden = true;
    emptyState.hidden = true;
    errorState.hidden = false;
    resultsCount.textContent = "There was a problem loading the internships.";
  }
}

searchInput.addEventListener("input", filterItems);
domainFilter.addEventListener("change", filterItems);

clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  domainFilter.value = "all";
  filterItems();
  searchInput.focus();
});

retryBtn.addEventListener("click", loadInternships);

loadInternships();
