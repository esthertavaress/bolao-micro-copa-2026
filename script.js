/* ============================================================
   BOLÃO COPA DO MUNDO 2026 — script.js
   ============================================================ */

/* ---------- JOGOS FASE DE GRUPOS (tabela oficial FIFA 2026) ---------- */
const JOGOS = [

  /* ===== GRUPO A ===== */
  { grupo:"A", data:"11/06/2026", hora:"16:00", casa:"México", visitante:"África do Sul" },
  { grupo:"A", data:"11/06/2026", hora:"23:00", casa:"Coreia do Sul", visitante:"República Tcheca" },
  { grupo:"A", data:"18/06/2026", hora:"13:00", casa:"República Tcheca", visitante:"África do Sul" },
  { grupo:"A", data:"18/06/2026", hora:"22:00", casa:"México", visitante:"Coreia do Sul" },
  { grupo:"A", data:"24/06/2026", hora:"22:00", casa:"África do Sul", visitante:"Coreia do Sul" },
  { grupo:"A", data:"24/06/2026", hora:"22:00", casa:"República Tcheca", visitante:"México" },

  /* ===== GRUPO B ===== */
  { grupo:"B", data:"12/06/2026", hora:"16:00", casa:"Canadá", visitante:"Bósnia" },
  { grupo:"B", data:"13/06/2026", hora:"16:00", casa:"Catar", visitante:"Suíça" },
  { grupo:"B", data:"18/06/2026", hora:"16:00", casa:"Suíça", visitante:"Bósnia" },
  { grupo:"B", data:"18/06/2026", hora:"19:00", casa:"Canadá", visitante:"Catar" },
  { grupo:"B", data:"24/06/2026", hora:"16:00", casa:"Suíça", visitante:"Canadá" },
  { grupo:"B", data:"24/06/2026", hora:"16:00", casa:"Bósnia", visitante:"Catar" },

  /* ===== GRUPO C ===== */
  { grupo:"C", data:"13/06/2026", hora:"19:00", casa:"Brasil", visitante:"Marrocos" },
  { grupo:"C", data:"13/06/2026", hora:"22:00", casa:"Haiti", visitante:"Escócia" },
  { grupo:"C", data:"19/06/2026", hora:"19:00", casa:"Escócia", visitante:"Marrocos" },
  { grupo:"C", data:"19/06/2026", hora:"21:30", casa:"Brasil", visitante:"Haiti" },
  { grupo:"C", data:"24/06/2026", hora:"19:00", casa:"Marrocos", visitante:"Haiti" },
  { grupo:"C", data:"24/06/2026", hora:"19:00", casa:"Escócia", visitante:"Brasil" },

  /* ===== GRUPO D ===== */
  { grupo:"D", data:"12/06/2026", hora:"22:00", casa:"Estados Unidos", visitante:"Paraguai" },
  { grupo:"D", data:"13/06/2026", hora:"01:00", casa:"Austrália", visitante:"Turquia" },
  { grupo:"D", data:"19/06/2026", hora:"16:00", casa:"Estados Unidos", visitante:"Austrália" },
  { grupo:"D", data:"20/06/2026", hora:"01:00", casa:"Turquia", visitante:"Paraguai" },
  { grupo:"D", data:"25/06/2026", hora:"23:00", casa:"Turquia", visitante:"Estados Unidos" },
  { grupo:"D", data:"25/06/2026", hora:"23:00", casa:"Paraguai", visitante:"Austrália" },

  /* ===== GRUPO E ===== */
  { grupo:"E", data:"14/06/2026", hora:"14:00", casa:"Alemanha", visitante:"Curaçao" },
  { grupo:"E", data:"14/06/2026", hora:"20:00", casa:"Costa do Marfim", visitante:"Equador" },
  { grupo:"E", data:"20/06/2026", hora:"17:00", casa:"Alemanha", visitante:"Costa do Marfim" },
  { grupo:"E", data:"20/06/2026", hora:"21:00", casa:"Equador", visitante:"Curaçao" },
  { grupo:"E", data:"25/06/2026", hora:"17:00", casa:"Equador", visitante:"Alemanha" },
  { grupo:"E", data:"25/06/2026", hora:"17:00", casa:"Curaçao", visitante:"Costa do Marfim" },

  /* ===== GRUPO F ===== */
  { grupo:"F", data:"14/06/2026", hora:"17:00", casa:"Holanda", visitante:"Japão" },
  { grupo:"F", data:"14/06/2026", hora:"23:00", casa:"Suécia", visitante:"Tunísia" },
  { grupo:"F", data:"20/06/2026", hora:"14:00", casa:"Holanda", visitante:"Suécia" },
  { grupo:"F", data:"21/06/2026", hora:"01:00", casa:"Tunísia", visitante:"Japão" },
  { grupo:"F", data:"25/06/2026", hora:"20:00", casa:"Tunísia", visitante:"Holanda" },
  { grupo:"F", data:"25/06/2026", hora:"20:00", casa:"Japão", visitante:"Suécia" },

  /* ===== GRUPO G ===== */
  { grupo:"G", data:"15/06/2026", hora:"16:00", casa:"Bélgica", visitante:"Egito" },
  { grupo:"G", data:"15/06/2026", hora:"22:00", casa:"Irã", visitante:"Nova Zelândia" },
  { grupo:"G", data:"21/06/2026", hora:"16:00", casa:"Bélgica", visitante:"Irã" },
  { grupo:"G", data:"21/06/2026", hora:"22:00", casa:"Nova Zelândia", visitante:"Egito" },
  { grupo:"G", data:"27/06/2026", hora:"00:00", casa:"Egito", visitante:"Irã" },
  { grupo:"G", data:"27/06/2026", hora:"00:00", casa:"Nova Zelândia", visitante:"Bélgica" },

  /* ===== GRUPO H ===== */
  { grupo:"H", data:"15/06/2026", hora:"13:00", casa:"Espanha", visitante:"Cabo Verde" },
  { grupo:"H", data:"15/06/2026", hora:"19:00", casa:"Arábia Saudita", visitante:"Uruguai" },
  { grupo:"H", data:"21/06/2026", hora:"13:00", casa:"Espanha", visitante:"Arábia Saudita" },
  { grupo:"H", data:"21/06/2026", hora:"19:00", casa:"Uruguai", visitante:"Cabo Verde" },
  { grupo:"H", data:"26/06/2026", hora:"21:00", casa:"Cabo Verde", visitante:"Arábia Saudita" },
  { grupo:"H", data:"26/06/2026", hora:"21:00", casa:"Uruguai", visitante:"Espanha" },

  /* ===== GRUPO I ===== */
  { grupo:"I", data:"16/06/2026", hora:"16:00", casa:"França", visitante:"Senegal" },
  { grupo:"I", data:"16/06/2026", hora:"19:00", casa:"Iraque", visitante:"Noruega" },
  { grupo:"I", data:"22/06/2026", hora:"18:00", casa:"França", visitante:"Iraque" },
  { grupo:"I", data:"22/06/2026", hora:"21:00", casa:"Noruega", visitante:"Senegal" },
  { grupo:"I", data:"26/06/2026", hora:"16:00", casa:"Senegal", visitante:"Iraque" },
  { grupo:"I", data:"26/06/2026", hora:"16:00", casa:"Noruega", visitante:"França" },

  /* ===== GRUPO J ===== */
  { grupo:"J", data:"16/06/2026", hora:"22:00", casa:"Argentina", visitante:"Argélia" },
  { grupo:"J", data:"17/06/2026", hora:"01:00", casa:"Áustria", visitante:"Jordânia" },
  { grupo:"J", data:"22/06/2026", hora:"14:00", casa:"Argentina", visitante:"Áustria" },
  { grupo:"J", data:"23/06/2026", hora:"00:00", casa:"Jordânia", visitante:"Argélia" },
  { grupo:"J", data:"27/06/2026", hora:"23:00", casa:"Jordânia", visitante:"Argentina" },
  { grupo:"J", data:"27/06/2026", hora:"23:00", casa:"Argélia", visitante:"Áustria" },

  /* ===== GRUPO K ===== */
  { grupo:"K", data:"17/06/2026", hora:"14:00", casa:"Portugal", visitante:"RD Congo" },
  { grupo:"K", data:"17/06/2026", hora:"23:00", casa:"Uzbequistão", visitante:"Colômbia" },
  { grupo:"K", data:"23/06/2026", hora:"14:00", casa:"Portugal", visitante:"Uzbequistão" },
  { grupo:"K", data:"23/06/2026", hora:"23:00", casa:"Colômbia", visitante:"RD Congo" },
  { grupo:"K", data:"27/06/2026", hora:"20:30", casa:"RD Congo", visitante:"Uzbequistão" },
  { grupo:"K", data:"27/06/2026", hora:"20:30", casa:"Colômbia", visitante:"Portugal" },

  /* ===== GRUPO L ===== */
  { grupo:"L", data:"17/06/2026", hora:"17:00", casa:"Inglaterra", visitante:"Croácia" },
  { grupo:"L", data:"17/06/2026", hora:"20:00", casa:"Gana", visitante:"Panamá" },
  { grupo:"L", data:"23/06/2026", hora:"17:00", casa:"Inglaterra", visitante:"Gana" },
  { grupo:"L", data:"23/06/2026", hora:"20:00", casa:"Panamá", visitante:"Croácia" },
  { grupo:"L", data:"27/06/2026", hora:"18:00", casa:"Croácia", visitante:"Gana" },
  { grupo:"L", data:"27/06/2026", hora:"18:00", casa:"Panamá", visitante:"Inglaterra" }

];

