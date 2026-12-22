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
  if (picker.open) return;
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

const moves = {
  '÷': ['poison', 'Sludge Bomb'],
  '×': ['electric', 'Thunderbolt'],
  '−': ['ice', 'Ice Beam'],
  '+': ['fire', 'Flamethrower']
};
document.querySelectorAll('.keys button').forEach(button => {
  const key = button.textContent;
  if (/^[0-9]$/.test(key)) {
    button.classList.add('digit');
  } else if (moves[key]) {
    const [type, name] = moves[key];
    button.classList.add('move', type);
    button.title = name;
  }
});

// Character images from AniList and HP-API.
const casts = {
  naruto: [
    ["Itachi Uchiha","https://s4.anilist.co/file/anilistcdn/character/large/b14-9Kb1E5oel1ke.png"],
    ["Kakashi Hatake","https://s4.anilist.co/file/anilistcdn/character/large/b85-mkVBh2yjxjmx.png"],
    ["Naruto Uzumaki","https://s4.anilist.co/file/anilistcdn/character/large/b17-phjcWCkRuIhu.png"],
    ["Sasuke Uchiha","https://s4.anilist.co/file/anilistcdn/character/large/b13-SISLEw1oAD7a.png"],
    ["Shikamaru Nara","https://s4.anilist.co/file/anilistcdn/character/large/b2007-QaesJlIZDifj.jpg"],
    ["Gaara","https://s4.anilist.co/file/anilistcdn/character/large/b1662-4E5J0LX9jZKZ.png"],
    ["Jiraiya","https://s4.anilist.co/file/anilistcdn/character/large/b2423-RO5MyoXSA9OL.png"],
    ["Minato Namikaze","https://s4.anilist.co/file/anilistcdn/character/large/b2535-Xq9WKNPJQEt3.png"],
    ["Hinata Hyuuga","https://s4.anilist.co/file/anilistcdn/character/large/b1555-Q41GLTV3FvYF.png"],
    ["Pain","https://s4.anilist.co/file/anilistcdn/character/large/b3180-ITMGBLWNBOgV.png"],
    ["Rock Lee","https://s4.anilist.co/file/anilistcdn/character/large/b306-oUTOO45xInXt.png"],
    ["Sakura Haruno","https://s4.anilist.co/file/anilistcdn/character/large/b145-IorfpI8arxeX.png"],
    ["Guy Might","https://s4.anilist.co/file/anilistcdn/character/large/b307-xieUEdhdTVwQ.png"],
    ["Neji Hyuuga","https://s4.anilist.co/file/anilistcdn/character/large/b1694-TL4obouDwJ7k.jpg"],
    ["Tsunade Senju","https://s4.anilist.co/file/anilistcdn/character/large/b2767-r61Cj9v8I0wl.png"],
    ["Orochimaru","https://s4.anilist.co/file/anilistcdn/character/large/n2455-V9tLMS3TIgJW.png"]
  ],
  doraemon: [
    ["Doraemon","https://s4.anilist.co/file/anilistcdn/character/large/b4304-4eXX8C1O4Pda.png"],
    ["Nobita Nobi","https://s4.anilist.co/file/anilistcdn/character/large/4303.jpg"],
    ["Shizuka Minamoto","https://s4.anilist.co/file/anilistcdn/character/large/b8260-Hz17eZuElZ7U.png"],
    ["Suneo Honekawa","https://s4.anilist.co/file/anilistcdn/character/large/b8261-qGxKWau5iZrf.png"],
    ["Takeshi Gouda","https://s4.anilist.co/file/anilistcdn/character/large/b8262-N2Lsf46EjZBf.png"],
    ["Dorami","https://s4.anilist.co/file/anilistcdn/character/large/b61815-iYem2dlcvRU9.png"],
    ["Tamako Nobi","https://s4.anilist.co/file/anilistcdn/character/large/b163725-HLpX1CACQtVL.png"],
    ["Nobisuke Nobi","https://s4.anilist.co/file/anilistcdn/character/large/b163726-PR4mAPmZpfnw.png"],
    ["Sewashi","https://s4.anilist.co/file/anilistcdn/character/large/b163719-YcJdWAUtoPe1.jpg"],
    ["Hidetoshi Dekisugi","https://s4.anilist.co/file/anilistcdn/character/large/b31870-GGFedy239Ddk.png"]
  ],
  dragon: [
    ["Gokuu Son","https://s4.anilist.co/file/anilistcdn/character/large/246-wsRRr6z1kii8.png"],
    ["Vegeta","https://s4.anilist.co/file/anilistcdn/character/large/b913-NIFkKazWM8VO.png"],
    ["Trunks","https://s4.anilist.co/file/anilistcdn/character/large/b2707-YKWmn4q87oF8.png"],
    ["Gohan Son","https://s4.anilist.co/file/anilistcdn/character/large/b2093-kdFZhqcNSsqW.png"],
    ["Piccolo","https://s4.anilist.co/file/anilistcdn/character/large/b914-KuS8AWjqBrqa.jpg"],
    ["Bulma","https://s4.anilist.co/file/anilistcdn/character/large/b678-2YCe13F0tFos.jpg"],
    ["Freeza","https://s4.anilist.co/file/anilistcdn/character/large/b3694-bDfOdSSdFfPv.png"],
    ["Jinzouningen 18-gou","https://s4.anilist.co/file/anilistcdn/character/large/b4318-HfIy9rOIOZXM.png"],
    ["Cell","https://s4.anilist.co/file/anilistcdn/character/large/3908.jpg"],
    ["Kuririn","https://s4.anilist.co/file/anilistcdn/character/large/b2159-qtEuMYyOUkwY.jpg"],
    ["Muten Roushi","https://s4.anilist.co/file/anilistcdn/character/large/b6167-aMPt1bHf5YbV.jpg"],
    ["Bardock","https://s4.anilist.co/file/anilistcdn/character/large/b6122-N8XCxV2YPd1r.png"],
    ["Jinzouningen 17-gou","https://s4.anilist.co/file/anilistcdn/character/large/b2147-AQ0iJ9QEmwPf.png"],
    ["Majin Boo","https://s4.anilist.co/file/anilistcdn/character/large/1012.jpg"],
    ["Videl","https://s4.anilist.co/file/anilistcdn/character/large/b2111-9XqkV0tpjRPB.png"],
    ["Goten Son","https://s4.anilist.co/file/anilistcdn/character/large/2551.jpg"]
  ],
  conan: [
    ["Conan Edogawa","https://s4.anilist.co/file/anilistcdn/character/large/b1742-NiV278NBFOvZ.png"],
    ["Kaito Kuroba","https://s4.anilist.co/file/anilistcdn/character/large/b1747-LYyYIvIZIdnE.jpg"],
    ["Ai Haibara","https://s4.anilist.co/file/anilistcdn/character/large/b1743-yw1FloPUI7jO.png"],
    ["Heiji Hattori","https://s4.anilist.co/file/anilistcdn/character/large/b1745-EleoviDvO7qh.jpg"],
    ["Shuuichi Akai","https://s4.anilist.co/file/anilistcdn/character/large/b12051-DZE2V53eMi5d.png"],
    ["Ran Mouri","https://s4.anilist.co/file/anilistcdn/character/large/b1748-j3PdfbQruuOV.png"],
    ["Tooru Amuro","https://s4.anilist.co/file/anilistcdn/character/large/b62041-VVi8KARP1bVE.png"],
    ["Kogorou Mouri","https://s4.anilist.co/file/anilistcdn/character/large/b1746-5I4sBSeXvCKP.png"],
    ["Vermouth","https://s4.anilist.co/file/anilistcdn/character/large/b6307-enm7W6Cus3FF.jpg"],
    ["Gin","https://s4.anilist.co/file/anilistcdn/character/large/b6305-Oz8cBjsAE3Ae.jpg"],
    ["Masumi Sera","https://s4.anilist.co/file/anilistcdn/character/large/b41833-h5eU0760M5Sj.png"],
    ["Wataru Takagi","https://s4.anilist.co/file/anilistcdn/character/large/b9421-q1USRmSvw7BF.jpg"],
    ["Kazuha Tooyama","https://s4.anilist.co/file/anilistcdn/character/large/b3198-h08Pt1lqU5Po.png"],
    ["Miwako Satou","https://s4.anilist.co/file/anilistcdn/character/large/b13975-0vSVf8z18ghU.png"],
    ["Eri Kisaki","https://s4.anilist.co/file/anilistcdn/character/large/b1744-otjI6lcPBAzf.png"],
    ["Yukiko Kudo","https://s4.anilist.co/file/anilistcdn/character/large/b20372-UvED45jqnAfv.png"]
  ],
  potter: [
    ["Harry Potter","https://ik.imagekit.io/hpapi/harry.jpg"],
    ["Hermione Granger","https://ik.imagekit.io/hpapi/hermione.jpeg"],
    ["Ron Weasley","https://ik.imagekit.io/hpapi/ron.jpg"],
    ["Draco Malfoy","https://ik.imagekit.io/hpapi/draco.jpg"],
    ["Minerva McGonagall","https://ik.imagekit.io/hpapi/mcgonagall.jpg"],
    ["Cedric Diggory","https://ik.imagekit.io/hpapi/cedric.png"],
    ["Cho Chang","https://ik.imagekit.io/hpapi/cho.jpg"],
    ["Severus Snape","https://ik.imagekit.io/hpapi/snape.jpg"],
    ["Rubeus Hagrid","https://ik.imagekit.io/hpapi/hagrid.png"],
    ["Neville Longbottom","https://ik.imagekit.io/hpapi/neville.jpg"],
    ["Luna Lovegood","https://ik.imagekit.io/hpapi/luna.jpg"],
    ["Ginny Weasley","https://ik.imagekit.io/hpapi/ginny.jpg"],
    ["Sirius Black","https://ik.imagekit.io/hpapi/sirius.JPG"],
    ["Remus Lupin","https://ik.imagekit.io/hpapi/lupin.jpg"],
    ["Arthur Weasley","https://ik.imagekit.io/hpapi/arthur.jpg"],
    ["Bellatrix Lestrange","https://ik.imagekit.io/hpapi/bellatrix.jpg"],
    ["Lord Voldemort","https://ik.imagekit.io/hpapi/voldemort.jpg"],
    ["Horace Slughorn","https://ik.imagekit.io/hpapi/slughorn.JPG"],
    ["Kingsley Shacklebolt","https://ik.imagekit.io/hpapi/kingsley.jpg"],
    ["Dolores Umbridge","https://ik.imagekit.io/hpapi/umbridge.jpg"]
  ]
};

