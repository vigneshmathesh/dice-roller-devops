// Simple, dependency-free dice roller with small animation
const sidesEl = document.getElementById('sides');
const countEl = document.getElementById('count');
const rollBtn = document.getElementById('roll');
const clearBtn = document.getElementById('clear');
const resultsEl = document.getElementById('results');
const historyList = document.getElementById('historyList');

function randInt(min, max) {
  // inclusive
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function rollDice(sides, count) {
  const rolls = [];
  for (let i = 0; i < count; i++) {
    rolls.push(randInt(1, sides));
  }
  return rolls;
}

function showResults(sides, rolls) {
  resultsEl.innerHTML = '';
  const sum = rolls.reduce((a,b)=>a+b,0);
  const container = document.createElement('div');
  container.className = 'result-item';

  // Show each die as a chip
  rolls.forEach(r => {
    const chip = document.createElement('span');
    chip.className = 'dice-chip';
    chip.textContent = r;
    container.appendChild(chip);
  });

  const summary = document.createElement('div');
  summary.style.marginTop = '8px';
  summary.textContent = `Total: ${sum} (d${sides})`;
  container.appendChild(summary);

  resultsEl.appendChild(container);
}

function addHistory(sides, rolls) {
  const li = document.createElement('li');
  const ts = new Date().toLocaleTimeString();
  li.textContent = `[${ts}] d${sides} → ${rolls.join(', ')} (sum ${rolls.reduce((a,b)=>a+b,0)})`;
  historyList.prepend(li);
  // keep only last 20 entries
  while (historyList.children.length > 20) historyList.removeChild(historyList.lastChild);
}

function animateRoll(sides, count) {
  // quick "shuffling" animation before showing final result
  resultsEl.innerHTML = '<p class="hint">Rolling…</p>';
  const steps = 8;
  let step = 0;
  const interval = setInterval(() => {
    const temp = rollDice(sides, count);
    resultsEl.innerHTML = '';
    const node = document.createElement('div');
    node.className = 'result-item';
    temp.forEach(t => {
      const chip = document.createElement('span');
      chip.className = 'dice-chip';
      chip.textContent = t;
      node.appendChild(chip);
    });
    resultsEl.appendChild(node);
    step++;
    if (step >= steps) {
      clearInterval(interval);
      const final = rollDice(sides, count);
      showResults(sides, final);
      addHistory(sides, final);
    }
  }, 80);
}

rollBtn.addEventListener('click', () => {
  const sides = Number(sidesEl.value) || 6;
  let count = Number(countEl.value) || 1;
  if (count < 1) count = 1;
  if (count > 20) count = 20;
  animateRoll(sides, count);
});

clearBtn.addEventListener('click', () => {
  resultsEl.innerHTML = '<p class="hint">Results will appear here.</p>';
  historyList.innerHTML = '';
});

// initialize
resultsEl.innerHTML = '<p class="hint">Results will appear here.</p>';
