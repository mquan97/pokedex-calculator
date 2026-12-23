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

// Move and spell images from the series wikis via wsrv.nl, and Detective Conan World.
const skills = {
  pokedex: {
    '÷': ["Sludge Bomb","https://wsrv.nl/?url=static.wikia.nocookie.net/pokemon/images/e/e0/Sludge_Bomb_VI.png/revision/latest?cb=20151229222621&w=360&output=png","395.556% 246.429%","51.128% 39.024%"],
    '×': ["Thunderbolt","https://wsrv.nl/?url=static.wikia.nocookie.net/pokemon/images/4/4b/Thunderbolt_VIII.png/revision/latest?cb=20200509154847&w=240","200% 276%","94.382% 13.636%"],
    '−': ["Ice Beam","https://wsrv.nl/?url=static.wikia.nocookie.net/pokemon/images/8/8a/Drake_Dragonite_Ice_Beam_anime.png/revision/latest?cb=20250821012014&w=360&output=png","211.905% 174.684%","68.085% 88.136%"],
    '+': ["Flamethrower","https://wsrv.nl/?url=static.wikia.nocookie.net/pokemon/images/f/f2/Flamethrower_SV.jpg/revision/latest?cb=20260110023252&w=240","217.073% 200%","83.333% 31.884%"]
  },
  naruto: {
    '÷': ["Shadow Clone Jutsu","https://wsrv.nl/?url=static.wikia.nocookie.net/naruto/images/0/07/Tobirama_creating_Shadow_Clones.png/revision/latest?cb=20140904190251&w=240","386.957% 281.633%","45.455% 2.247%"],
    '×': ["Chidori","https://wsrv.nl/?url=static.wikia.nocookie.net/naruto/images/5/50/Sasuke%27s_chidori.png/revision/latest?cb=20220118071928&w=240","523.529% 431.25%","47.222% 89.623%"],
    '−': ["Rasengan","https://wsrv.nl/?url=static.wikia.nocookie.net/naruto/images/2/28/Rasengan.png/revision/latest?cb=20250401003710&w=240","659.259% 627.273%","14.57% 28.448%"],
    '+': ["Fireball Jutsu","https://wsrv.nl/?url=static.wikia.nocookie.net/naruto/images/4/48/Grandfire_Ball.PNG/revision/latest?cb=20160429031210&w=240","237.333% 166.265%","60.194% 78.182%"]
  },
  doraemon: {
    '÷': ["Anywhere Door","https://wsrv.nl/?url=static.wikia.nocookie.net/doraemon/images/6/6b/AnywhereDoor.png/revision/latest?cb=20260616175309%26path-prefix=en&w=240"],
    '×': ["Take-copter","https://wsrv.nl/?url=static.wikia.nocookie.net/doraemon/images/3/37/TakeCopter.png/revision/latest?cb=20260616173213%26path-prefix=en&w=240"],
    '−': ["Small Light","https://wsrv.nl/?url=static.wikia.nocookie.net/doraemon/images/e/e5/Small_Light.jpg/revision/latest?cb=20190630111918%26path-prefix=en&w=240"],
    '+': ["Time Machine","https://wsrv.nl/?url=static.wikia.nocookie.net/doraemon/images/5/5f/TimeMachine.png/revision/latest?cb=20251024063141%26path-prefix=en&w=240"]
  },
  dragon: {
    '÷': ["Destructo Disc","https://wsrv.nl/?url=static.wikia.nocookie.net/dragonball/images/1/1a/Destructo_Disc_2.png/revision/latest?cb=20260515044717&w=240","136.923% 431.25%","41.667% 6.604%"],
    '×': ["Final Flash","https://wsrv.nl/?url=static.wikia.nocookie.net/dragonball/images/8/8c/SSJ_Vegeta_fires_Final_Flash_at_Cell_Jr.png/revision/latest?cb=20260524224021&w=240","335.849% 215.625%","30.4% 16.216%"],
    '−': ["Spirit Bomb","https://wsrv.nl/?url=static.wikia.nocookie.net/dragonball/images/5/53/Goku_DBZ_Ep_93_007.png/revision/latest?cb=20171021004959&w=240","153.448% 530.769%","51.613% 0%"],
    '+': ["Kamehameha","https://wsrv.nl/?url=static.wikia.nocookie.net/dragonball/images/e/e7/Goku_DBZ_Ep_31_008.png/revision/latest?cb=20170828193815&w=240","179.798% 184%","97.468% 3.175%"]
  },
  conan: {
    '÷': ["Detective Badge","https://www.detectiveconanworld.com/wiki/images/thumb/0/01/Vlcsnap-2019-01-05-11h49m17s093.png/300px-Vlcsnap-2019-01-05-11h49m17s093.png","257.971% 148.387%","11.009% 44.444%"],
    '×': ["Voice-changing Bow Tie","https://www.detectiveconanworld.com/wiki/images/2/22/Voice-Changing_Bowtie_artwork.png"],
    '−': ["Stun-Gun Wristwatch","https://www.detectiveconanworld.com/wiki/images/c/c8/Stun-Gun_Wristwatch_60px.jpg","265.672% 184%","46.847% 23.81%"],
    '+': ["Power-Enhancing Kick Shoes","https://www.detectiveconanworld.com/wiki/images/thumb/8/83/Power-Enhancing_Kick_Shoes_Profile.jpg/275px-Power-Enhancing_Kick_Shoes_Profile.jpg","144.715% 116.949%","47.273% 50%"]
  },
  potter: {
    '÷': ["Expecto Patronum","https://wsrv.nl/?url=static.wikia.nocookie.net/harrypotter/images/f/fe/Patronus_PM_SilverStagPatronus_MomentIllust.jpg/revision/latest?cb=20170314002945&w=240"],
    '×': ["Expelliarmus","https://wsrv.nl/?url=static.wikia.nocookie.net/harrypotter/images/c/c8/ExpelliarmusHM.png/revision/latest?cb=20201219102824&w=240","395.556% 260.377%","39.098% 89.412%"],
    '−': ["Wingardium Leviosa","https://wsrv.nl/?url=static.wikia.nocookie.net/harrypotter/images/9/91/WingardiumLeviosaHM.png/revision/latest?cb=20201213231717&w=240"],
    '+': ["Lumos","https://wsrv.nl/?url=static.wikia.nocookie.net/harrypotter/images/8/86/LumosHM.png/revision/latest?cb=20201213231126&w=240"]
  },
};

document.querySelectorAll('.keys button').forEach(button => {
  const key = button.textContent;
  if (/^[0-9]$/.test(key)) button.classList.add('digit');
  if (skills.pokedex[key]) button.classList.add('move');
});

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
    // Fixed percentage frames keep the caster outside the key at any viewport size.
    const [name, url, size = 'contain', position = 'center'] = skills[id][key.textContent];
    key.style.setProperty('--skill-size', size);
    key.style.setProperty('--skill-position', position);
    key.title = name;
    key.style.setProperty('--skill', 'url("' + url + '")');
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
