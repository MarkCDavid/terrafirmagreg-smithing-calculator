var INSTRUCTION_COUNT = 3;
var PRIORITY_OPTIONS = '<option value=""></option><option value="any">Any</option><option value="last">Last</option><option value="second-last">Second Last</option><option value="third-last">Third Last</option><option value="not-last">Not Last</option>';

function generateInstructionSets(container) {
  for (var i = 1; i <= INSTRUCTION_COUNT; i++) {
    var div = document.createElement('div');
    div.className = 'instruction-set instruction-set-' + i;
    div.innerHTML = '<img class="action-icon" src="res/empty.png" data-action="" alt="+">' +
      '<select class="priority">' + PRIORITY_OPTIONS + '</select>';
    container.appendChild(div);
  }
}

function groupConsecutive(actions) {
  var groups = [];
  for (var i = 0; i < actions.length; i++) {
    if (groups.length && groups[groups.length - 1].action === actions[i]) groups[groups.length - 1].count++;
    else groups.push({ action: actions[i], count: 1 });
  }
  return groups;
}

function createActionImage(action) {
  var img = document.createElement('img');
  img.src = 'res/' + action + '.png';
  img.alt = action;
  img.title = action.charAt(0).toUpperCase() + action.slice(1);
  img.className = 'result-icon';
  return img;
}

function renderActions(container, actions, grouped) {
  container.innerHTML = '';
  if (grouped) {
    groupConsecutive(actions).forEach(function (g) {
      var div = document.createElement('div');
      div.className = 'action-group';
      div.appendChild(createActionImage(g.action));
      var span = document.createElement('span');
      span.className = 'action-count';
      span.textContent = 'x ' + g.count;
      div.appendChild(span);
      container.appendChild(div);
    });
  } else {
    actions.forEach(function (a) { container.appendChild(createActionImage(a)); });
  }
}

function canonicalize(name) {
  return name.trim().toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9\-]/g, '');
}

function gatherCurrentState() {
  var target = document.getElementById('target-value').value;
  var instructions = [];
  document.querySelectorAll('.instruction-set').forEach(function (set) {
    instructions.push({
      action: set.querySelector('.action-icon').getAttribute('data-action') || '',
      priority: set.querySelector('.priority').value || ''
    });
  });
  return { target: target, instructions: instructions };
}

function populateInstructionSets(entry) {
  document.getElementById('target-value').value = entry.target || '';
  var sets = document.querySelectorAll('.instruction-set');
  entry.instructions.forEach(function (instr, i) {
    if (!sets[i]) return;
    var icon = sets[i].querySelector('.action-icon');
    icon.setAttribute('data-action', instr.action);
    icon.src = instr.action ? 'res/' + instr.action + '.png' : 'res/empty.png';
    sets[i].querySelector('.priority').value = instr.priority;
  });
}