/* ---------- BANDEIRAS (emoji) ---------- */
const BANDEIRAS = {
 "México":"🇲🇽",
  "África do Sul":"🇿🇦",
  "Coreia do Sul":"🇰🇷",
  "República Tcheca":"🇨🇿",
  "Canadá":"🇨🇦",
  "Bósnia":"🇧🇦",
  "Catar":"🇶🇦",
  "Suíça":"🇨🇭",
  "Estados Unidos":"🇺🇸",
  "Paraguai":"🇵🇾",
  "Brasil":"🇧🇷",
  "Marrocos":"🇲🇦",
  "Haiti":"🇭🇹",
  "Escócia":"🏴",
  "Austrália":"🇦🇺",
  "Turquia":"🇹🇷",
  "Alemanha":"🇩🇪",
  "Curaçao":"🇨🇼",
  "Costa do Marfim":"🇨🇮",
  "Equador":"🇪🇨",
  "Holanda":"🇳🇱",
  "Japão":"🇯🇵",
  "Suécia":"🇸🇪",
  "Tunísia":"🇹🇳",
  "Espanha":"🇪🇸",
  "Cabo Verde":"🇨🇻",
  "Bélgica":"🇧🇪",
  "Egito":"🇪🇬",
  "Arábia Saudita":"🇸🇦",
  "Uruguai":"🇺🇾",
  "Irã":"🇮🇷",
  "Nova Zelândia":"🇳🇿",
  "França":"🇫🇷",
  "Senegal":"🇸🇳",
  "Iraque":"🇮🇶",
  "Noruega":"🇳🇴",
  "Argentina":"🇦🇷",
  "Argélia":"🇩🇿",
  "Áustria":"🇦🇹",
  "Jordânia":"🇯🇴",
  "Portugal":"🇵🇹",
  "RD Congo":"🇨🇩",
  "República Democrática do Congo":"🇨🇩",
  "Uzbequistão":"🇺🇿",
  "Colômbia":"🇨🇴",
  "Inglaterra":"🏴",
  "Croácia":"🇭🇷",
  "Gana":"🇬🇭",
  "Panamá":"🇵🇦"
};

