/* SRX public database landing page.
   Renders the home page from the same record index the archive uses
   (window.SRX_PUBLIC_ARCHIVE), so the two can never disagree. */
(() => {
  const archive = window.SRX_PUBLIC_ARCHIVE;
  if (!archive) return;

  const LEDGER_PREVIEW = 14;
  const BRIEFING_IDS = ["the-realm", "continental-survey", "midgar"];

  const esc = (value) => {
    const node = document.createElement("span");
    node.textContent = String(value ?? "");
    return node.innerHTML;
  };
  const byId = (id) => document.getElementById(id);
  const findRecord = (id) => archive.records.find((r) => r.id === id || (r.aliases || []).includes(id));
  const recordUrl = (id) => `lore/record/?id=${encodeURIComponent(id)}`;
  const recordCode = (record) => `SRX-PA-${record.id.toUpperCase()}`;
  const categoryLabel = (id) => (archive.categories.find((c) => c.id === id) || {}).label || "Archive";
  const inDirectory = (record, id) => (record.directories || []).includes(id);

  // Records sorted the way a registry would file them: directory order, then title.
  const order = archive.categories.map((c) => c.id);
  const records = archive.records.slice().sort((a, b) =>
    (order.indexOf(a.category) - order.indexOf(b.category)) || a.title.localeCompare(b.title));

  byId("db-era").textContent = archive.currentEra;
  byId("db-updated").textContent = archive.updated;

  const withImage = archive.records.filter((r) => r.image).length;
  byId("db-stats").innerHTML = [
    ["Records indexed", archive.records.length],
    ["Directories", archive.directories.length],
    ["Records with imagery", withImage],
    ["Access tier", "Public"],
  ].map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join("");

  byId("db-directories").innerHTML = archive.directories.map((directory, index) => {
    const count = archive.records.filter((r) => inDirectory(r, directory.id)).length;
    const image = directory.image
      ? `<img src="${esc(directory.image.remote)}" alt="" loading="lazy">`
      : "";
    return `<a class="db-directory" href="lore/${esc(directory.href)}">
      <div class="db-directory-thumb">${image}</div>
      <div class="db-directory-body">
        <span class="db-code">DIR-${String(index + 1).padStart(2, "0")}</span>
        <h3>${esc(directory.label)}</h3>
        <p>${esc(directory.description)}</p>
      </div>
      <div class="db-directory-count"><strong>${count}</strong><span>records</span></div>
    </a>`;
  }).join("");

  byId("db-briefings").innerHTML = BRIEFING_IDS.map(findRecord).filter(Boolean).map((record) => {
    const facts = (record.facts || []).slice(0, 4)
      .map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join("");
    const image = record.image
      ? `<img src="${esc(record.image.remote)}" alt="${esc(record.image.alt)}" loading="lazy">`
      : `<div class="db-briefing-noimage">${esc(record.imageStatus || "No public image on file")}</div>`;
    return `<a class="db-briefing" href="${recordUrl(record.id)}">
      <div class="db-briefing-media">${image}</div>
      <div class="db-briefing-body">
        <span class="db-code">${esc(recordCode(record))} // ${esc(record.classification)}</span>
        <h3>${esc(record.title)}</h3>
        <p>${esc(record.summary)}</p>
        <dl class="db-facts">${facts}</dl>
        <strong class="db-open">Open full record</strong>
      </div>
    </a>`;
  }).join("");

  const ledgerHead = `<thead><tr>
    <th scope="col">Record no.</th><th scope="col">Subject</th>
    <th scope="col">Directory</th><th scope="col">Classification</th>
  </tr></thead>`;
  const ledgerRow = (record) => `<tr>
    <td class="db-code" data-label="Record no.">${esc(recordCode(record))}</td>
    <td data-label="Subject"><a href="${recordUrl(record.id)}">${esc(record.title)}</a><span>${esc(record.subtitle || "")}</span></td>
    <td data-label="Directory">${esc(categoryLabel(record.category))}</td>
    <td data-label="Classification">${esc(record.classification)}</td>
  </tr>`;
  const ledgerTable = (rows) => rows.length
    ? `${ledgerHead}<tbody>${rows.map(ledgerRow).join("")}</tbody>`
    : `<tbody><tr><td class="db-empty">No public record matches. Try a name, place, faction, or event.</td></tr></tbody>`;

  let activeFilter = "all";
  let expanded = false;
  const moreButton = byId("db-ledger-more");

  function renderLedger() {
    const rows = activeFilter === "all" ? records : records.filter((r) => inDirectory(r, activeFilter));
    const shown = expanded ? rows : rows.slice(0, LEDGER_PREVIEW);
    byId("db-ledger").innerHTML = ledgerTable(shown);
    moreButton.hidden = expanded || rows.length <= LEDGER_PREVIEW;
    moreButton.textContent = `Show all ${rows.length} records`;
  }

  const filters = [{ id: "all", label: "All records" }, ...archive.directories];
  byId("db-filters").innerHTML = filters.map((f) =>
    `<button type="button" class="db-filter" data-filter="${esc(f.id)}" aria-pressed="${f.id === "all"}">${esc(f.label)}</button>`).join("");
  byId("db-filters").addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    activeFilter = button.dataset.filter;
    expanded = false;
    document.querySelectorAll(".db-filter").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    renderLedger();
  });
  moreButton.addEventListener("click", () => { expanded = true; renderLedger(); });
  renderLedger();

  const searchInput = byId("db-search");
  const resultsSection = byId("db-results-section");
  const status = byId("db-search-status");
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    if (!query) {
      resultsSection.hidden = true;
      status.textContent = "";
      return;
    }
    const matches = records.filter((r) =>
      [r.title, r.subtitle, r.summary, r.classification, ...(r.aliases || []), ...(r.facts || []).flat()]
        .join(" ").toLowerCase().includes(query));
    resultsSection.hidden = false;
    byId("db-results-title").textContent = `${matches.length} record${matches.length === 1 ? "" : "s"} for “${searchInput.value.trim()}”`;
    byId("db-results").innerHTML = ledgerTable(matches);
    status.textContent = `${matches.length} of ${records.length} records match.`;
  });
})();
