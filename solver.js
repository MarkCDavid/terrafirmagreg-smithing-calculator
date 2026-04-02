var HIT_COMBOS = {
  1: [
    ['hit1'], 
    ['hit2'], 
    ['hit3'],
  ],
  2: [
    ['hit1', 'hit1'], 
    ['hit1', 'hit2'], 
    ['hit2', 'hit2'], 
    ['hit2', 'hit3'], 
    ['hit3', 'hit3'],
  ],
  3: [
    ['hit1', 'hit1', 'hit1'], 
    ['hit1', 'hit1', 'hit2'], 
    ['hit1', 'hit2', 'hit2'],
    ['hit2', 'hit2', 'hit2'], 
    ['hit2', 'hit2', 'hit3'], 
    ['hit2', 'hit3', 'hit3'],
    ['hit3', 'hit3', 'hit3'],
  ]
};

function getInstructionCounts(instructions) {
  var counts = { last: 0, secondLast: 0, thirdLast: 0, notLast: 0, any: 0, hit: 0 };
  for (var i = 0; i < instructions.length; i++) {
    var p = instructions[i].priority;
    if (p === 'last') counts.last++;
    else if (p === 'second-last') counts.secondLast++;
    else if (p === 'third-last') counts.thirdLast++;
    else if (p === 'not-last') counts.notLast++;
    else counts.any++;
    if (instructions[i].action === 'hit') counts.hit++;
  }
  return counts;
}

function validateInstructions(length, counts) {
  if (counts.last > 1 || counts.secondLast > 1 || counts.thirdLast > 1)
    throw new Error('Duplicate fixed-position priority');
  if (counts.secondLast > 0 && length < 2)
    throw new Error('second-last requires at least 2 instructions');
  if (counts.thirdLast > 0 && length < 3)
    throw new Error('third-last requires at least 3 instructions');
  var availableNonLastPositions = (length - 1) - counts.secondLast - counts.thirdLast;
  if (counts.notLast > availableNonLastPositions)
    throw new Error('Too many not-last instructions for available positions');
}

function canPlace(instruction, position, length) {
  var priority = instruction.priority;
  if (priority === 'last' && position !== length - 1) return false;
  if (priority === 'second-last' && position !== length - 2) return false;
  if (priority === 'third-last' && position !== length - 3) return false;
  if (priority === 'not-last' && position === length - 1) return false;
  return true;
}

function validPermutations(instructions, length) {
  var results = [];

  function build(placed, remaining) {
    if (remaining.length === 0) {
      results.push(placed);
      return;
    }

    var currentPosition = placed.length;
    var tried = {};

    for (var i = 0; i < remaining.length; i++) {
      var c = remaining[i];
      if (!canPlace(c, currentPosition, length)) continue;

      var key = c.action + '|' + (c.priority === 'not-last' ? 'any' : c.priority);
      if (tried[key]) continue;
      tried[key] = true;

      build(placed.concat([c]), remaining.slice(0, i).concat(remaining.slice(i + 1)));
    }
  }

  build([], instructions);
  return results;
}

function getValidPermutations(instructions) {
  var length = instructions.length;
  if (length === 0) return [];

  var counts = getInstructionCounts(instructions);
  validateInstructions(length, counts);

  var permutations = validPermutations(instructions, length);
  if (counts.hit === 0) return permutations;

  var result = [];
  permutations.forEach(function (perm) {
    HIT_COMBOS[counts.hit].forEach(function (combo) {
      var hitIndex = 0;
      result.push(perm.map(function (instr) {
        return instr.action === 'hit' ? { action: combo[hitIndex++], priority: instr.priority } : instr;
      }));
    });
  });
  return result;
}

function solveSetup(preTargetValue, actions) {
  if (preTargetValue <= 0) return [];

  var dp = Array(preTargetValue + 1).fill(Infinity);
  dp[0] = 0;

  for (var i = 0; i <= preTargetValue; i++) {
    if (dp[i] !== Infinity) {
      for (var action in actions) {
        var next = i + actions[action];
        if (next <= preTargetValue) dp[next] = Math.min(dp[next], dp[i] + 1);
      }
    }
  }

  var result = [];
  var cur = preTargetValue;
  while (cur > 0) {
    for (var action in actions) {
      var prev = cur - actions[action];
      if (prev >= 0 && dp[prev] === dp[cur] - 1) {
        result.push(action);
        cur = prev;
        break;
      }
    }
  }

  result.reverse();
  return result;
}

function calculate(targetValue, instructions, actions) {
  var permutations = getValidPermutations(instructions);

  if (permutations.length === 0)
    return { setup: solveSetup(targetValue, actions), final: [] };

  var best = null;
  permutations.forEach(function (perm) {
    var sum = 0;
    perm.forEach(function (instr) { sum += actions[instr.action]; });

    var preTarget = targetValue - sum;
    if (preTarget < 0) return;

    var setup = solveSetup(preTarget, actions);
    var total = setup.length + perm.length;

    if (!best || total < best.total) {
      best = { total: total, setup: setup, final: perm.map(function (i) { return i.action; }) };
    }
  });

  return best ? { setup: best.setup, final: best.final } : { setup: solveSetup(targetValue, actions), final: [] };
}