function flag(time) { return BANDEIRAS[time] || "🏳️"; }

/* ---------- ESTADO ---------- */
let participanteAtual = null;
let adminLogado       = false;

/* ---------- LOCALSTORAGE HELPERS ---------- */
function lsGet(k)    { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }
function lsSet(k, v) { localStorage.setItem(k, JSON.stringify(v)); }

function getPalpitesParticipante(nome) {
  return lsGet('palpites_' + nome) || {};
}

function savePalpite(nome, idx, casa, visitante) {
  const p = getPalpitesParticipante(nome);
  p[idx] = { casa, visitante };
  lsSet('palpites_' + nome, p);
}

function getResultados() {
  return lsGet('resultados') || {};
}

function saveResultado(idx, casa, visitante) {
  const r = getResultados();
  r[idx] = { casa, visitante };
  lsSet('resultados', r);
}

function getParticipantes() {
  return lsGet('participantes') || [];
}

function addParticipante(nome) {
  const lista = getParticipantes();
  if (!lista.includes(nome)) {
    lista.push(nome);
    lsSet('participantes', lista);
  }
}

/* ---------- PONTUAÇÃO ---------- */
function calcularPontos(palpiteC, palpiteV, resultC, resultV) {
  if (palpiteC === resultC && palpiteV === resultV) return { pts: 5, tipo: 'exact' };
  const pRes = Math.sign(palpiteC - palpiteV);
  const rRes = Math.sign(resultC - resultV);
  if (pRes === rRes) return { pts: 3, tipo: 'winner' };
  return { pts: 0, tipo: 'miss' };
}

