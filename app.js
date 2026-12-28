const STORAGE_KEY = "campusconnect_v2";

const sampleReports = [
  { id: 1, type: "lost", name: "Blue water bottle", category: "Personal Items", place: "Central Library", desc: "Navy insulated bottle with a mountain sticker.", date: "2026-12-26", status: "open" },
  { id: 2, type: "found", name: "Wireless earbuds case", category: "Electronics", place: "Cafeteria", desc: "White earbuds case found near the entrance.", date: "2026-12-27", status: "open" },
  { id: 3, type: "lost", name: "Maths notebook", category: "Books & Notes", place: "Block B, Room 204", desc: "Blue spiral notebook with handwritten notes.", date: "2026-12-25", status: "open" },
  { id: 4, type: "found", name: "Silver key", category: "Other", place: "Sports ground", desc: "Single key on a plain ring. Please verify its details before collecting.", date: "2026-12-24", status: "open" }
];

const $ = (id) => document.getElementById(id);
const form = $("form");
const reportDialog = $("dialog");
const detailsDialog = $("details-dialog");
let reports = loadReports();
let activeType = "all";

function loadReports() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [...sampleReports];
  } catch {
    return [...sampleReports];
  }
}

function saveReports() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
    return true;
  } catch {
    showToast("Browser storage is unavailable. Your change may not be saved.");
    return false;
  }
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function readableDate(value) {
  if (!value) return "Date not provided";
  const parsed = new Date(value + "T00:00:00");
  return Number.isNaN(parsed.getTime())
    ? escapeHTML(value)
    : parsed.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function render() {
  const query = $("search").value.trim().toLowerCase();
  const category = $("category").value;

  const visible = reports.filter((report) => {
    const matchesType = activeType === "all"
      || (activeType === "returned" ? report.status === "returned" : report.type === activeType && report.status !== "returned");
    const matchesCategory = category === "all" || report.category === category;
    const searchable = [report.name, report.place, report.desc, report.category, report.type].join(" ").toLowerCase();
    return matchesType && matchesCategory && searchable.includes(query);
  });

  $("cards").innerHTML = visible.map((report) => {
    const statusLabel = report.status === "returned" ? "Returned" : report.type === "lost" ? "Lost item" : "Found item";
    return `
      <article class="card">
        <div class="card-top"><span class="tag ${report.status === "returned" ? "tag-returned" : ""}">${statusLabel}</span><span class="category-label">${escapeHTML(report.category)}</span></div>
        <h3>${escapeHTML(report.name)}</h3>
        <p class="muted">${escapeHTML(report.desc)}</p>
        <p class="card-meta">📍 ${escapeHTML(report.place)}</p>
        <p class="muted">Reported: ${readableDate(report.date)}</p>
        <button class="button button-small" type="button" data-open-report="${report.id}">View report</button>
      </article>`;
  }).join("");

  $("empty").classList.toggle("hidden", visible.length !== 0);
  $("total").textContent = reports.length;
  $("lost").textContent = reports.filter((r) => r.type === "lost" && r.status === "open").length;
  $("found").textContent = reports.filter((r) => r.type === "found" && r.status === "open").length;
  $("returned").textContent = reports.filter((r) => r.status === "returned").length;
  $("results-count").textContent = `${visible.length} report${visible.length === 1 ? "" : "s"}`;
}

function openReportDialog() {
  form.reset();
  reportDialog.showModal();
}

function showToast(message) {
  $("toast").textContent = message;
  $("toast").classList.remove("hidden");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => $("toast").classList.add("hidden"), 2800);
}

$("add").addEventListener("click", openReportDialog);
$("hero-add").addEventListener("click", openReportDialog);
$("search").addEventListener("input", render);
$("category").addEventListener("change", render);
$("type").addEventListener("change", (event) => {
  activeType = event.target.value;
  render();
});
$("close").addEventListener("click", () => reportDialog.close());
$("details-close").addEventListener("click", () => detailsDialog.close());

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const report = {
    id: Date.now(),
    type: data.get("type"),
    name: String(data.get("name")).trim(),
    category: data.get("category"),
    place: String(data.get("place")).trim(),
    desc: String(data.get("desc")).trim(),
    date: data.get("date") || "",
    status: "open"
  };

  reports.unshift(report);
  saveReports();
  reportDialog.close();
  render();
  showToast("Your report has been added on this device.");
});

$("cards").addEventListener("click", (event) => {
  const button = event.target.closest("[data-open-report]");
  if (!button) return;
  const report = reports.find((item) => item.id === Number(button.dataset.openReport));
  if (!report) return;

  $("details-title").textContent = report.name;
  $("details-type").textContent = report.status === "returned"
    ? "Returned"
    : report.type === "lost" ? "Lost item" : "Found item";
  $("details-category").textContent = report.category;
  $("details-place").textContent = report.place;
  $("details-date").textContent = readableDate(report.date);
  $("details-description").textContent = report.desc;
  $("mark-returned").classList.toggle("hidden", report.status === "returned");
  $("mark-returned").dataset.id = report.id;
  detailsDialog.showModal();
});

$("mark-returned").addEventListener("click", (event) => {
  const report = reports.find((item) => item.id === Number(event.currentTarget.dataset.id));
  if (!report || report.status === "returned") return;
  const confirmed = window.confirm("Only mark this item as returned after checking that it has reached its rightful owner. Continue?");
  if (!confirmed) return;
  report.status = "returned";
  saveReports();
  detailsDialog.close();
  render();
  showToast("Report updated. Item marked as returned.");
});

$("reset-demo").addEventListener("click", () => {
  const confirmed = window.confirm("Reset this browser's reports to the original sample data? This cannot be undone.");
  if (!confirmed) return;
  reports = [...sampleReports];
  saveReports();
  $("search").value = "";
  $("category").value = "all";
  $("type").value = "all";
  activeType = "all";
  render();
  showToast("Sample reports restored.");
});

render();
