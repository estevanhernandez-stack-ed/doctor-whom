// ═══════════════════════════════════════════
// DATA
// ═══════════════════════════════════════════

const ACTS = [
  {
    id: 'act1',
    label: 'ACT I',
    sublabel: 'The Disruption',
    color: '#0d52bf',
    start: 0,
    end: 15,
    scenes: [
      {
        id: 'cold',
        title: 'Cold Open',
        location: 'The Time Vortex',
        start: 0,
        end: 1.5,
        type: 'action',
        vfx: true,
        isNew: false,
        body: 'The TARDIS spins in a void of stolen sound. Musical fragments flicker and die. We feel the wrongness before we understand it. Text establishes the Dalek threat.',
        beat: 'Hook & threat establishment'
      },
      {
        id: 's1',
        title: 'The Bus Audition',
        location: 'Liverpool, 1958',
        start: 1.5,
        end: 8.5,
        type: 'action',
        vfx: true,
        isNew: false,
        body: 'Three teenage boys on a ghost-ship bus. George raises his pick for the G-sharp. The TARDIS materializes in the aisle. The Doctor screams: DO NOT STRIKE THAT CHORD. Liverpool police — eyes glowing Dalek blue — converge.',
        beat: 'Inciting incident'
      },
      {
        id: 's2',
        title: 'The TARDIS Interior',
        location: 'The TARDIS',
        start: 8.5,
        end: 15,
        type: 'dialogue',
        vfx: false,
        isNew: false,
        body: 'The boys see the TARDIS interior. Paul\'s jaw drops. George asks about bathrooms. John decides it looks like "a very expensive lemon." The Doctor explains everything at speed. Hamburg. Creative Resonance. The Daleks want the source of the songs.',
        beat: 'World-building & character establishment'
      }
    ]
  },
  {
    id: 'act2',
    label: 'ACT II',
    sublabel: 'The Investigation',
    color: '#5c189e',
    start: 15,
    end: 33,
    scenes: [
      {
        id: 's3',
        title: 'The Dockland Chase',
        location: 'Hamburg Docks, 1960',
        start: 15,
        end: 25,
        type: 'action',
        vfx: true,
        isNew: false,
        body: 'The group splits. Paul notices Rose is "brighter than she should be." A Dalek-controlled German motorcycle officer fires an Order Beam. Rose and Paul steal a Vespa — high-speed chase through foggy docks, dodging fish crates and drunken sailors.',
        beat: 'Physical escalation & B-story launch (Rose/Paul)'
      },
      {
        id: 's4',
        title: 'The Reeperbahn Backstage',
        location: 'Hamburg, 1960',
        start: 25,
        end: 33,
        type: 'dialogue',
        vfx: false,
        isNew: false,
        body: 'The Doctor rewires a Dalek power cell in a damp alcove. John leans against the wall, lit by neon, watching. The "passion play" conversation. The Doctor reveals he was in Judea. John\'s smirk disappears. "I suppose it\'s easier to write a song about a cross than it is to stand under one."',
        beat: 'PRESTIGE SCENE — Midpoint reversal & thematic statement'
      }
    ]
  },
  {
    id: 'act3',
    label: 'ACT III',
    sublabel: 'The Confrontation',
    color: '#8b1a1a',
    start: 33,
    end: 57,
    scenes: [
      {
        id: 's4b',
        title: 'The Infiltration ★',
        location: 'Hamburg Docks Warehouse',
        start: 33,
        end: 38,
        type: 'action',
        vfx: false,
        isNew: true,
        body: 'NEW SCENE. The Doctor and John breach the Dalek processing warehouse. John creates a distraction (more chaotic than planned). Inside: forty-foot canisters of stolen rhythm, floor to ceiling, every Hamburg band labeled. The full scale of the horror becomes visible.',
        beat: 'Infiltration & scale reveal'
      },
      {
        id: 's5',
        title: 'The Discord Depot',
        location: 'The Warehouse',
        start: 38,
        end: 43,
        type: 'mixed',
        vfx: true,
        isNew: false,
        body: 'Rose and Paul arrive. Paul reads the labels. The Dalek Maestro activates on a gantry above. Paul tries his charm — it fails. The Doctor and John work the control panel. John cranks the harmonics "to eleven." The jars shatter in a storm of golden notation. The Dalek Maestro screams and retreats, accelerating the secondary siphon.',
        beat: 'The heist & first victory'
      },
      {
        id: 's6',
        title: 'The Kaiserkeller',
        location: 'The Kaiserkeller Club',
        start: 43,
        end: 50,
        type: 'mixed',
        vfx: true,
        isNew: false,
        body: 'The club is frozen. Pete Best caught in a column of blue light, each snare hit sucked into silence. His rhythm is too steady — the machine was designed for it. Paul\'s reaction to Pete walks the knife-edge between comedy and grief. The Doctor scans: he needs chaos, not a metronome.',
        beat: 'Dark night & near-defeat'
      },
      {
        id: 's7',
        title: 'The Starr Is Born',
        location: 'The Kaiserkeller Club',
        start: 50,
        end: 57,
        type: 'climax',
        vfx: true,
        isNew: false,
        body: 'Richie Starkey at a corner table, tapping rings on a beer glass through the Dalek field. The Doctor\'s appeal. Richie\'s answer. First snare crack shatters the light around Pete. John, Paul, George plug in. Raw, electric, beautiful. Golden shockwaves through the room. Frozen patrons break into fluid joy. The Dalek Maestro explodes in glitter and vinyl records. "You\'re not just a drummer. You\'re a Starr. With two \'R\'s!"',
        beat: 'CLIMAX — Full musical set-piece'
      }
    ]
  },
  {
    id: 'act4',
    label: 'ACT IV',
    sublabel: 'The Legacy',
    color: '#8b5e00',
    start: 57,
    end: 60,
    scenes: [
      {
        id: 's8',
        title: 'Across the Universe',
        location: 'The TARDIS',
        start: 57,
        end: 59,
        type: 'emotional',
        vfx: true,
        isNew: false,
        body: 'The Doctor shows John the scanner. The 60s. The 70s. A Voyager golden record spinning through the dark. "They\'re still singing it?" "They never stopped. You didn\'t just write songs, John. You wrote the heartbeat of a better world."',
        beat: 'Earned emotional catharsis'
      },
      {
        id: 's9',
        title: 'Liverpool Docks · Coda',
        location: 'Liverpool, 1962',
        start: 59,
        end: 60,
        type: 'emotional',
        vfx: false,
        isNew: false,
        body: 'The boys load the Beatles van. Rose walks to the Doctor. He explains the Sync-Stutter residue — permanent discord in the blood. "Can\'t you fix it?" "Some things are fixed points, Rose. They have to break up so they can become legends." The TARDIS vanishes. The four young men never look up. They\'re already singing.',
        beat: 'Final gut-punch — The fixed point'
      }
    ]
  }
];