/* ---------- ENTRAR NO BOLÃO ---------- */
function entrarNoBolao() {
  const input = document.getElementById('nameInput');
  const nome  = input.value.trim();
  if (!nome) { input.focus(); input.style.borderColor = '#f59e0b'; return; }
  participanteAtual = nome;
  addParticipante(nome);
  lsSet('participanteAtivo', nome);
  mostrarApp();
}

function sair() {
  lsSet('participanteAtivo', null);
  participanteAtual = null;
  adminLogado = false;
  document.getElementById('app').classList.add('hidden');
  document.getElementById('loginScreen').classList.remove('hidden');
  document.getElementById('nameInput').value = '';
  document.getElementById('adminPanel').classList.add('hidden');
  document.getElementById('adminLogin').classList.remove('hidden');
}

/* ---------- MOSTRAR APP ---------- */
function mostrarApp() {
  document.getElementById('loginScreen').classList.add('hidden');
  document.getElementById('app').classList.remove('hidden');

  const av = document.getElementById('userAvatar');
  av.textContent = participanteAtual.charAt(0).toUpperCase();
  document.getElementById('userName').textContent = participanteAtual;

  buildFilterButtons();
  renderGames();
  renderStats();
  renderRanking();
}

/* ---------- FILTROS ---------- */
function buildFilterButtons() {
  const grupos = [...new Set(JOGOS.map(j => j.grupo))].sort();
  const container = document.getElementById('filterButtons');
  container.innerHTML = '<button class="filter-btn active" onclick="filtrarGrupo(\'Todos\', this)">Todos</button>';
  grupos.forEach(g => {
    const btn = document.createElement('button');
    btn.className = 'filter-btn';
    btn.textContent = 'Grupo ' + g;
    btn.setAttribute('onclick', `filtrarGrupo('${g}', this)`);
    container.appendChild(btn);
  });
}

let grupoAtivo = 'Todos';

function filtrarGrupo(grupo, btn) {
  grupoAtivo = grupo;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderGames();
}

/* ---------- RENDER JOGOS (palpites) ---------- */
function renderGames() {
  const grid        = document.getElementById('gamesGrid');
  const palpites    = getPalpitesParticipante(participanteAtual);
  const resultados  = getResultados();
  grid.innerHTML    = '';

  const jogosFiltrados = grupoAtivo === 'Todos'
    ? JOGOS
    : JOGOS.filter(j => j.grupo === grupoAtivo);

  let grupoAtual = null;

  jogosFiltrados.forEach((jogo, rawIdx) => {
    const idx = JOGOS.indexOf(jogo);

    if (jogo.grupo !== grupoAtual) {
      grupoAtual = jogo.grupo;
      const hdr = document.createElement('div');
      hdr.className = 'group-header-cell';
      hdr.innerHTML = `<span class="group-badge">GRUPO ${jogo.grupo}</span><div class="group-header-line"></div>`;
      grid.appendChild(hdr);
    }

    const pal = palpites[idx];
    const res = resultados[idx];

    let tipoCard = '';
    let badge    = '<span class="game-result-badge badge-pending">Aguardando</span>';

    if (pal && res) {
      const { pts, tipo } = calcularPontos(pal.casa, pal.visitante, res.casa, res.visitante);
      tipoCard = tipo;
      if (tipo === 'exact')  badge = `<span class="game-result-badge badge-exact">+5 pts ⭐</span>`;
      if (tipo === 'winner') badge = `<span class="game-result-badge badge-winner">+3 pts ✓</span>`;
      if (tipo === 'miss')   badge = `<span class="game-result-badge badge-miss">0 pts ✗</span>`;
    }

    const card = document.createElement('div');
    card.className = 'game-card' + (tipoCard ? ` ${tipoCard}` : '');
    card.innerHTML = `
      <div class="game-meta">
        <span class="game-date">${jogo.data} · ${jogo.hora} · ${jogo.local}</span>
        ${badge}
      </div>
      <div class="game-matchup">
        <div class="team-side">
          <span class="team-flag">${flag(jogo.casa)}</span>
          <span class="team-name">${jogo.casa}</span>
        </div>
        <div class="score-area">
          <input class="score-input" type="number" min="0" max="99"
            id="p_${idx}_casa" placeholder="–"
            value="${pal ? pal.casa : ''}"
            oninput="onPalpiteChange(${idx})" />
          <span class="score-sep">×</span>
          <input class="score-input" type="number" min="0" max="99"
            id="p_${idx}_vis" placeholder="–"
            value="${pal ? pal.visitante : ''}"
            oninput="onPalpiteChange(${idx})" />
        </div>
        <div class="team-side">
          <span class="team-flag">${flag(jogo.visitante)}</span>
          <span class="team-name">${jogo.visitante}</span>
        </div>
      </div>
      ${res ? `
      <div class="game-official">
        Resultado oficial: 
        <span class="official-score">${res.casa} × ${res.visitante}</span>
      </div>` : ''}
    `;
    grid.appendChild(card);
  });
}

