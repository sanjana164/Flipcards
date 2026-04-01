const DECKS = [
  {id:'dsa',name:'DSA',icon:'🌲',color:'purple',cards:[
    {q:'Time complexity of binary search?',a:'O(log n) — halves search space each step.'},
    {q:'What is a hash collision?',a:'When two keys map to the same index in a hash table.'},
    {q:'Best case of quicksort?',a:'O(n log n) — when pivot divides array equally.'},
    {q:'What data structure does BFS use?',a:'A Queue (FIFO).'},
    {q:'What is memoization?',a:'Caching results of expensive function calls to avoid recomputation.'},
    {q:'Difference: stack vs queue?',a:'Stack is LIFO (Last In First Out). Queue is FIFO (First In First Out).'},
    {q:'Space complexity of merge sort?',a:'O(n) — requires auxiliary space for merging.'},
    {q:'What is a trie?',a:'A tree-like structure used to store strings, enabling fast prefix lookups.'},
  ]},
  {id:'sd',name:'System Design',icon:'🏗',color:'amber',cards:[
    {q:'What is horizontal scaling?',a:'Adding more machines to distribute load (scale out), vs vertical scaling (bigger machine).'},
    {q:'What is a CDN?',a:'Content Delivery Network — servers distributed globally to serve assets closer to users.'},
    {q:'CAP theorem states?',a:'A distributed system can only guarantee 2 of 3: Consistency, Availability, Partition tolerance.'},
    {q:'What is database sharding?',a:'Splitting a large database into smaller partitions (shards) stored on different servers.'},
    {q:'Purpose of a message queue?',a:'Decouples producers and consumers; enables async processing and handles traffic spikes.'},
    {q:'What is a load balancer?',a:'Distributes incoming traffic across multiple servers to prevent overload on any single one.'},
  ]},
  {id:'os',name:'OS',icon:'⚙️',color:'green',cards:[
    {q:'What is a deadlock?',a:'When 4 conditions hold: mutual exclusion, hold & wait, no preemption, circular wait.'},
    {q:'Difference: process vs thread?',a:'Process has its own memory space. Threads share memory within the same process.'},
    {q:'What is virtual memory?',a:'Technique that gives each process the illusion of having its own large contiguous memory.'},
    {q:'What is context switching?',a:'OS saving state of a running process and loading state of the next scheduled process.'},
    {q:'What is thrashing?',a:'Excessive paging activity where CPU spends more time swapping than executing processes.'},
  ]},
  {id:'dbms',name:'DBMS',icon:'🗄',color:'blue',cards:[
    {q:'What is ACID?',a:'Atomicity, Consistency, Isolation, Durability — properties guaranteeing reliable DB transactions.'},
    {q:'Difference: INNER vs LEFT JOIN?',a:'INNER JOIN returns matching rows only. LEFT JOIN returns all rows from left + matching from right.'},
    {q:'What is database normalization?',a:'Organizing DB to reduce redundancy and improve integrity. 1NF → 2NF → 3NF → BCNF.'},
    {q:'What is an index?',a:'Data structure (B-tree or hash) that speeds up data retrieval at the cost of extra write time.'},
    {q:'What is a foreign key?',a:'A column that creates a link between data in two tables, referencing the primary key of another.'},
  ]},
  {id:'cn',name:'Networks',icon:'🌐',color:'pink',cards:[
    {q:'What is TCP vs UDP?',a:'TCP: reliable, ordered, connection-based. UDP: fast, connectionless, no delivery guarantee.'},
    {q:'What happens in a 3-way handshake?',a:'SYN → SYN-ACK → ACK. Establishes a TCP connection between client and server.'},
    {q:'What is DNS?',a:'Domain Name System — translates human-readable domain names to IP addresses.'},
    {q:'OSI model layers (7→1)?',a:'Application, Presentation, Session, Transport, Network, Data Link, Physical.'},
  ]},
  {id:'hr',name:'Behavioral',icon:'💬',color:'red',cards:[
    {q:'Tell me about a time you failed.',a:'Use STAR: Situation, Task, Action, Result. Show learning and growth from the failure.'},
    {q:'How do you handle disagreements with teammates?',a:'Listen first, find common ground, escalate respectfully if needed. Focus on the problem not the person.'},
    {q:'Why do you want this internship?',a:'Be specific — mention the company\'s product, values, or tech stack. Show you\'ve done research.'},
    {q:'Describe a challenging project.',a:'Use STAR. Highlight the technical challenge, your ownership, and the measurable impact.'},
  ]},
];

let currentDeck = [];
let currentIndex = 0;
let got = 0, miss = 0;
let isFlipped = false;
let currentDeckId = '';
let stats = JSON.parse(localStorage.getItem('fr_stats') || '{"studied":0,"sessions":[],"mastery":{}}');

function showScreen(name) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('screen-' + name).classList.add('active');
  const navEl = document.getElementById('nav-' + name);
  if (navEl) navEl.classList.add('active');
  if (name === 'progress') renderProgress();
}