const CHARACTERS = [
  {
    icon: '🕴️',
    name: 'The Doctor',
    actor: 'David Tennant',
    role: 'The Tenth Incarnation',
    bio: 'Romantic idealist at his peak. Fast, warm, recklessly brilliant. Beneath the charm: nine centuries of witnessing what humans turn into art and what art turns into civilization. He knows the ending. He always knows the ending.',
    quote: '"Allons-y!"'
  },
  {
    icon: '💛',
    name: 'Rose Tyler',
    actor: 'Billie Piper',
    role: 'Companion — Series 2',
    bio: 'Seasoned traveler. Council-estate girl who has seen the end of the world and come back laughing. In this story: the audience surrogate who knows the Beatles\' future and can barely hold the grin.',
    quote: '"Can\'t you fix it?"'
  },
  {
    icon: '🎸',
    name: 'John Lennon',
    actor: 'Guest — Age 17/20',
    role: 'The Moral Interlocutor',
    bio: 'The sharpest mind in any room he\'s ever been in — and he knows it. bravado covering uncertainty. His scene in the Reeperbahn is the episode\'s beating heart: one man\'s cynicism meeting someone older who confirms his worst and best suspicions simultaneously.',
    quote: '"I suppose it\'s easier to write a song about a cross than it is to stand under one."'
  },
  {
    icon: '🎵',
    name: 'Paul McCartney',
    actor: 'Guest — Age 15/18',
    role: 'The Optimist & Comedy Engine',
    bio: 'Already hearing the radio in his head. His response to the extraordinary is to engage it immediately and enthusiastically. The warmest character in the episode. His reaction to Pete Best must carry comedy and grief simultaneously — and it does.',
    quote: '"I think I\'m going to like the future!"'
  },
  {
    icon: '🎼',
    name: 'George Harrison',
    actor: 'Guest — Age 14/17',
    role: 'The Watcher',
    bio: 'The youngest. Economical. Absorbing everything, emitting very little. His hands are cold in Scene 1. His guitar does the talking in the Climax. Watch the arc of his hands — frozen, then warm, then electric.',
    quote: '"Does this thing have a bathroom? I think I\'m going to be sick."'
  },
  {
    icon: '🥁',
    name: 'Richie Starkey',
    actor: 'Guest — Age ~19',
    role: 'The Answer',
    bio: 'Pre-Ringo. Already more than he knows. Tapping rings on a beer glass in a Dalek suppression field, unable to stop. His normalcy in the face of the impossible is the most heroic thing in the episode. "I\'m a bit thirsty, mate."',
    quote: '"I suppose I can keep time \'til closing."'
  },
  {
    icon: '🩵',
    name: 'Pete Best',
    actor: 'Guest — Age ~19',
    role: 'The Steady Beat',
    bio: 'Not lesser — just metronome in a story about soul. Frozen in a column of blue light, his rhythm siphoned in silence. He held the gig for two years. He is not replaced. He is freed. This distinction matters.',
    quote: '(No words. The image carries it.)'
  },
  {
    icon: '🔵',
    name: 'The Dalek Maestro',
    actor: 'Voice Cast',
    role: 'Cultural Annihilator',
    bio: 'A Special Weapons Dalek with a secondary directive: eliminate Creative Deviation. The fedora and long coat are camouflage, applied with military precision and worn wrong. Its goal: replace the swing of the world with a march.',
    quote: '"ORDER IS DESTROYED! THE YOUTH... THEY ARE... REBELLING!"'
  }
];