function onPalpiteChange(idx) {
  const casaEl = document.getElementById(`p_${idx}_casa`);
  const visEl  = document.getElementById(`p_${idx}_vis`);
  const c = parseInt(casaEl.value);
  const v = parseInt(visEl.value);
  if (!isNaN(c) && !isNaN(v)) {
    savePalpite(participanteAtual, idx, c, v);
    renderStats();
    renderRanking();
    // Re-render card para highlight dinâmico
    setTimeout(() => { renderGames(); }, 50);
  }
}

/* ---------- STATS ---------- */
function renderStats() {
  const palpites   = getPalpitesParticipante(participanteAtual);
  const resultados = getResultados();

  let qtdPalpites = 0, totalPts = 0, acertos = 0;

  JOGOS.forEach((_, idx) => {
    const pal = palpites[idx];
    const res = resultados[idx];
    if (pal !== undefined) qtdPalpites++;
    if (pal && res) {
      const { pts, tipo } = calcularPontos(pal.casa, pal.visitante, res.casa, res.visitante);
      totalPts += pts;
      if (tipo === 'exact' || tipo === 'winner') acertos++;
    }
  });

  const jogosComResult = Object.keys(resultados).length;
  const palpitesComResult = JOGOS.filter((_, i) => palpites[i] !== undefined && resultados[i] !== undefined).length;
  const aproveitamento = palpitesComResult > 0 ? Math.round((acertos / palpitesComResult) * 100) : 0;

  document.getElementById('statPalpites').textContent = qtdPalpites;
  document.getElementById('statPontos').textContent   = totalPts;
  document.getElementById('statAcertos').textContent  = acertos;
  document.getElementById('statAproveitamento').textContent = aproveitamento + '%';
}

/* ---------- RANKING ---------- */
function renderRanking() {
  const participantes = getParticipantes();
  const resultados    = getResultados();
  const tbody         = document.getElementById('rankingBody');
  const empty         = document.getElementById('rankingEmpty');

  if (!participantes.length) {
    tbody.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  const dados = participantes.map(nome => {
    const palpites = getPalpitesParticipante(nome);
    let pts = 0, exatos = 0, vencedores = 0, total = 0;
    JOGOS.forEach((_, idx) => {
      const pal = palpites[idx];
      const res = resultados[idx];
      if (pal && res) {
        const r = calcularPontos(pal.casa, pal.visitante, res.casa, res.visitante);
        pts += r.pts;
        total++;
        if (r.tipo === 'exact')  exatos++;
        if (r.tipo === 'winner') vencedores++;
      }
    });
    const aprov = total > 0 ? Math.round(((exatos + vencedores) / total) * 100) : 0;
    return { nome, pts, exatos, vencedores, total, aprov };
  });

  dados.sort((a, b) => b.pts - a.pts || b.exatos - a.exatos);

  tbody.innerHTML = dados.map((d, i) => {
    const pos   = i + 1;
    const medal = pos === 1 ? '🥇' : pos === 2 ? '🥈' : pos === 3 ? '🥉' : pos;
    const cls   = pos === 1 ? 'gold' : pos === 2 ? 'silver' : pos === 3 ? 'bronze' : '';
    return `
      <tr>
        <td class="rank-pos ${cls}">${medal}</td>
        <td class="rank-name">${escHtml(d.nome)}</td>
        <td class="rank-points">${d.pts}</td>
        <td class="rank-num">${d.exatos}</td>
        <td class="rank-num">${d.vencedores}</td>
        <td class="rank-pct">${d.aprov}%</td>
      </tr>`;
  }).join('');
}

/* ---------- TABS ---------- */
function switchTab(tabName, btn) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.add('hidden'));
  document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + tabName).classList.remove('hidden');
  btn.classList.add('active');

  if (tabName === 'ranking')  renderRanking();
  if (tabName === 'admin' && adminLogado) renderAdminGames();
}