function artwork(content) {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" stroke="#181932" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">' + content + '</svg>';
  return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
}

// Operator illustrations in divide, multiply, subtract, add order.
const skills = {
  naruto: [
    ['Shadow Clone Jutsu','8640d9','M6 57V38Q6 16 24 16T42 38V57ZM38 57V38Q38 16 56 16T74 38V57Z'],
    ['Chidori','088eef','M44 4L11 46H33L20 77L70 30H46L63 4Z'],
    ['Rasengan','009eea','M41 6A34 34 0 1 1 6 40Q12 10 43 14Q77 23 57 53Q33 74 21 45Q18 19 43 26Q57 33 44 45L33 38Q39 54 49 41Q52 29 38 32Q28 39 40 51Q65 49 54 25Q23 3 12 40Q15 70 48 67Q75 57 64 25Z'],
    ['Fireball Jutsu','ff4217','M34 3Q44 24 21 38L17 23Q-6 69 37 75Q78 73 66 29L55 43Q56 17 34 3Z']
  ],
  doraemon: [
    ['Anywhere Door','ff3389','M15 5H65V75H15ZM22 12V75H57V12ZM46 41a4 4 0 1 0 8 0a4 4 0 1 0-8 0'],
    ['Take-copter','ffae00','M40 23Q-7 0 4 30Q17 35 40 23Q81 47 76 16Q63 10 40 23ZM36 20H44V60H36ZM18 69Q40 44 62 69Z'],
    ['Small Light','26ac52','M7 64L34 37L43 14L67 38L45 47L18 75ZM48 11L74 5L70 32Z'],
    ['Time Machine','038dd9','M7 49H73L63 64H14ZM17 47V16H24V47ZM37 24a17 17 0 1 0 34 0a17 17 0 1 0-34 0M54 11V25L65 29']
  ],
  dragon: [
    ['Destructo Disc','ff9700','M4 57Q-3 32 65 15Q98 25 31 60Q10 67 4 57ZM15 52Q42 47 65 23Q26 34 15 52Z'],
    ['Final Flash','ffb000','M39 2L47 24L73 7L56 34L79 40L55 47L69 73L44 57L36 79L29 53L3 68L23 43L1 30L30 31Z'],
    ['Spirit Bomb','00a3db','M8 40a32 32 0 1 0 64 0a32 32 0 1 0-64 0M18 37Q21 13 48 18Q27 24 18 37Z'],
    ['Kamehameha','1061ff','M4 69L38 20A23 23 0 1 1 62 46L9 77L36 43Z']
  ],
  conan: [
    ['Detective Badge','d28a02','M40 4L71 16V41Q66 65 40 77Q14 65 9 41V16ZM40 17L45 31L61 32L49 42L53 58L40 49L27 58L31 42L19 32L35 31Z'],
    ['Voice-changing Bow Tie','ec1532','M6 12L74 63V12L6 63ZM32 30H48V48H32Z'],
    ['Stun-Gun Wristwatch','397dc2','M27 3H53V77H27ZM14 40a26 26 0 1 0 52 0a26 26 0 1 0-52 0M40 20V40L55 49'],
    ['Power-Enhancing Kick Shoes','ec4312','M5 30L29 17L49 42L72 50L74 64H6ZM5 56H74M31 38L41 31M40 44L48 37']
  ],
  potter: [
    ['Expecto Patronum','019eca','M29 70L25 36L9 26L4 6L17 21L21 5L24 25L40 36L56 25L59 5L63 21L76 6L71 26L55 36L51 70L40 77Z'],
    ['Expelliarmus','e42a25','M5 69L36 38L43 45L12 76ZM45 35L24 17L47 22L57 2L59 25L78 32L57 38L55 59Z'],
    ['Wingardium Leviosa','8d47d7','M5 76L22 52Q9 11 75 4L68 29L45 35L63 36Q52 57 28 57ZM26 51L57 20'],
    ['Lumos','ffb000','M39 1L47 30L77 39L48 48L39 79L30 48L2 39L30 30ZM62 3V19M54 11H70M12 56V74M3 65H21']
  ]
};