const QUOTES = [
  { text: "The universe is much too loud and beautiful for silence.", author: "The Tenth Doctor" },
  { text: "Some things are fixed points, Rose. They have to break up so they can become legends.", author: "The Tenth Doctor" },
  { text: "I suppose it's easier to write a song about a cross than it is to stand under one.", author: "John Lennon" },
  { text: "You didn't just write songs. You wrote the heartbeat of a better world.", author: "The Tenth Doctor" },
  { text: "I'm a bit thirsty, mate. But I suppose I can keep time 'til closing.", author: "Richie Starkey" },
  { text: "Music's supposed to be the fire. If you can't light a match in a bus, you'll never light one on stage.", author: "John Lennon" },
  { text: "It's a bit like a very expensive lemon. Or a submarine in a dream.", author: "John Lennon, on the TARDIS" },
  { text: "I think I'm going to like the future!", author: "Paul McCartney" }
];

// ═══════════════════════════════════════════
// STARFIELD
// ═══════════════════════════════════════════

function initStarfield() {
  const sf = document.getElementById('starfield');
  const count = 180;
  for (let i = 0; i < count; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const size = Math.random() * 2.5 + 0.5;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const dur = (Math.random() * 3 + 2).toFixed(1);
    const delay = (Math.random() * 5).toFixed(1);
    const minOp = (Math.random() * 0.3 + 0.05).toFixed(2);
    s.style.cssText = `
      width:${size}px; height:${size}px;
      left:${x}%; top:${y}%;
      --dur:${dur}s; --min-op:${minOp};
      animation-delay:${delay}s;
      opacity:${minOp};
    `;
    sf.appendChild(s);
  }
}

// ═══════════════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════════════

function initNav() {
  document.querySelectorAll('nav button').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.section;
      document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(target).classList.add('active');
    });
  });
}

// ═══════════════════════════════════════════
// BEAT TRACKER
// ═══════════════════════════════════════════

let selectedScene = null;

