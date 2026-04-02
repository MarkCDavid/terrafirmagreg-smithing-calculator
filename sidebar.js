var SVG_DELETE = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14"/></svg>';

function deleteEntry(canonical, name) {
  if (!confirm('Delete "' + name + '"?')) return;
  var entries = getEntries();
  delete entries[canonical];
  setEntries(entries);
  loadSavedList();
}

function createSavedItem(entry) {
  var item = document.createElement('div');
  item.className = 'saved-item';
  item.innerHTML =
    '<img class="saved-item-icon" src="' + (entry.icon || 'res/empty.png') + '" alt="">' +
    '<span class="saved-item-name">' + entry.name + '</span>';

  var del = document.createElement('button');
  del.className = 'saved-item-btn saved-item-delete';
  del.innerHTML = SVG_DELETE;
  del.addEventListener('click', function (e) { e.stopPropagation(); deleteEntry(entry.canonical, entry.name); });
  item.appendChild(del);

  item.addEventListener('click', function () { loadEntry(entry.canonical); });
  return item;
}

function loadSavedList() {
  var entries = getEntries();
  var list = document.getElementById('saved-list');
  list.innerHTML = '';
  Object.keys(entries).sort(function (a, b) {
    return entries[a].name.localeCompare(entries[b].name);
  }).forEach(function (key) {
    list.appendChild(createSavedItem(entries[key]));
  });
  filterSavedList();
}

function filterSavedList() {
  var query = document.getElementById('saved-search').value.toLowerCase();
  document.querySelectorAll('.saved-item').forEach(function (item) {
    var name = item.querySelector('.saved-item-name').textContent.toLowerCase();
    item.style.display = name.indexOf(query) !== -1 ? '' : 'none';
  });
}

function loadEntry(canonical) {
  var entry = getEntry(canonical);
  if (!entry) return;
  populateInstructionSets(entry);
  showLoadedIndicator(entry.name, entry.icon);
  runCalculation();
  setLoadedEntry(canonical);
}

function parseImport(json) {
  try {
    var imported = JSON.parse(json);
    if (imported.actions) setSavedActions(imported.actions);
    if (imported.settings) setSettings(imported.settings);
    if (imported.entries) setEntries(Object.assign(getEntries(), imported.entries));
    ACTIONS = loadActions();
    loadSavedList();
  } catch (err) {
    alert('Invalid file format');
  }
}

function exportData() {
  var json = JSON.stringify({ entries: getEntries(), actions: getSavedActions() || ACTIONS, settings: getSettings() });
  var url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
  var anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'tfc-smithing-data.json';
  anchor.click();
  URL.revokeObjectURL(url);
}

function importData() {
  var input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json';
  input.addEventListener('change', function () {
    var file = input.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (ev) { parseImport(ev.target.result); };
    reader.readAsText(file);
  });
  input.click();
}

function initSidebar() {
  document.getElementById('saved-search').addEventListener('input', filterSavedList);
  document.getElementById('export-data').addEventListener('click', exportData);
  document.getElementById('import-data').addEventListener('click', importData);
  loadSavedList();
}