/* ---------- ADMIN ---------- */
function acessarAdmin() {
  const senha = document.getElementById('adminPassInput').value;
  const erro  = document.getElementById('adminError');
  if (senha === 'admin123') {
    adminLogado = true;
    document.getElementById('adminLogin').classList.add('hidden');
    document.getElementById('adminPanel').classList.remove('hidden');
    renderAdminGames();
    erro.classList.add('hidden');
  } else {
    erro.classList.remove('hidden');
    document.getElementById('adminPassInput').value = '';
  }
}

function renderAdminGames() {
  const grid       = document.getElementById('adminGamesGrid');
  const resultados = getResultados();
  grid.innerHTML   = '';

  let grupoAtual = null;

  JOGOS.forEach((jogo, idx) => {
    if (jogo.grupo !== grupoAtual) {
      grupoAtual = jogo.grupo;
      const hdr = document.createElement('div');
      hdr.className = 'group-header-cell';
      hdr.innerHTML = `<span class="group-badge">GRUPO ${jogo.grupo}</span><div class="group-header-line"></div>`;
      grid.appendChild(hdr);
    }

    const res = resultados[idx];
    const card = document.createElement('div');
    card.className = 'game-card admin-card';
    card.id = `admin-card-${idx}`;
    card.innerHTML = `
      <div class="game-meta">
        <span class="game-date">${jogo.data} · ${jogo.hora} · ${jogo.local}</span>
        ${res ? '<span class="game-result-badge badge-exact">Salvo ✓</span>' : '<span class="game-result-badge badge-pending">Pendente</span>'}
      </div>
      <div class="game-matchup">
        <div class="team-side">
          <span class="team-flag">${flag(jogo.casa)}</span>
          <span class="team-name">${jogo.casa}</span>
        </div>
        <div class="score-area">
          <input class="score-input" type="number" min="0" max="99"
            id="a_${idx}_casa" placeholder="–"
            value="${res ? res.casa : ''}" />
          <span class="score-sep">×</span>
          <input class="score-input" type="number" min="0" max="99"
            id="a_${idx}_vis" placeholder="–"
            value="${res ? res.visitante : ''}" />
        </div>
        <div class="team-side">
          <span class="team-flag">${flag(jogo.visitante)}</span>
          <span class="team-name">${jogo.visitante}</span>
        </div>
      </div>
      <button class="save-result-btn" id="admin-btn-${idx}" onclick="salvarResultado(${idx})">
        Salvar Resultado Oficial
      </button>
      <p class="result-saved-label" id="admin-saved-${idx}">✓ Resultado salvo com sucesso!</p>
    `;
    grid.appendChild(card);
  });
}

function salvarResultado(idx) {
  const casaEl = document.getElementById(`a_${idx}_casa`);
  const visEl  = document.getElementById(`a_${idx}_vis`);
  const c = parseInt(casaEl.value);
  const v = parseInt(visEl.value);

  if (isNaN(c) || isNaN(v)) {
    casaEl.style.borderColor = '#dc2626';
    visEl.style.borderColor  = '#dc2626';
    setTimeout(() => {
      casaEl.style.borderColor = '';
      visEl.style.borderColor  = '';
    }, 1200);
    return;
  }

  saveResultado(idx, c, v);

  const btn   = document.getElementById(`admin-btn-${idx}`);
  const label = document.getElementById(`admin-saved-${idx}`);
  btn.textContent = '✓ Salvo!';
  btn.classList.add('saved');
  label.classList.add('show');

  setTimeout(() => {
    btn.textContent = 'Salvar Resultado Oficial';
    btn.classList.remove('saved');
    label.classList.remove('show');
    renderAdminGames(); // re-render para atualizar badge
  }, 2000);

  renderRanking();
}

/* ---------- UTILS ---------- */
function escHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

/* ---------- INIT ---------- */
(function init() {
  const nome = lsGet('participanteAtivo');
  if (nome) {
    participanteAtual = nome;
    addParticipante(nome);
    mostrarApp();
  }

  // Enter key no login
  document.getElementById('nameInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') entrarNoBolao();
  });

  // Enter key no admin
  document.getElementById('adminPassInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') acessarAdmin();
  });
})();