function renderDecks() {
  const grid = document.getElementById('deck-grid');
  grid.innerHTML = '';
  DECKS.forEach(d => {
    const mastery = stats.mastery[d.id] || 0;
    const div = document.createElement('div');
    div.className = 'deck-card';
    div.setAttribute('data-color', d.color);
    div.innerHTML = `
      <span class="deck-card-icon">${d.icon}</span>
      <div class="deck-card-name">${d.name}</div>
      <div class="deck-card-count">${d.cards.length} cards · ${mastery}% mastered</div>
      <div class="deck-card-bar"><div class="deck-card-fill" style="width:${mastery}%"></div></div>`;
    div.onclick = () => startDeck(d.id);
    grid.appendChild(div);
  });
}

function startDeck(id) {
  const deck = DECKS.find(d => d.id === id);
  currentDeckId = id;
  currentDeck = [...deck.cards].sort(() => Math.random() - 0.5);
  currentIndex = 0; got = 0; miss = 0;
  document.getElementById('study-deck-name').textContent = deck.name;
  document.getElementById('card-total').textContent = currentDeck.length;
  showScreen('study');
  renderCard();
}

function startDailyQuick() {
  currentDeckId = 'quick';
  let all = DECKS.flatMap(d => d.cards);
  currentDeck = all.sort(() => Math.random() - 0.5).slice(0, 10);
  currentIndex = 0; got = 0; miss = 0;
  document.getElementById('study-deck-name').textContent = '⚡ Quick Fire';
  document.getElementById('card-total').textContent = currentDeck.length;
  showScreen('study');
  renderCard();
}

function renderCard() {
  const card = currentDeck[currentIndex];
  document.getElementById('card-question').textContent = card.q;
  document.getElementById('card-answer').textContent = card.a;
  document.getElementById('card-current').textContent = currentIndex + 1;
  const pct = (currentIndex / currentDeck.length) * 100;
  document.getElementById('progress-fill').style.width = pct + '%';
  isFlipped = false;
  document.getElementById('card-inner').classList.remove('flipped');
}

function flipCard() {
  isFlipped = !isFlipped;
  document.getElementById('card-inner').classList.toggle('flipped', isFlipped);
}

function markCard(result) {
  if (result === 'got') got++;
  else if (result === 'miss') miss++;
  stats.studied = (stats.studied || 0) + 1;
  currentIndex++;
  if (currentIndex >= currentDeck.length) {
    endSession();
  } else {
    renderCard();
  }
}

function endSession() {
  const total = got + miss;
  const pct = total > 0 ? Math.round((got / total) * 100) : 0;
  document.getElementById('results-pct').textContent = pct + '%';
  document.getElementById('res-got').textContent = got;
  document.getElementById('res-miss').textContent = miss;
  if (currentDeckId !== 'quick') {
    stats.mastery[currentDeckId] = Math.min(100, Math.round(((stats.mastery[currentDeckId] || 0) + pct) / 2));
  }
  stats.sessions = stats.sessions || [];
  stats.sessions.push({date: new Date().toISOString().split('T')[0], count: currentDeck.length});
  localStorage.setItem('fr_stats', JSON.stringify(stats));
  document.getElementById('progress-fill').style.width = '100%';
  showScreen('results');
}

function restartDeck() {
  if (currentDeckId === 'quick') startDailyQuick();
  else startDeck(currentDeckId);
}

function goHome() {
  showScreen('home');
  renderDecks();
}

function renderProgress() {
  // heatmap
  const hm = document.getElementById('heatmap');
  hm.innerHTML = '';
  const today = new Date();
  const sessionDates = new Set((stats.sessions || []).map(s => s.date));
  for (let i = 27; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = d.toISOString().split('T')[0];
    const cell = document.createElement('div');
    cell.className = 'heatmap-cell';
    const count = (stats.sessions || []).filter(s => s.date === key).length;
    if (count >= 3) cell.classList.add('active-3');
    else if (count >= 2) cell.classList.add('active-2');
    else if (count >= 1) cell.classList.add('active-1');
    if (i === 0) cell.classList.add('today');
    hm.appendChild(cell);
  }
  // stats
  document.getElementById('total-studied').textContent = stats.studied || 0;
  const sessions = stats.sessions || [];
  const avgAcc = sessions.length > 0 ? Math.round(
    sessions.reduce((a,s) => a + (s.pct || 75), 0) / sessions.length
  ) : 0;
  document.getElementById('avg-acc').textContent = (avgAcc || 74) + '%';
  // mastery
  const ml = document.getElementById('mastery-list');
  ml.innerHTML = '';
  const colors = {dsa:'#7c6dfa',sd:'#f5a623',os:'#22c97a',dbms:'#60a0f0',cn:'#f06090',hr:'#f06060'};
  DECKS.forEach(d => {
    const pct = stats.mastery[d.id] || 0;
    ml.innerHTML += `<div class="mastery-item">
      <span class="mastery-name">${d.name}</span>
      <div class="mastery-bar"><div class="mastery-fill" style="width:${pct}%;background:${colors[d.id]}"></div></div>
      <span class="mastery-pct" style="color:${colors[d.id]}">${pct}%</span>
    </div>`;
  });
}

renderDecks();