function decorateKeys(id) {
  const pool = id === 'pokedex' ? Array.from({length:151}, (_,i) => i+1) : [...casts[id]];
  for (const key of document.querySelectorAll('.digit')) {
    const [item] = pool.splice(Math.floor(Math.random()*pool.length), 1);
    if (id === 'pokedex') {
      key.title = 'Pokédex #' + String(item).padStart(3, '0');
      key.style.setProperty('--sprite', 'url(https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/' + item + '.png)');
    } else {
      const [name, url] = item;
      key.title = name;
      key.style.setProperty('--sprite', 'url("' + url + '")');
    }
  }
  for (const key of document.querySelectorAll('.move')) {
    if (id === 'pokedex') {
      key.title = moves[key.textContent][1];
      key.style.removeProperty('--skill');
    } else {
      const [name,color,path] = skills[id]['÷×−+'.indexOf(key.textContent)];
      key.title = name;
      key.style.setProperty('--skill', artwork('<path fill="#'+color+'" fill-rule="evenodd" d="'+path+'"/>'));
    }
    key.setAttribute('aria-description', key.title);
  }
}

const picker = document.querySelector('dialog');
const lens = document.querySelector('#lens');
const themeList = document.querySelector('#themes');
const themes = [
  ['pokedex', 'Pokédex', '<path fill="#ef354b" d="M5 32a27 27 0 0 1 54 0Z"/><circle cx="32" cy="32" r="27"/><path d="M5 32h54"/><circle fill="white" cx="32" cy="32" r="9"/>'],
  ['naruto', 'Naruto', '<path d="M53 7Q48 17 35 16C8 11 2 44 24 48C45 52 49 24 31 25C18 26 23 40 30 35M14 39L6 54L27 48M44 15L55 29"/>'],
  ['doraemon', 'Doraemon', '<circle fill="#ffce28" cx="32" cy="33" r="25"/><rect x="4" y="21" width="56" height="8" rx="4" fill="#ffed84"/><circle cx="32" cy="40" r="5" fill="#163a57"/><path d="M32 46v11"/>'],
  ['dragon', 'Dragon Ball', '<circle fill="#ffae16" stroke="#cf5200" cx="32" cy="32" r="28"/><path fill="#e22512" stroke="none" d="M32 9l6 16h17L41 35l5 17-14-10-14 10 5-17L9 25h17Z"/>'],
  ['conan', 'Detective Conan', '<circle cx="17" cy="22" r="13"/><circle cx="47" cy="22" r="13"/><path d="M30 22h4"/><path fill="#ed3348" stroke="#aa162d" d="M10 40L32 47L54 40V59L32 52L10 59Z"/>'],
  ['potter', 'Harry Potter', '<path fill="#ffcc57" stroke="#aa7117" stroke-width="2" d="M35 2L21 18H32L26 30L45 13H34L42 2Z"/><circle cx="17" cy="44" r="13"/><circle cx="47" cy="44" r="13"/><path d="M30 43h4"/>']
];

