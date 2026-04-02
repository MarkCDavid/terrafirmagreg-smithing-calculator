var _loadedCanonical = null;
var _loadedSnapshot = null;

function getLoadedCanonical() { return _loadedCanonical; }

function refreshUpdateButton() {
  var btn = document.getElementById('save-loaded');
  if (btn) btn.disabled = !(_loadedCanonical && _loadedSnapshot !== JSON.stringify(gatherCurrentState()));
}

function showLoadedIndicator(name, icon) {
  var el = document.getElementById('loaded-indicator');
  var info = el.querySelector('.loaded-info');
  info.innerHTML = icon ? '<img src="' + icon + '" alt="">' : '';
  var span = document.createElement('span');
  span.textContent = name;
  info.appendChild(span);
  el.classList.remove('hidden');
  document.getElementById('save-loaded').disabled = true;
}

function setLoadedEntry(canonical) {
  _loadedCanonical = canonical;
  _loadedSnapshot = JSON.stringify(gatherCurrentState());
}

function clearLoadedEntry() {
  _loadedCanonical = null;
  _loadedSnapshot = null;
  var el = document.getElementById('loaded-indicator');
  el.classList.add('hidden');
  el.querySelector('.loaded-info').innerHTML = '';
  document.getElementById('save-loaded').disabled = true;
}

function saveLoadedEntry() {
  if (!_loadedCanonical) return;
  var entry = getEntry(_loadedCanonical);
  if (!entry) return;
  var state = gatherCurrentState();
  entry.target = state.target;
  entry.instructions = state.instructions;
  var entries = getEntries();
  entries[_loadedCanonical] = entry;
  setEntries(entries);
  _loadedSnapshot = JSON.stringify(gatherCurrentState());
  refreshUpdateButton();
  loadSavedList();
}