function initBeatTracker() {
  const timeline = document.getElementById('timeline');
  const detail   = document.getElementById('scene-detail');
  const totalMins = 60;

  ACTS.forEach(act => {
    const actWidth = ((act.end - act.start) / totalMins * 100).toFixed(3);
    const block = document.createElement('div');
    block.className = 'act-block';
    block.style.cssText = `width:${actWidth}%; background:${act.color}22; border-left:2px solid ${act.color}; position:relative;`;

    const lbl = document.createElement('span');
    lbl.className = 'act-label';
    lbl.textContent = act.label;
    const mins = document.createElement('span');
    mins.className = 'act-mins';
    mins.textContent = `${act.start}–${act.end}m`;

    block.appendChild(lbl);
    block.appendChild(mins);

    // Scene slivers
    act.scenes.forEach((scene, i) => {
      const sliver = document.createElement('div');
      sliver.className = 'scene-sliver' + (scene.isNew ? ' new-scene' : '');
      const leftPct = ((scene.start - act.start) / (act.end - act.start) * 100).toFixed(2);
      const widthPct = ((scene.end - scene.start) / (act.end - act.start) * 100).toFixed(2);
      sliver.style.cssText = `left:${leftPct}%; width:${widthPct}%; background:${act.color}${i === 0 ? '00' : '18'};`;
      sliver.title = scene.title;
      sliver.addEventListener('click', (e) => {
        e.stopPropagation();
        showSceneDetail(scene, act, detail);
      });
      sliver.addEventListener('mouseenter', () => {
        sliver.style.background = act.color + '40';
      });
      sliver.addEventListener('mouseleave', () => {
        sliver.style.background = act.color + (i === 0 ? '00' : '18');
      });
      block.appendChild(sliver);
    });

    block.addEventListener('click', () => {
      showSceneDetail(act.scenes[0], act, detail);
    });

    timeline.appendChild(block);
  });
}

function showSceneDetail(scene, act, detail) {
  const tags = [];
  tags.push(`<span class="detail-tag tag-${scene.type}">${scene.type}</span>`);
  if (scene.vfx) tags.push('<span class="detail-tag tag-vfx">VFX</span>');
  if (scene.isNew) tags.push('<span class="detail-tag tag-new">★ NEW SCENE</span>');

  detail.innerHTML = `
    <div>${tags.join('')}</div>
    <br>
    <div class="detail-title">${scene.title}</div>
    <div class="detail-meta">
      <span>⏱ ${scene.start}:00 – ${scene.end}:00</span>
      <span>📍 ${scene.location}</span>
      <span>⏳ ${scene.end - scene.start} min</span>
    </div>
    <div class="detail-body">${scene.body}</div>
    <br>
    <div style="font-size:11px;color:var(--text-muted);letter-spacing:0.12em;text-transform:uppercase;">
      Beat function: <span style="color:var(--accent-gold)">${scene.beat}</span>
    </div>
  `;
}

// ═══════════════════════════════════════════
// CHARACTER GALLERY
// ═══════════════════════════════════════════

function initCharacters() {
  const grid = document.getElementById('character-grid');
  CHARACTERS.forEach(c => {
    const card = document.createElement('div');
    card.className = 'char-card';
    card.innerHTML = `
      <span class="char-icon">${c.icon}</span>
      <div class="char-name">${c.name}</div>
      <div class="char-actor">${c.actor}</div>
      <div class="char-role">${c.role}</div>
      <div class="char-bio">${c.bio}</div>
      <div class="char-quote">${c.quote}</div>
    `;
    grid.appendChild(card);
  });
}

// ═══════════════════════════════════════════
// SCENE LIST
// ═══════════════════════════════════════════

function initSceneList() {
  const list = document.getElementById('scene-list');
  ACTS.forEach(act => {
    const divider = document.createElement('div');
    divider.style.cssText = `font-size:10px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:${act.color};margin:20px 0 8px;padding-left:4px;`;
    divider.textContent = `${act.label} — ${act.sublabel}`;
    list.appendChild(divider);

    act.scenes.forEach(scene => {
      const item = document.createElement('div');
      item.className = 'scene-item' + (scene.isNew ? ' new-item' : '');
      const tags = [];
      tags.push(`<span class="detail-tag tag-${scene.type}" style="font-size:9px;padding:2px 7px;">${scene.type}</span>`);
      if (scene.vfx) tags.push('<span class="detail-tag tag-vfx" style="font-size:9px;padding:2px 7px;">VFX</span>');
      if (scene.isNew) tags.push('<span class="detail-tag tag-new" style="font-size:9px;padding:2px 7px;">★ NEW</span>');

      item.innerHTML = `
        <div class="scene-timing">${String(Math.floor(scene.start)).padStart(2,'0')}:00<br>→ ${String(Math.floor(scene.end)).padStart(2,'0')}:00</div>
        <div class="scene-info">
          <h3>${scene.title}</h3>
          <div class="scene-loc">📍 ${scene.location}</div>
        </div>
        <div class="scene-tags">${tags.join('')}</div>
      `;
      list.appendChild(item);
    });
  });
}

