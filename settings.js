function closeSettings() {
  document.getElementById('settings-page').classList.add('hidden');
}

function initSettings() {
  document.getElementById('settings-button').addEventListener('click', function () {
    for (var key in DEFAULT_ACTIONS) {
      var input = document.getElementById('setting-' + key);
      if (input) input.value = ACTIONS[key];
    }
    document.getElementById('setting-group-actions').checked = getSettings().groupActions !== false;
    document.getElementById('settings-page').classList.remove('hidden');
  });

  document.getElementById('close-settings').addEventListener('click', closeSettings);
  document.getElementById('settings-page').addEventListener('click', function (e) {
    if (e.target === this) closeSettings();
  });

  document.getElementById('save-settings').addEventListener('click', function () {
    var values = {};
    for (var key in DEFAULT_ACTIONS) {
      var input = document.getElementById('setting-' + key);
      if (input) values[key] = Number(input.value);
    }
    setSavedActions(values);
    var settings = getSettings();
    settings.groupActions = document.getElementById('setting-group-actions').checked;
    setSettings(settings);
    ACTIONS = loadActions();
    closeSettings();
    runCalculation();
  });

  document.getElementById('reset-settings').addEventListener('click', function () {
    setSavedActions(null);
    setSettings({});
    ACTIONS = loadActions();
    for (var key in DEFAULT_ACTIONS) {
      var input = document.getElementById('setting-' + key);
      if (input) input.value = DEFAULT_ACTIONS[key];
    }
    document.getElementById('setting-group-actions').checked = true;
    runCalculation();
  });
}
