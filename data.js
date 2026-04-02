var STORAGE_PREFIX = 'tfc_';

function _load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(STORAGE_PREFIX + key)) || fallback; }
  catch (e) { return fallback; }
}

function _save(key, value) {
  if (value == null) localStorage.removeItem(STORAGE_PREFIX + key);
  else localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
}

var _entries = _load('entries', {});
var _settings = _load('settings', {});
var _savedActions = _load('actions', null);

function getEntries() { return _entries; }
function getEntry(canonical) { return _entries[canonical]; }
function setEntries(entries) { _entries = entries; _save('entries', entries); }

function getSettings() { return _settings; }
function setSettings(settings) { _settings = settings; _save('settings', settings); }

function getSavedActions() { return _savedActions; }
function setSavedActions(actions) { _savedActions = actions; _save('actions', actions); }

var DEFAULT_ACTIONS = {
  punch: 2, bend: 7, upset: 13, shrink: 16,
  hit1: -3, hit2: -6, hit3: -9, draw: -15
};

function loadActions() {
  return Object.assign({}, DEFAULT_ACTIONS, getSavedActions());
}

var ACTIONS = loadActions();
