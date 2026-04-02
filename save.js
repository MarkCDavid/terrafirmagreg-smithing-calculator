var _replacingCanonical = null;

function closeSaveDialog() {
  _replacingCanonical = null;
  document.getElementById('save-dialog').classList.add('hidden');
}

function openSaveDialogWith(name, icon) {
  document.getElementById('save-name').value = name;
  var preview = document.getElementById('save-icon-preview');
  if (icon) {
    preview.src = icon;
    preview.classList.remove('hidden');
    document.getElementById('save-icon-hint').style.display = 'none';
  } else {
    preview.src = '';
    preview.classList.add('hidden');
    document.getElementById('save-icon-hint').style.display = '';
  }
  document.getElementById('save-dialog').classList.remove('hidden');
}

function openSaveDialog() {
  _replacingCanonical = null;
  openSaveDialogWith('', null);
}

function openUpdateDialog() {
  var canonical = getLoadedCanonical();
  if (!canonical) return;
  var entry = getEntry(canonical);
  if (!entry) return;
  _replacingCanonical = canonical;
  openSaveDialogWith(entry.name, entry.icon);
}

function initSaveDialog() {
  document.getElementById('save-button').addEventListener('click', openSaveDialog);
  document.getElementById('close-save-dialog').addEventListener('click', closeSaveDialog);
  document.getElementById('save-dialog').addEventListener('click', function (e) {
    if (e.target === this) closeSaveDialog();
  });

  document.getElementById('save-icon-drop').setAttribute('tabindex', '0');
  document.getElementById('save-icon-drop').addEventListener('paste', function (e) {
    var items = e.clipboardData.items;
    for (var i = 0; i < items.length; i++) {
      if (items[i].type.indexOf('image') !== -1) {
        var reader = new FileReader();
        reader.onload = function (ev) {
          document.getElementById('save-icon-preview').src = ev.target.result;
          document.getElementById('save-icon-preview').classList.remove('hidden');
          document.getElementById('save-icon-hint').style.display = 'none';
        };
        reader.readAsDataURL(items[i].getAsFile());
        break;
      }
    }
  });

  document.getElementById('save-confirm').addEventListener('click', function () {
    var name = document.getElementById('save-name').value.trim();
    if (!name) return;

    var canonical = canonicalize(name);
    var state = gatherCurrentState();
    var iconSrc = document.getElementById('save-icon-preview').src || '';
    var entries = getEntries();

    var entry = { name: name, canonical: canonical, target: state.target, instructions: state.instructions };
    if (iconSrc.indexOf('data:') === 0) entry.icon = iconSrc;
    else if (_replacingCanonical && entries[_replacingCanonical] && entries[_replacingCanonical].icon) entry.icon = entries[_replacingCanonical].icon;

    if (_replacingCanonical && _replacingCanonical !== canonical) delete entries[_replacingCanonical];
    entries[canonical] = entry;
    setEntries(entries);

    if (_replacingCanonical) {
      setLoadedEntry(canonical);
      showLoadedIndicator(name, entry.icon);
    }

    closeSaveDialog();
    loadSavedList();
  });
}