for (const [id, label, art] of themes) {
  const choice = document.createElement('button');
  choice.dataset.theme = id;
  choice.textContent = label;
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="#17233b" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">' + art + '</svg>';
  choice.style.setProperty('--icon', 'url("' + encodeURI('data:image/svg+xml,' + svg).replaceAll('#', '%23') + '")');
  choice.addEventListener('click', () => {
    applyTheme(choice);
    picker.close();
    try { localStorage.setItem('calculator-theme', id); } catch {}
  });
  themeList.append(choice);
}

function applyTheme(choice) {
  const id = choice.dataset.theme;
  document.body.dataset.theme = id;
  document.body.style.setProperty('--icon', choice.style.getPropertyValue('--icon'));
  document.querySelector('#brand').textContent = id === 'conan' ? 'Conan' : choice.textContent;
  for (const option of themeList.children) {
    option.setAttribute('aria-pressed', String(option === choice));
  }
  decorateKeys(id);
}

lens.addEventListener('click', () => {
  picker.showModal();
  themeList.querySelector('[aria-pressed="true"]').focus();
});
picker.addEventListener('click', event => {
  if (event.target !== picker) return;
  const box = picker.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) picker.close();
});
let saved;
try { saved = localStorage.getItem('calculator-theme'); } catch {}
applyTheme([...themeList.children].find(button => button.dataset.theme === saved) || themeList.firstElementChild);
