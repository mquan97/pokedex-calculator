const display = document.querySelector('output');
const trail = document.querySelector('#history');
const operations = {
  '+': (a, b) => a + b,
  '−': (a, b) => a - b,
  '×': (a, b) => a * b,
  '÷': (a, b) => a / b
};
let entry = '0', left = null, operator = '', waiting = false, finished = false;

function reset() {
  entry = '0';
  left = null;
  operator = '';
  waiting = finished = false;
  trail.textContent = '';
}

function format(value) {
  return Number.isFinite(value) ? String(Number(value.toPrecision(12))) : 'Error';
}

function input(key) {
  const numeric = /^[0-9.]$/.test(key);
  if (key === 'AC' || entry === 'Error') reset();
  if (numeric) {
    if (finished && !operator) reset();
    if (waiting || finished) entry = '0';
    finished = false;
    waiting = false;
    if (key === '.') {
      if (!entry.includes('.')) entry += '.';
    } else if (entry.replace(/[-.]/g, '').length < 12) {
      entry = entry.replace(/^(-?)0$/, '$1') + key;
    }
  } else if (key === '⌫') {
    if (finished) reset();
    if (!waiting) entry = entry.slice(0, -1).replace(/^-?$/, '0');
  } else if (key === '±' || key === '%') {
    if (waiting) return;
    if (finished && !operator) trail.textContent = '';
    if (key === '±') entry = entry.startsWith('-') ? entry.slice(1) : '-' + entry;
    else {
      entry = format(Number(entry) / 100);
      finished = true;
    }
  } else if (key in operations || key === '=') {
    if (operator && !waiting) {
      trail.textContent = left + ' ' + operator + ' ' + entry + ' =';
      entry = format(operations[operator](left, Number(entry)));
      operator = '';
      finished = true;
    }
    if (key !== '=' && entry !== 'Error') {
      left = Number(entry);
      operator = key;
      waiting = true;
      finished = false;
      trail.textContent = left + ' ' + operator;
    }
  }
  display.textContent = entry;
  display.style.fontSize = '56px';
  while (display.scrollWidth > display.clientWidth && parseInt(display.style.fontSize) > 14) {
    display.style.fontSize = parseInt(display.style.fontSize) - 2 + 'px';
  }
}

document.querySelector('.keys').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button) input(button.textContent);
});

const shortcuts = { Enter: '=', Escape: 'AC', Backspace: '⌫', '/': '÷', '*': '×', '-': '−' };
document.addEventListener('keydown', event => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key === 'Enter' && event.target.matches('button:focus-visible')) return;
  const key = shortcuts[event.key] || event.key;
  if (/^[0-9.+%=]$/.test(key) || event.key in shortcuts) {
    event.preventDefault();
    if (event.target.matches('button')) event.target.blur();
    input(key);
  }
});


/* Generation I keypad */
const pokedex = Array.from({ length: 151 }, (_, index) => index + 1);
const moves = {
  '÷': ['poison', 'Sludge Bomb'],
  '×': ['electric', 'Thunderbolt'],
  '−': ['ice', 'Ice Beam'],
  '+': ['fire', 'Flamethrower']
};
document.querySelectorAll('.keys button').forEach(button => {
  const key = button.textContent;
  if (/^[0-9]$/.test(key)) {
    const [id] = pokedex.splice(Math.floor(Math.random() * pokedex.length), 1);
    button.classList.add('digit');
    button.title = 'Pokédex #' + String(id).padStart(3, '0');
    button.style.backgroundImage = 'url(https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/' + id + '.png)';
  } else if (moves[key]) {
    const [type, name] = moves[key];
    button.classList.add('move', type);
    button.title = name;
  }
});
