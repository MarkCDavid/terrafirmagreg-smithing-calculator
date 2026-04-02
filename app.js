function resetPage() {
  document.getElementById('target-value').value = '';
  document.querySelectorAll('.instruction-set').forEach(function (set) {
    var icon = set.querySelector('.action-icon');
    icon.src = 'res/empty.png';
    icon.setAttribute('data-action', '');
    icon.title = 'None';
    set.querySelector('.priority').selectedIndex = 0;
  });
  document.getElementById('result').classList.remove('visible');
  document.getElementById('setup-actions').innerHTML = '';
  document.getElementById('final-actions').innerHTML = '';
  clearLoadedEntry();
}

function runCalculation() {
  var targetValue = parseInt(document.getElementById('target-value').value);
  var instructions = [];
  document.querySelectorAll('.instruction-set').forEach(function (set) {
    var action = set.querySelector('.action-icon').getAttribute('data-action');
    var priority = set.querySelector('.priority').value;
    if (action && priority) instructions.push({ action: action, priority: priority });
  });

  var result = calculate(targetValue, instructions, ACTIONS);
  var grouped = getSettings().groupActions !== false;
  renderActions(document.getElementById('setup-actions'), result.setup, grouped);
  renderActions(document.getElementById('final-actions'), result.final, grouped);
  document.getElementById('result').classList.add('visible');
}

document.addEventListener('DOMContentLoaded', function () {
  generateInstructionSets(document.getElementById('instruction-card'));

  document.getElementById('target-value').addEventListener('input', refreshUpdateButton);
  document.querySelectorAll('.priority').forEach(function (sel) {
    sel.addEventListener('change', refreshUpdateButton);
  });

  document.querySelectorAll('.action-icon').forEach(function (icon) {
    icon.addEventListener('click', function () { openPopup(this); });
  });

  document.getElementById('calculate-button').addEventListener('click', runCalculation);
  document.getElementById('reset-button').addEventListener('click', resetPage);
  document.getElementById('save-loaded').addEventListener('click', saveLoadedEntry);
  document.getElementById('update-loaded').addEventListener('click', openUpdateDialog);

  initActionPopup();
  initSaveDialog();
  initSettings();
  initSidebar();

  resetPage();
});