// ═══════════════════════════════════════════
// NOTES PAD
// ═══════════════════════════════════════════

const STORAGE_KEY = 'dw_beatvoid_notes';
const IDEAS_KEY   = 'dw_beatvoid_ideas';

function initNotes() {
  const ta = document.getElementById('scratch-pad');
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) ta.value = saved;
  ta.placeholder = `Quick thoughts, ideas, lines of dialogue...\n\nThis pad auto-saves.`;
  ta.addEventListener('input', () => {
    localStorage.setItem(STORAGE_KEY, ta.value);
  });

  document.getElementById('clear-notes').addEventListener('click', () => {
    if (confirm('Clear the scratch pad?')) {
      ta.value = '';
      localStorage.removeItem(STORAGE_KEY);
    }
  });

  // Ideas list
  renderIdeas();

  document.getElementById('add-idea-btn').addEventListener('click', addIdea);
  document.getElementById('idea-input').addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); addIdea(); }
  });
}

function getIdeas() {
  try { return JSON.parse(localStorage.getItem(IDEAS_KEY)) || []; }
  catch { return []; }
}

function saveIdeas(ideas) {
  localStorage.setItem(IDEAS_KEY, JSON.stringify(ideas));
}

function addIdea() {
  const input = document.getElementById('idea-input');
  const text = input.value.trim();
  if (!text) return;
  const ideas = getIdeas();
  ideas.unshift({ id: Date.now(), text });
  saveIdeas(ideas);
  input.value = '';
  renderIdeas();
}

function renderIdeas() {
  const list = document.getElementById('ideas-list');
  const ideas = getIdeas();
  list.innerHTML = '';
  if (!ideas.length) {
    list.innerHTML = '<li style="color:var(--text-muted);font-style:italic;">No ideas yet. Add the first.</li>';
    return;
  }
  ideas.forEach(idea => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span class="idea-text">${escHtml(idea.text)}</span>
      <button class="idea-del" data-id="${idea.id}" title="Remove">×</button>
    `;
    li.querySelector('.idea-del').addEventListener('click', () => {
      const arr = getIdeas().filter(i => i.id !== idea.id);
      saveIdeas(arr);
      renderIdeas();
    });
    list.appendChild(li);
  });
}

function escHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ═══════════════════════════════════════════
// QUOTE ROTATION
// ═══════════════════════════════════════════

function initQuotes() {
  let idx = Math.floor(Math.random() * QUOTES.length);
  const q = document.getElementById('footer-quote');
  const a = document.getElementById('footer-author');
  function show() {
    q.style.opacity = 0;
    a.style.opacity = 0;
    setTimeout(() => {
      q.textContent = `"${QUOTES[idx].text}"`;
      a.textContent = `— ${QUOTES[idx].author}`;
      q.style.transition = 'opacity 0.8s ease';
      a.style.transition = 'opacity 0.8s ease';
      q.style.opacity = 1;
      a.style.opacity = 1;
      idx = (idx + 1) % QUOTES.length;
    }, 400);
  }
  show();
  setInterval(show, 10000);
}

// ═══════════════════════════════════════════
// STATS (OVERVIEW)
// ═══════════════════════════════════════════

function initStats() {
  // Animate progress bars
  setTimeout(() => {
    document.querySelectorAll('.progress-fill').forEach(bar => {
      const target = bar.dataset.width;
      bar.style.width = target + '%';
    });
  }, 300);
}

// ═══════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
  initStarfield();
  initNav();
  initBeatTracker();
  initCharacters();
  initSceneList();
  initNotes();
  initQuotes();
  initStats();
});
