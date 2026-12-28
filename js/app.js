(function () {
  const STORAGE_KEY = "ritmo12_summer_shredded_v1";

  const WORKOUT_DAYS = [
    {
      id: "seg",
      short: "Segunda",
      sub: "Pernas + Esteira",
      title: "Segunda — Inferior & Barra Fixa",
      focus: "Inferior + Barra Fixa + Esteira 12%",
      subtitle: "Academia de condomínio • Pernas, dorsal e caminhada inclinada (sem corrida)",
      exercises: [
        { name: "Barra Fixa (Início do treino)", sets: 4, reps: "6–8", weight: 0, guide: "Pegada pronada ou neutra, peito em direção à barra.", tip: "Evite impulso excessivo com o quadril." },
        { name: "Agachamento Goblet (Halter)", sets: 4, reps: "12", weight: 16, guide: "Halter junto ao peito, desça mantendo tronco ereto.", tip: "Controle a descida em 2–3 segundos." },
        { name: "Leg Press / Cadeira Extensora", sets: 4, reps: "12–15", weight: 40, guide: "Extensão completa sem travar os joelhos.", tip: "Pause 1s no pico de contração." },
        { name: "Afundo com Halteres", sets: 3, reps: "10/perna", weight: 10, guide: "Passo amplo, empurre pelo calcanhar da perna da frente.", tip: "Mantenha o core firme." },
        { name: "Máquina 300m / Remo / Condicionamento", sets: 3, reps: "300m", weight: 0, guide: "Ritmo constante para ativação metabólica.", tip: "Recupere o fôlego entre tiros." },
        { name: "Cardio: Esteira Inclinada (12%)", sets: 1, reps: "40 min", weight: 4, isCardio: true, guide: "Caminhada contínua a 12% de inclinação (máx. 4 km/h).", tip: "Sem corrida para preservar articulações." }
      ]
    },
    {
      id: "ter",
      short: "Terça",
      sub: "Superior + Corrida",
      title: "Terça — Superior (Braços & Costas) + Corrida",
      focus: "Superior + Corrida 30–40 min",
      subtitle: "Polia, halteres e barra fixa • Sem bloco extra de abdômen",
      exercises: [
        { name: "Barra Fixa / Puxada Alta na Polia", sets: 4, reps: "8–10", weight: 35, guide: "Puxe os cotovelos para baixo e para trás em direção às costelas.", tip: "Evite usar impulso do quadril." },
        { name: "Remada Baixa na Polia", sets: 4, reps: "12", weight: 30, guide: "Escápulas retraídas no final da puxada.", tip: "Não arredonde os ombros na volta." },
        { name: "Rosca Direta com Halteres", sets: 3, reps: "12", weight: 10, guide: "Cotovelos colados ao tronco, supinação controlada.", tip: "Zero balanço lombar." },
        { name: "Tríceps Corda na Polia", sets: 3, reps: "12–15", weight: 20, guide: "Abra as pontas da corda na extensão final.", tip: "Mantenha os ombros baixos." },
        { name: "Cardio: Corrida", sets: 1, reps: "30–40 min", weight: 8, isCardio: true, guide: "Corrida contínua no ritmo alvo do dia.", tip: "Controle a respiração." }
      ]
    },
    {
      id: "qui",
      short: "Quinta",
      sub: "Pernas/Glúteos + Est.",
      title: "Quinta — Posterior, Glúteos & Esteira 12%",
      focus: "Posterior + Glúteos + Esteira 12%",
      subtitle: "Ênfase em cadeia posterior e caminhada inclinada",
      exercises: [
        { name: "Barra Fixa (Início do treino)", sets: 4, reps: "6–8", weight: 0, guide: "Ativação dorsal inicial controlada.", tip: "Amplitude limpa." },
        { name: "Abdução na Polia", sets: 4, reps: "15/perna", weight: 10, guide: "Tronco estável, abdução sem girar o quadril.", tip: "Pico de 1s." },
        { name: "Elevação Pélvica / Stiff", sets: 4, reps: "12", weight: 30, guide: "Quadril neutro, ênfase em glúteo e posterior.", tip: "Não hiperestenda a lombar." },
        { name: "Cardio: Esteira Inclinada (12%)", sets: 1, reps: "40 min", weight: 4, isCardio: true, guide: "40 min a 12% de elevação, até 4 km/h.", tip: "Mantenha postura ereta." }
      ]
    },
    {
      id: "sex",
      short: "Sexta",
      sub: "Superior + Corrida",
      title: "Sexta — Superior (Ombros, Peito & Braços) + Corrida",
      focus: "Superior + Corrida 30–40 min",
      subtitle: "Halteres, polia e máquina • Sem bloco extra de abdômen",
      exercises: [
        { name: "Supino com Halteres / Máquina", sets: 4, reps: "12", weight: 16, guide: "Descida controlada até linha do peito.", tip: "Escápulas firmes no encosto." },
        { name: "Desenvolvimento com Halteres", sets: 4, reps: "10–12", weight: 12, guide: "Empurre sem travar bruscamente os cotovelos.", tip: "Costelas encaixadas." },
        { name: "Elevação Lateral", sets: 3, reps: "15", weight: 6, guide: "Eleve até a altura dos ombros.", tip: "Leve inclinação à frente." },
        { name: "Crucifixo na Polia", sets: 3, reps: "12–15", weight: 15, guide: "Abra com cotovelos semiflexionados.", tip: "Controle o retorno." },
        { name: "Cardio: Corrida", sets: 1, reps: "30–40 min", weight: 8, isCardio: true, guide: "Corrida contínua de 30–40 min.", tip: "Feche a semana com consistência." }
      ]
    },
    {
      id: "sab",
      short: "Sábado",
      sub: "Full Body & Cardio",
      title: "Sábado — Full Body & Condicionamento",
      focus: "Circuito + Mobilidade",
      subtitle: "Treino metabólico leve para fechar a semana",
      exercises: [
        { name: "Máquina 300m (Aquecimento/Metabólico)", sets: 3, reps: "300m", weight: 0, guide: "Cadência moderada.", tip: "Bom aquecimento geral." },
        { name: "Agachamento Livre / Goblet", sets: 3, reps: "15", weight: 12, guide: "Amplitude confortável.", tip: "Ritmo constante." },
        { name: "Flexão de Braço", sets: 3, reps: "12–15", weight: 0, guide: "Prancha alinhada.", tip: "Desça até o limite técnico." },
        { name: "Cardio Leve (Bike ou Esteira)", sets: 1, reps: "25–30 min", weight: 4, isCardio: true, guide: "Recuperação ativa.", tip: "Mantenha conversa possível." }
      ]
    }
  ];

  const FOOD_DB = [
    { name: "Frango grelhado (100g)", kcal: 165, p: 31, c: 0, f: 3.6, fiber: 0, sodium: 74, sugar: 0 },
    { name: "Baby bife magro (100g)", kcal: 185, p: 28, c: 0, f: 6.9, fiber: 0, sodium: 68, sugar: 0 },
    { name: "Mignon suíno (100g)", kcal: 143, p: 26, c: 0, f: 3.5, fiber: 0, sodium: 62, sugar: 0 },
    { name: "Costela suína assada (100g)", kcal: 277, p: 24, c: 0, f: 20, fiber: 0, sodium: 90, sugar: 0 },
    { name: "Batata-doce cozida (100g)", kcal: 86, p: 1.6, c: 20, f: 0.1, fiber: 3, sodium: 55, sugar: 4.2 },
    { name: "Leite integral líquido (200ml)", kcal: 122, p: 6.4, c: 9.6, f: 6.6, fiber: 0, sodium: 100, sugar: 9.6 },
    { name: "Leite desnatado líquido (200ml)", kcal: 70, p: 6.6, c: 10, f: 0.2, fiber: 0, sodium: 105, sugar: 10 },
    { name: "Leite em pó integral (26g)", kcal: 130, p: 6.8, c: 9.9, f: 6.9, fiber: 0, sodium: 95, sugar: 9.9 },
    { name: "Leite em pó desnatado (26g)", kcal: 93, p: 9, c: 13.5, f: 0.2, fiber: 0, sodium: 135, sugar: 13.5 },
    { name: "Ovo cozido (1 un)", kcal: 78, p: 6.3, c: 0.6, f: 5.3, fiber: 0, sodium: 62, sugar: 0.6 },
    { name: "Coca-Cola Zero (350ml)", kcal: 0, p: 0, c: 0, f: 0, fiber: 0, sodium: 35, sugar: 0 },
    { name: "Suco de laranja sem açúcar (200ml)", kcal: 88, p: 1.4, c: 20, f: 0.2, fiber: 0.4, sodium: 2, sugar: 16 },
    { name: "Suco de maracujá sem açúcar (200ml)", kcal: 60, p: 0.8, c: 14, f: 0.2, fiber: 0.5, sodium: 6, sugar: 11 },
    { name: "Limão / Limonada sem açúcar (200ml)", kcal: 15, p: 0.2, c: 5, f: 0, fiber: 0.2, sodium: 2, sugar: 1 },
    { name: "Chá verde sem açúcar (250ml)", kcal: 2, p: 0, c: 0.5, f: 0, fiber: 0, sodium: 2, sugar: 0 }
  ];

  const SUGGESTIONS = {
    "Café": {
      title: "Leite desnatado + Ovos + Café",
      items: [
        { name: "Leite desnatado líquido (200ml)", kcal: 70, p: 6.6, c: 10, f: 0.2, fiber: 0, sodium: 105, sugar: 10 },
        { name: "Ovo cozido (2 un)", kcal: 156, p: 12.6, c: 1.2, f: 10.6, fiber: 0, sodium: 124, sugar: 1.2 },
        { name: "Chá verde sem açúcar (250ml)", kcal: 2, p: 0, c: 0.5, f: 0, fiber: 0, sodium: 2, sugar: 0 }
      ]
    },
    "Almoço": {
      title: "Frango + Batata-doce + Suco de limão",
      items: [
        { name: "Frango grelhado (150g)", kcal: 248, p: 46.5, c: 0, f: 5.4, fiber: 0, sodium: 111, sugar: 0 },
        { name: "Batata-doce cozida (150g)", kcal: 129, p: 2.4, c: 30, f: 0.2, fiber: 4.5, sodium: 82, sugar: 6.3 },
        { name: "Limão / Limonada sem açúcar (200ml)", kcal: 15, p: 0.2, c: 5, f: 0, fiber: 0.2, sodium: 2, sugar: 1 }
      ]
    },
    "Lanche": {
      title: "Leite em pó desnatado + Coca Zero",
      items: [
        { name: "Leite em pó desnatado (26g)", kcal: 93, p: 9, c: 13.5, f: 0.2, fiber: 0, sodium: 135, sugar: 13.5 },
        { name: "Coca-Cola Zero (350ml)", kcal: 0, p: 0, c: 0, f: 0, fiber: 0, sodium: 35, sugar: 0 }
      ]
    },
    "Jantar": {
      title: "Mignon suíno + Batata-doce + Coca Zero",
      items: [
        { name: "Mignon suíno (130g)", kcal: 186, p: 33.8, c: 0, f: 4.5, fiber: 0, sodium: 80, sugar: 0 },
        { name: "Batata-doce cozida (100g)", kcal: 86, p: 1.6, c: 20, f: 0.1, fiber: 3, sodium: 55, sugar: 4.2 },
        { name: "Coca-Cola Zero (350ml)", kcal: 0, p: 0, c: 0, f: 0, fiber: 0, sodium: 35, sugar: 0 }
      ]
    }
  };

  const WEEK_RULES = {
    1: [0, 0, 0, 0, 0, 0, 0],
    2: [-200, -200, -200, -200, -200, -200, -200],
    3: [-300, -300, -300, -300, -300, -300, -300],
    4: [-400, -400, -400, -400, -400, -400, -400],
    5: [-400, -400, -400, 100, -400, -400, -400],
    6: [-400, -400, -400, 100, -400, -400, -400],
    7: [-200, -200, -200, -200, -200, -200, -200],
    8: [-300, -300, -300, -300, -300, -300, -300],
    9: [-400, -400, -400, -400, -400, -400, -400],
    10: [-400, -400, -400, 100, -400, -400, -400],
    11: [-500, -500, -500, 100, -500, -500, -500],
    12: [-500, -500, -500, -500, -500, 0, -500]
  };

  const defaultState = {
    tab: "treino",
    week: 1,
    workoutDay: "seg",
    dietDayIndex: 0,
    weightKg: 67,
    defaultRestSec: 90,
    soundEnabled: true,
    sessionRunning: false,
    sessionSec: 0,
    setChecks: {},
    setInputs: {},
    history: [],
    waterByDay: {},
    mealsByDay: {},
    customTargets: null,
    extraOpen: false,
    lastSummary: ""
  };

  let state = loadState();
  let sessionInterval = null;
  let restInterval = null;
  let restRemaining = 0;
  let restPaused = false;
  let activeSuggestTab = "Café";
  let photoDraft = [
    { name: "Frango grelhado", grams: 150, kcalPer100: 165, p: 31, c: 0, f: 3.6 },
    { name: "Batata-doce cozida", grams: 180, kcalPer100: 86, p: 1.6, c: 20, f: 0.1 }
  ];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return Object.assign({}, defaultState, JSON.parse(raw));
    } catch (e) {}
    return Object.assign({}, defaultState);
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  function playRestBeep() {
    if (!state.soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [880, 1174.66];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        const start = ctx.currentTime + idx * 0.14;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.09, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.24);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.26);
      });
      setTimeout(() => { ctx.close().catch(() => {}); }, 900);
    } catch (e) {}
  }

  function fmtMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  }

  function getBaseGet(w) {
    return Math.round((655.09 + 9.563 * w + 1.85 * 153 - 4.676 * 34) * 1.18);
  }

  function getDayPlan(week, dayIdx) {
    const baseGet = getBaseGet(state.weightKg || 67);
    const delta = (WEEK_RULES[week] || WEEK_RULES[1])[dayIdx] || 0;
    const kcal = baseGet + delta;
    const protein = Math.round((state.weightKg || 67) * 2.0);
    const fat = Math.max(35, Math.round((state.weightKg || 67) * 0.72));
    const carb = Math.max(40, Math.round((kcal - (protein * 4 + fat * 9)) / 4));
    let status = "Manutenção", badge = "Manutenção (0)", mode = "maint";
    if (delta > 0) { status = "Refeed +" + delta; badge = "Refeed +" + delta; mode = "refeed"; }
    else if (delta < 0) { status = "Déficit " + delta; badge = "Déficit " + delta; mode = "deficit"; }
    const dayNum = (week - 1) * 7 + dayIdx + 1;
    return { dayNum, kcal, protein, carb, fat, fiber: 28, sodium: 2000, water: 3000, baseGet, delta, status, badge, mode };
  }

  function getActiveDietTargets() {
    const plan = getDayPlan(state.week, state.dietDayIndex);
    if (state.customTargets) {
      return Object.assign({}, plan, state.customTargets);
    }
    return plan;
  }

  function getMealKey() {
    return "w" + state.week + "_d" + state.dietDayIndex;
  }

  function ensureDayMeals() {
    const key = getMealKey();
    if (!state.mealsByDay[key]) {
      state.mealsByDay[key] = {
        "Café da Manhã": [
          { name: "Leite desnatado líquido (200ml)", kcal: 70, p: 6.6, c: 10, f: 0.2, fiber: 0, sodium: 105, sugar: 10 },
          { name: "Ovo cozido (1 un)", kcal: 78, p: 6.3, c: 0.6, f: 5.3, fiber: 0, sodium: 62, sugar: 0.6 }
        ],
        "Almoço": [],
        "Lanche": [],
        "Jantar": []
      };
    }
    return state.mealsByDay[key];
  }

  // NAVIGATION
  function switchTab(tab) {
    state.tab = tab;
    saveState();
    document.querySelectorAll(".tab-view").forEach(v => v.classList.toggle("active", v.id === "tab-" + tab));
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
    if (tab === "dieta") renderDiet();
    if (tab === "progresso") renderProgress();
  }

  // TOP WEEK PICKER
  function renderTopBar() {
    const s = (state.week - 1) * 7 + 1;
    const e = s + 6;
    document.getElementById("weekPickerLabel").textContent = "Sem " + state.week + " (" + s + "–" + e + ")";
    document.getElementById("workoutWeekChip").textContent = "Semana " + state.week + " de 12";
    document.getElementById("dietWeekChip").textContent = "Sem " + state.week + " • Dias " + s + "–" + e;
  }

  // WORKOUT RENDER
  function renderWorkout() {
    const day = WORKOUT_DAYS.find(d => d.id === state.workoutDay) || WORKOUT_DAYS[0];
    document.getElementById("workoutFocusLabel").textContent = day.focus;
    document.getElementById("workoutTitle").textContent = day.title;
    document.getElementById("workoutSubtitle").textContent = day.subtitle;

    const tabsEl = document.getElementById("workoutDayTabs");
    tabsEl.innerHTML = "";
    WORKOUT_DAYS.forEach(d => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "day-tab" + (d.id === day.id ? " active" : "");
      btn.innerHTML = "<strong>" + d.short + "</strong><small>" + d.sub + "</small>";
      btn.onclick = () => { state.workoutDay = d.id; saveState(); renderWorkout(); };
      tabsEl.appendChild(btn);
    });

    let totalSets = 0;
    let doneSets = 0;
    const listEl = document.getElementById("exercisesList");
    listEl.innerHTML = "";

    day.exercises.forEach((ex, exIdx) => {
      const card = document.createElement("div");
      card.className = "ex-card";
      const metaLabel = ex.isCardio ? ("1 bloco • Meta: " + ex.reps) : (ex.sets + " série(s) • Meta: " + ex.reps);
      card.innerHTML =
        '<div class="ex-head">' +
          '<div><div class="ex-name">' + ex.name + '</div><div class="ex-meta">' + metaLabel + '</div></div>' +
          '<button type="button" class="guide-btn">📖 Guia</button>' +
        '</div>' +
        '<div class="sets-strip"></div>' +
        '<div class="ex-inputs">' +
          '<label>' + (ex.isCardio ? "Vel / Incl." : "Carga (kg)") + '<input type="text" class="in-w" /></label>' +
          '<label>' + (ex.isCardio ? "Tempo / Meta" : "Reps") + '<input type="text" class="in-r" /></label>' +
        '</div>';

      card.querySelector(".guide-btn").onclick = () => openGuide(ex);

      const strip = card.querySelector(".sets-strip");
      for (let s = 0; s < ex.sets; s++) {
        totalSets++;
        const key = "w" + state.week + "_" + day.id + "_" + exIdx + "_" + s;
        const isDone = !!state.setChecks[key];
        if (isDone) doneSets++;

        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "set-chip" + (isDone ? " done" : "");
        chip.textContent = isDone ? "✓ S" + (s + 1) : "S" + (s + 1);
        chip.onclick = () => {
          const nextDone = !state.setChecks[key];
          state.setChecks[key] = nextDone;
          if (!state.sessionRunning && nextDone) startSession();
          saveState();
          renderWorkout();
          if (nextDone && !ex.isCardio) {
            openRestModal(ex.name, state.defaultRestSec || 90);
          }
        };
        strip.appendChild(chip);
      }

      const inpKey = "w" + state.week + "_" + day.id + "_" + exIdx;
      const savedInp = state.setInputs[inpKey] || { w: ex.weight, r: ex.reps };
      const inW = card.querySelector(".in-w");
      const inR = card.querySelector(".in-r");
      inW.value = savedInp.w;
      inR.value = savedInp.r;
      inW.oninput = () => { state.setInputs[inpKey] = { w: inW.value, r: inR.value }; saveState(); };
      inR.oninput = () => { state.setInputs[inpKey] = { w: inW.value, r: inR.value }; saveState(); };

      listEl.appendChild(card);
    });

    const pct = totalSets ? Math.round((doneSets / totalSets) * 100) : 0;
    document.getElementById("workoutProgressPct").textContent = doneSets + " / " + totalSets + " séries (" + pct + "%)";
    document.getElementById("workoutProgressBar").style.width = pct + "%";
    updateSessionUI();
  }

  function openGuide(ex) {
    document.getElementById("guideTitle").textContent = ex.name;
    document.getElementById("guideBody").textContent = ex.guide;
    document.getElementById("guideTip").textContent = ex.tip;
    openModal("guideModal");
  }

  // SESSION TIMER
  function updateSessionUI() {
    document.getElementById("sessionTimer").textContent = fmtMMSS(state.sessionSec);
    const estKcal = Math.max(0, Math.round((state.sessionSec / 60) * 5.2 * ((state.weightKg || 67) / 67)));
    document.getElementById("sessionKcal").textContent = "~" + estKcal + " kcal gastas";
    const btn = document.getElementById("btnSessionToggle");
    btn.textContent = state.sessionRunning ? "Pausar" : "Iniciar";
  }

  function startSession() {
    if (state.sessionRunning) return;
    state.sessionRunning = true;
    saveState();
    clearInterval(sessionInterval);
    sessionInterval = setInterval(() => {
      state.sessionSec++;
      updateSessionUI();
      if (state.sessionSec % 10 === 0) saveState();
    }, 1000);
    updateSessionUI();
  }

  function toggleSession() {
    if (state.sessionRunning) {
      state.sessionRunning = false;
      clearInterval(sessionInterval);
      saveState();
      updateSessionUI();
    } else {
      startSession();
    }
  }

  function resetSession() {
    state.sessionRunning = false;
    state.sessionSec = 0;
    clearInterval(sessionInterval);
    saveState();
    updateSessionUI();
  }

  // REST MODAL (90s automático ao marcar OK)
  function openRestModal(exerciseName, sec) {
    restRemaining = sec || state.defaultRestSec || 90;
    restPaused = false;
    document.getElementById("restModalExercise").textContent = exerciseName;
    document.getElementById("defaultRestSelect").value = String(state.defaultRestSec || 90);
    document.getElementById("btnPauseRest").textContent = "Pausar";
    updateRestClocks();
    openModal("restModal");

    clearInterval(restInterval);
    restInterval = setInterval(() => {
      if (restPaused) return;
      restRemaining--;
      updateRestClocks();
      if (restRemaining <= 0) {
        clearInterval(restInterval);
        showToast("Descanso concluído! Próxima série.");
        playRestBeep();
        if (navigator.vibrate) navigator.vibrate([180, 90, 180]);
      }
    }, 1000);
  }

  function updateRestClocks() {
    const txt = fmtMMSS(restRemaining);
    document.getElementById("restModalClock").textContent = txt;
    document.getElementById("restQuickClock").textContent = txt;
    document.getElementById("restDefaultInfo").textContent =
      "Padrão automático: " + (state.defaultRestSec || 90) + "s • Próxima série pronta";
  }

  function stopRest() {
    clearInterval(restInterval);
    restRemaining = 0;
    updateRestClocks();
    closeModal("restModal");
  }

  // FINISH WORKOUT & SUMMARY MODAL
  function buildSummaryData(saveToHistory) {
    const day = WORKOUT_DAYS.find(d => d.id === state.workoutDay) || WORKOUT_DAYS[0];
    let doneSets = 0, totalSets = 0, volumeKg = 0, cardioMin = 0;
    const lines = [];

    day.exercises.forEach((ex, exIdx) => {
      const inpKey = "w" + state.week + "_" + day.id + "_" + exIdx;
      const savedInp = state.setInputs[inpKey] || { w: ex.weight, r: ex.reps };
      const wNum = parseFloat(String(savedInp.w).replace(",", ".")) || 0;
      const rNum = parseFloat(String(savedInp.r).replace(",", ".")) || 0;
      let exDone = 0;

      for (let s = 0; s < ex.sets; s++) {
        totalSets++;
        const k = "w" + state.week + "_" + day.id + "_" + exIdx + "_" + s;
        if (state.setChecks[k]) {
          doneSets++;
          exDone++;
          if (ex.isCardio) cardioMin += rNum || 35;
          else volumeKg += wNum * rNum;
        }
      }
      if (exDone > 0) {
        lines.push("• " + ex.name + ": " + exDone + "/" + ex.sets + " (" + savedInp.w + (ex.isCardio ? "" : "kg") + " • " + savedInp.r + ")");
      }
    });

    const durationMin = Math.max(1, Math.round((state.sessionSec || doneSets * 210) / 60));
    const kcalEst = Math.round(((durationMin * 5.2) + (cardioMin * 2.5)) * ((state.weightKg || 67) / 67));
    const now = new Date();
    const entry = {
      date: now.toLocaleDateString("pt-BR"),
      weekdayIdx: (now.getDay() + 6) % 7,
      week: state.week,
      dayId: day.id,
      title: day.title,
      doneSets,
      totalSets,
      durationMin,
      volumeKg: Math.round(volumeKg),
      kcalEst,
      lines
    };

    if (saveToHistory) {
      state.history.push(entry);
      state.sessionRunning = false;
      state.sessionSec = 0;
      clearInterval(sessionInterval);
    }

    const summaryText = [
      "12 Semanas — " + entry.title + " (Sem " + entry.week + ")",
      "Data: " + entry.date + " | Tempo: " + entry.durationMin + " min",
      "Calorias estimadas: ~" + entry.kcalEst + " kcal | Volume: " + entry.volumeKg + " kg",
      "Séries concluídas: " + entry.doneSets + "/" + entry.totalSets,
      "",
      lines.join("\n") || "Nenhuma série marcada."
    ].join("\n");

    state.lastSummary = summaryText;
    saveState();
    return { entry, summaryText };
  }

  function showSummaryModal(entry, summaryText) {
    document.getElementById("summaryTitle").textContent = entry.title;
    document.getElementById("summaryKpis").innerHTML =
      '<div class="sum-tile"><small>Calorias Est.</small><strong>~' + entry.kcalEst + ' kcal</strong></div>' +
      '<div class="sum-tile"><small>Tempo Total</small><strong>' + entry.durationMin + ' min</strong></div>' +
      '<div class="sum-tile"><small>Volume Total</small><strong>' + entry.volumeKg.toLocaleString("pt-BR") + ' kg</strong></div>' +
      '<div class="sum-tile"><small>Séries OK</small><strong>' + entry.doneSets + '/' + entry.totalSets + '</strong></div>';

    const density = (entry.volumeKg / Math.max(1, entry.durationMin)).toFixed(1);
    document.getElementById("summaryHighlights").innerHTML =
      "<strong>Destaques da sessão:</strong> Densidade de <b>" + density + " kg/min</b> • " +
      (entry.doneSets === entry.totalSets ? "100% do plano concluído!" : "Consistência mantida.");
    document.getElementById("summaryText").textContent = summaryText;
    openModal("summaryModal");
  }

  // DIET RENDER
  function renderDiet() {
    const plan = getDayPlan(state.week, state.dietDayIndex);
    const targets = getActiveDietTargets();
    const meals = ensureDayMeals();

    document.getElementById("dietStatusChip").textContent = plan.badge;
    document.getElementById("dietGetText").textContent =
      "GET de referência: " + plan.baseGet.toLocaleString("pt-BR") + " kcal • Metas sincronizadas com a semana selecionada";

    const daysRow = document.getElementById("dietDaysRow");
    daysRow.innerHTML = "";
    for (let i = 0; i < 7; i++) {
      const p = getDayPlan(state.week, i);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "diet-day-pill" + (i === state.dietDayIndex ? " active" : "");
      btn.textContent = "D" + p.dayNum + " (" + p.kcal + ")";
      btn.onclick = () => { state.dietDayIndex = i; saveState(); renderDiet(); };
      daysRow.appendChild(btn);
    }

    let totals = { kcal: 0, p: 0, c: 0, f: 0, fiber: 0, sodium: 0, sugar: 0 };
    Object.values(meals).forEach(list => {
      list.forEach(item => {
        totals.kcal += item.kcal || 0;
        totals.p += item.p || 0;
        totals.c += item.c || 0;
        totals.f += item.f || 0;
        totals.fiber += item.fiber || 0;
        totals.sodium += item.sodium || 0;
        totals.sugar += item.sugar || 0;
      });
    });

    const ratio = Math.min(1, totals.kcal / Math.max(1, targets.kcal));
    const dashOffset = 289 * (1 - ratio);
    document.getElementById("kcalRingFg").style.strokeDashoffset = String(dashOffset);
    document.getElementById("dietConsumedKcal").textContent = String(Math.round(totals.kcal));
    document.getElementById("dietTargetKcal").textContent = targets.kcal.toLocaleString("pt-BR") + " kcal";
    const rem = Math.round(targets.kcal - totals.kcal);
    document.getElementById("dietRemainingKcal").textContent = (rem >= 0 ? rem : 0).toLocaleString("pt-BR") + " kcal";
    document.getElementById("dietStatusLabel").textContent = plan.status;

    document.getElementById("macroBars").innerHTML = [
      { label: "Proteína", val: totals.p, target: targets.protein, color: "#22c55e" },
      { label: "Carboidrato", val: totals.c, target: targets.carb, color: "#38bdf8" },
      { label: "Gordura", val: totals.f, target: targets.fat, color: "#f59e0b" }
    ].map(m => {
      const pct = Math.min(100, Math.round((m.val / Math.max(1, m.target)) * 100));
      return '<div><div class="mbar-top"><span>' + m.label + '</span><strong>' + Math.round(m.val) + 'g / ' + m.target + 'g</strong></div>' +
        '<div class="mbar-track"><div class="mbar-fill" style="width:' + pct + '%;background:' + m.color + '"></div></div></div>';
    }).join("");

    const extraPanel = document.getElementById("extraNutrientsPanel");
    extraPanel.classList.toggle("hidden", !state.extraOpen);
    document.getElementById("btnToggleExtraNutrients").textContent = state.extraOpen
      ? "▴ Ocultar nutrientes extras"
      : "▾ Ver nutrientes extras (Fibras, Sódio...)";
    extraPanel.innerHTML =
      '<div class="extra-box"><small>Fibras</small><strong>' + totals.fiber.toFixed(1) + 'g / ' + targets.fiber + 'g</strong></div>' +
      '<div class="extra-box"><small>Sódio</small><strong>' + Math.round(totals.sodium) + 'mg / ' + targets.sodium + 'mg</strong></div>' +
      '<div class="extra-box"><small>Açúcares</small><strong>' + totals.sugar.toFixed(1) + 'g / 30g</strong></div>' +
      '<div class="extra-box"><small>Meta Água</small><strong>' + ((targets.water || 3000) / 1000).toFixed(1) + 'L</strong></div>';

    // Water
    const waterMl = state.waterByDay[getMealKey()] || 0;
    const waterGoal = targets.water || 3000;
    const wPct = Math.min(100, Math.round((waterMl / Math.max(1, waterGoal)) * 100));
    document.getElementById("waterSummaryText").textContent = waterMl.toLocaleString("pt-BR") + " / " + waterGoal.toLocaleString("pt-BR") + " ml (" + wPct + "%)";
    document.getElementById("waterProgressBar").style.width = wPct + "%";

    // Meals
    const mealsContainer = document.getElementById("mealsContainer");
    mealsContainer.innerHTML = "";
    Object.keys(meals).forEach(mealName => {
      const items = meals[mealName];
      const mealKcal = items.reduce((a, b) => a + (b.kcal || 0), 0);
      const card = document.createElement("div");
      card.className = "meal-card";
      card.innerHTML =
        '<div class="meal-head">' +
          '<div><strong>' + mealName + '</strong><small>' + Math.round(mealKcal) + ' kcal</small></div>' +
          '<div class="meal-actions">' +
            '<button type="button" class="btn-mini-purple">✨ Sugerir</button>' +
            '<button type="button" class="btn-mini-green">+ Add</button>' +
          '</div>' +
        '</div>' +
        (items.length
          ? items.map((it, idx) =>
              '<div class="meal-item"><div><strong>' + it.name + '</strong><small>P: ' + it.p + 'g • C: ' + it.c + 'g • G: ' + it.f + 'g</small></div>' +
              '<div><strong style="color:#4ade80">' + Math.round(it.kcal) + ' kcal</strong> <button type="button" class="del-item" data-idx="' + idx + '">✕</button></div></div>'
            ).join("")
          : '<p class="section-hint">Nenhum item adicionado ainda.</p>');

      card.querySelector(".btn-mini-purple").onclick = () => {
        activeSuggestTab = mealName.startsWith("Café") ? "Café" : mealName.split(" ")[0];
        openSuggestModal();
      };
      card.querySelector(".btn-mini-green").onclick = () => {
        document.getElementById("foodMealSelect").value = mealName;
        openFoodModal();
      };
      card.querySelectorAll(".del-item").forEach(btn => {
        btn.onclick = () => {
          items.splice(Number(btn.dataset.idx), 1);
          saveState();
          renderDiet();
        };
      });
      mealsContainer.appendChild(card);
    });
  }

  // PROGRESS RENDER
  function renderProgress() {
    const targets = getActiveDietTargets();
    const waterMl = state.waterByDay[getMealKey()] || 0;
    document.getElementById("progSavedCount").textContent = String(state.history.length);
    document.getElementById("progAvgIntake").textContent = String(targets.kcal);
    document.getElementById("progProteinTarget").textContent = targets.protein + "g";
    document.getElementById("progWaterToday").textContent = (waterMl / 1000).toFixed(2) + "L";

    const s = (state.week - 1) * 7 + 1;
    document.getElementById("progWeekNum").textContent = String(state.week);
    document.getElementById("progWeekRange").textContent = "Dias " + s + "–" + (s + 6);

    const planBars = document.getElementById("planBarsChart");
    planBars.innerHTML = "";
    for (let i = 0; i < 7; i++) {
      const p = getDayPlan(state.week, i);
      const h = Math.max(18, Math.round((p.kcal / 2000) * 100));
      const color = p.mode === "refeed" ? "#f59e0b" : (p.mode === "deficit" ? "#22c55e" : "#38bdf8");
      const col = document.createElement("div");
      col.className = "pbar-col";
      col.innerHTML = '<span>' + p.kcal + '</span><div class="pbar-fill" style="height:' + h + '%;background:' + color + '"></div><small>D' + p.dayNum + '</small>';
      col.onclick = () => {
        document.getElementById("planChartInspect").textContent = "Dia " + p.dayNum + ": " + p.kcal + " kcal • " + p.status;
      };
      planBars.appendChild(col);
    }

    const weekKcal = [0, 0, 0, 0, 0, 0, 0];
    state.history.forEach(h => {
      const idx = typeof h.weekdayIdx === "number" ? h.weekdayIdx : 0;
      weekKcal[idx] += h.kcalEst || 0;
    });
    const labels = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
    const gymBars = document.getElementById("gymWeekBarsChart");
    gymBars.innerHTML = labels.map((lbl, i) => {
      const val = weekKcal[i];
      const h = Math.max(8, Math.min(100, Math.round((val / 500) * 100)));
      return '<div class="gbar-col"><span>' + val + '</span><div class="gbar-fill" style="height:' + h + '%"></div><small>' + lbl + '</small></div>';
    }).join("");

    const histEl = document.getElementById("historyContainer");
    if (!state.history.length) {
      histEl.innerHTML = '<p class="section-hint">Nenhum treino finalizado ainda. Vá na aba Treino e clique em Finalizar &amp; Salvar Treino.</p>';
    } else {
      histEl.innerHTML = state.history.slice().reverse().map(h =>
        '<div class="hist-row"><div><strong>' + h.title + '</strong><small>' + h.date + ' • Sem ' + h.week + ' • ' + h.durationMin + ' min • ' + h.volumeKg + ' kg</small></div><strong style="color:#4ade80">~' + h.kcalEst + ' kcal</strong></div>'
      ).join("");
    }
  }

  // MODALS
  function openModal(id) { document.getElementById(id).classList.add("open"); }
  function closeModal(id) { document.getElementById(id).classList.remove("open"); }

  function openWeekPicker() {
    const list = document.getElementById("weekPickerList");
    list.innerHTML = "";
    for (let w = 1; w <= 12; w++) {
      const s = (w - 1) * 7 + 1;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "week-opt" + (w === state.week ? " active" : "");
      btn.textContent = "Sem " + w + " (" + s + "–" + (s + 6) + ")";
      btn.onclick = () => {
        state.week = w;
        saveState();
        closeModal("weekModal");
        renderTopBar();
        renderWorkout();
        renderDiet();
        renderProgress();
      };
      list.appendChild(btn);
    }
    openModal("weekModal");
  }

  function openFoodModal() {
    const inp = document.getElementById("foodFilterInput");
    inp.value = "";
    renderFoodList("");
    openModal("foodModal");
  }

  function renderFoodList(q) {
    const term = q.trim().toLowerCase();
    const list = document.getElementById("foodModalList");
    const mealName = document.getElementById("foodMealSelect").value;
    const items = FOOD_DB.filter(f => !term || f.name.toLowerCase().includes(term));
    list.innerHTML = items.map((f, i) =>
      '<div class="food-row"><div><strong>' + f.name + '</strong><small>' + f.kcal + ' kcal • P:' + f.p + 'g C:' + f.c + 'g G:' + f.f + 'g</small></div>' +
      '<button type="button" class="btn-mini-green" data-i="' + i + '">+ Add</button></div>'
    ).join("");
    list.querySelectorAll("button").forEach(btn => {
      btn.onclick = () => {
        const chosen = items[Number(btn.dataset.i)];
        const meals = ensureDayMeals();
        meals[mealName].push(Object.assign({}, chosen));
        saveState();
        renderDiet();
        showToast("Adicionado em " + mealName);
      };
    });
  }

  function openSuggestModal() {
    const tabsEl = document.getElementById("suggestTabs");
    tabsEl.innerHTML = "";
    Object.keys(SUGGESTIONS).forEach(k => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sug-tab" + (k === activeSuggestTab ? " active" : "");
      btn.textContent = k;
      btn.onclick = () => { activeSuggestTab = k; openSuggestModal(); };
      tabsEl.appendChild(btn);
    });
    const sug = SUGGESTIONS[activeSuggestTab] || SUGGESTIONS["Almoço"];
    const totalKcal = sug.items.reduce((a, b) => a + b.kcal, 0);
    document.getElementById("suggestCardBody").innerHTML =
      '<strong>' + sug.title + '</strong>' +
      sug.items.map(it => '<div class="suggest-line"><span>' + it.name + '</span><strong style="color:#4ade80">' + it.kcal + ' kcal</strong></div>').join("") +
      '<div class="suggest-line"><span>Total estimado</span><strong>' + totalKcal + ' kcal</strong></div>' +
      '<button type="button" class="btn-green full-w" id="btnApplySuggestion">Adicionar esta Sugestão</button>';
    document.getElementById("btnApplySuggestion").onclick = () => {
      const meals = ensureDayMeals();
      const targetMeal = activeSuggestTab === "Café" ? "Café da Manhã" : activeSuggestTab;
      sug.items.forEach(it => meals[targetMeal].push(Object.assign({}, it)));
      saveState();
      closeModal("suggestModal");
      renderDiet();
      showToast("Sugestão adicionada em " + targetMeal);
    };
    openModal("suggestModal");
  }

  function renderPhotoDraft() {
    const el = document.getElementById("photoItemsList");
    let total = 0;
    el.innerHTML = photoDraft.map((item, idx) => {
      const kcal = Math.round((item.grams / 100) * item.kcalPer100);
      total += kcal;
      return '<div class="photo-item"><div><strong>' + item.name + '</strong><br><small>' + item.grams + 'g • ' + kcal + ' kcal</small></div>' +
        '<div class="qty-ctrl"><button type="button" data-d="-30" data-i="' + idx + '">-</button><button type="button" data-d="30" data-i="' + idx + '">+</button></div></div>';
    }).join("");
    document.getElementById("photoTotalKcal").textContent = total + " kcal";
    el.querySelectorAll("button").forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.i);
        const delta = Number(btn.dataset.d);
        photoDraft[idx].grams = Math.max(30, photoDraft[idx].grams + delta);
        renderPhotoDraft();
      };
    });
  }

  function bindEvents() {
    document.querySelectorAll(".nav-btn").forEach(btn => btn.onclick = () => switchTab(btn.dataset.tab));
    document.querySelectorAll("[data-close]").forEach(btn => btn.onclick = () => closeModal(btn.dataset.close));
    document.querySelectorAll(".modal-backdrop").forEach(bg => {
      bg.onclick = e => { if (e.target === bg) closeModal(bg.id); };
    });

    document.getElementById("btnWeekPicker").onclick = openWeekPicker;
    document.getElementById("btnSessionToggle").onclick = toggleSession;
    document.getElementById("btnSessionReset").onclick = resetSession;

    document.querySelectorAll(".preset-btn[data-sec]").forEach(btn => {
      btn.onclick = () => {
        const sec = Number(btn.dataset.sec);
        document.querySelectorAll(".preset-btn[data-sec]").forEach(b => b.classList.toggle("active", Number(b.dataset.sec) === sec));
        const day = WORKOUT_DAYS.find(d => d.id === state.workoutDay) || WORKOUT_DAYS[0];
        openRestModal(day.title, sec);
      };
    });
    document.getElementById("btnSetDefaultRest").onclick = () => {
      state.defaultRestSec = restRemaining || 90;
      saveState();
      updateRestClocks();
      showToast("Padrão de descanso salvo: " + state.defaultRestSec + "s");
    };
    document.getElementById("btnQuickStopRest").onclick = stopRest;

    document.getElementById("btnRestMinus15").onclick = () => { restRemaining = Math.max(5, restRemaining - 15); updateRestClocks(); };
    document.getElementById("btnRestPlus15").onclick = () => { restRemaining += 15; updateRestClocks(); };
    document.getElementById("btnRestPlus30").onclick = () => { restRemaining += 30; updateRestClocks(); };
    document.getElementById("defaultRestSelect").onchange = e => {
      state.defaultRestSec = Number(e.target.value);
      restRemaining = state.defaultRestSec;
      saveState();
      updateRestClocks();
    };
    document.getElementById("btnSkipRest").onclick = stopRest;
    document.getElementById("btnPauseRest").onclick = () => {
      restPaused = !restPaused;
      document.getElementById("btnPauseRest").textContent = restPaused ? "Continuar" : "Pausar";
    };

    document.getElementById("btnQuickSummary").onclick = () => {
      const { entry, summaryText } = buildSummaryData(false);
      showSummaryModal(entry, summaryText);
    };
    document.getElementById("btnFinishWorkout").onclick = () => {
      const { entry, summaryText } = buildSummaryData(true);
      renderWorkout();
      showSummaryModal(entry, summaryText);
      showToast("Treino salvo no histórico da aba Progresso!");
    };
    document.getElementById("btnCopySummary").onclick = () => {
      if (navigator.clipboard && state.lastSummary) {
        navigator.clipboard.writeText(state.lastSummary).then(() => showToast("Resumo copiado!"));
      }
    };

    // Diet
    document.getElementById("btnToggleExtraNutrients").onclick = () => {
      state.extraOpen = !state.extraOpen;
      saveState();
      renderDiet();
    };
    document.getElementById("btnOpenMacrosModal").onclick = () => {
      const t = getActiveDietTargets();
      document.getElementById("mKcal").value = t.kcal;
      document.getElementById("mProt").value = t.protein;
      document.getElementById("mCarb").value = t.carb;
      document.getElementById("mFat").value = t.fat;
      document.getElementById("mWater").value = t.water || 3000;
      document.getElementById("mFiber").value = t.fiber || 28;
      document.getElementById("mSodium").value = t.sodium || 2000;
      openModal("macrosModal");
    };
    document.getElementById("macrosForm").onsubmit = e => {
      e.preventDefault();
      state.customTargets = {
        kcal: Number(document.getElementById("mKcal").value),
        protein: Number(document.getElementById("mProt").value),
        carb: Number(document.getElementById("mCarb").value),
        fat: Number(document.getElementById("mFat").value),
        water: Number(document.getElementById("mWater").value),
        fiber: Number(document.getElementById("mFiber").value),
        sodium: Number(document.getElementById("mSodium").value)
      };
      saveState();
      closeModal("macrosModal");
      renderDiet();
      showToast("Metas salvas!");
    };
    document.getElementById("btnResetMacros").onclick = () => {
      state.customTargets = null;
      saveState();
      closeModal("macrosModal");
      renderDiet();
      showToast("Plano semanal restaurado.");
    };

    document.querySelectorAll(".btn-water").forEach(btn => {
      btn.onclick = () => {
        const delta = Number(btn.dataset.water);
        const key = getMealKey();
        state.waterByDay[key] = Math.max(0, (state.waterByDay[key] || 0) + delta);
        saveState();
        renderDiet();
      };
    });

    document.getElementById("btnOpenFoodModal").onclick = openFoodModal;
    document.getElementById("foodFilterInput").oninput = e => renderFoodList(e.target.value);
    document.getElementById("btnOpenSuggestModal").onclick = openSuggestModal;
    document.getElementById("btnOpenPhotoModal").onclick = () => { renderPhotoDraft(); openModal("photoModal"); };
    document.getElementById("photoFileInput").onchange = e => {
      const f = e.target.files && e.target.files[0];
      if (f) document.getElementById("photoDropLabel").textContent = "Foto selecionada: " + f.name;
    };
    document.getElementById("btnAddPhotoMeal").onclick = () => {
      const mealName = document.getElementById("photoMealSelect").value;
      const meals = ensureDayMeals();
      photoDraft.forEach(item => {
        const ratio = item.grams / 100;
        meals[mealName].push({
          name: item.name + " (" + item.grams + "g)",
          kcal: Math.round(item.kcalPer100 * ratio),
          p: Number((item.p * ratio).toFixed(1)),
          c: Number((item.c * ratio).toFixed(1)),
          f: Number((item.f * ratio).toFixed(1)),
          fiber: 1,
          sodium: 60,
          sugar: 1
        });
      });
      saveState();
      closeModal("photoModal");
      renderDiet();
      showToast("Prato adicionado em " + mealName);
    };

    // Settings
    document.getElementById("btnOpenSettings").onclick = () => {
      document.getElementById("cfgWeight").value = state.weightKg || 67;
      document.getElementById("cfgRest").value = state.defaultRestSec || 90;
      document.getElementById("cfgSound").checked = state.soundEnabled !== false;
      openModal("settingsModal");
    };
    document.getElementById("btnSaveSettings").onclick = () => {
      state.weightKg = Number(document.getElementById("cfgWeight").value) || 67;
      state.defaultRestSec = Math.max(15, Math.min(300, Number(document.getElementById("cfgRest").value) || 90));
      state.soundEnabled = !!document.getElementById("cfgSound").checked;
      saveState();
      closeModal("settingsModal");
      updateRestClocks();
      renderWorkout();
      renderDiet();
      showToast("Configurações salvas!");
    };
    document.getElementById("btnExportData").onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "12-semanas-backup.json";
      a.click();
    };
    document.getElementById("btnClearHistory").onclick = () => {
      state.history = [];
      saveState();
      renderProgress();
      showToast("Histórico limpo.");
    };
  }

  bindEvents();
  renderTopBar();
  renderWorkout();
  renderDiet();
  renderProgress();
  switchTab(state.tab || "treino");
  updateRestClocks();
})();
