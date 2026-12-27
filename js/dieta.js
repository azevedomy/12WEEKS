(function () {
  function calcGetFemale(weightKg, heightCm, age, factor) {
    if (factor === undefined) factor = 1.18;
    const tmb = 655.09 + (9.563 * weightKg) + (1.85 * heightCm) - (4.676 * age);
    return Math.round(tmb * factor);
  }

  function generateDietPlan(weightKg) {
    const w = weightKg || 67;
    const getPhase1 = calcGetFemale(w, 153, 34, 1.18);
    const protein = Math.round(w * 2.0);
    const fat = Math.max(30, Math.round(w * 0.65));

    const weekRules = {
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

    const days = [];
    for (let d = 1; d <= 84; d++) {
      const week = Math.ceil(d / 7);
      const idx = (d - 1) % 7;
      const delta = weekRules[week][idx];
      const kcal = getPhase1 + delta;
      let type = "def", label = delta + " kcal", desc = "GET " + getPhase1 + " kcal (" + delta + ")";
      if (delta >= 100) { type = "maint"; label = "Refeed +100"; desc = "Refeed (+100 sobre " + getPhase1 + ")"; }
      else if (delta === 0) { type = "maint"; label = "Manutenção"; desc = "0 kcal de déficit (" + getPhase1 + ")"; }
      else if (delta <= -500) { type = "high"; label = "Cut -500"; }
      const carb = Math.max(40, Math.round((kcal - (protein * 4 + fat * 9)) / 4));
      days.push({
        day: d, week: week, type: type, label: label, kcal: kcal, protein: protein, carb: carb, fat: fat, desc: desc,
        meals: [
          { title: "Café da Manhã", kcal: Math.round(kcal * 0.22), items: ["Pão de forma + ovos + café sem açúcar"] },
          { title: "Almoço", kcal: Math.round(kcal * 0.34), items: ["Frango/carne + arroz/batata-doce + feijão/lentilha + salada"] },
          { title: "Lanche da Tarde", kcal: Math.round(kcal * 0.18), items: ["Frango desfiado ou iogurte/leite"] },
          { title: "Jantar", kcal: Math.round(kcal * 0.26), items: ["Proteína (baby bife máx. 100g) + legumes/salada"] }
        ]
      });
    }
    return days;
  }

  function formatBalanceBox(label, consumed, target, unit) {
    const diff = target - consumed;
    const over = diff < 0;
    const statusText = over
      ? ("+" + Math.abs(diff).toFixed(unit === "kcal" ? 0 : 1) + unit + " acima")
      : ("Faltam " + diff.toFixed(unit === "kcal" ? 0 : 1) + unit);
    const statusClass = over ? "over-text" : (diff === 0 ? "ok-text" : "warn-text");
    return '<div class="bal-box' + (over ? " over" : "") + '">' +
      '<div class="b-label">' + label + '</div>' +
      '<div class="b-main">' + consumed.toFixed(unit === "kcal" ? 0 : 1) + ' / ' + target + unit + '</div>' +
      '<div class="b-sub ' + statusClass + '">' + statusText + '</div></div>';
  }

  window.populateFoodSelect = function () {
    const sel = document.getElementById("foodSelect");
    sel.innerHTML = "";
    window.FOOD_DB.forEach(function (item) {
      const opt = document.createElement("option");
      opt.value = item.id;
      opt.textContent = item.name + " (" + item.kcal + " kcal/" + item.base + item.unit + ")";
      sel.appendChild(opt);
    });
    window.syncFoodQtyLabel();
  };

  window.syncFoodQtyLabel = function () {
    const id = document.getElementById("foodSelect").value;
    const item = window.FOOD_DB.find(function (f) { return f.id === id; }) || window.FOOD_DB[0];
    document.getElementById("foodQtyLabel").textContent = item.unit === "un" ? "Unidades" : (item.unit === "ml" ? "Volume (ml)" : "Gramas (g)");
    document.getElementById("foodQty").value = item.unit === "un" ? "1" : "100";
  };

  window.renderDietWeek = function () {
    const state = window.state;
    const plan = generateDietPlan(parseFloat(state.checkin.weight) || 67);
    const w = state.currentWeek;
    document.getElementById("weekTitle").textContent = "Semana " + w + " de 12";
    document.getElementById("weekPhase").textContent = "Protocolo 12 Semanas";
    const startDay = (w - 1) * 7 + 1;
    const grid = document.getElementById("daysGrid");
    grid.innerHTML = "";
    plan.slice(startDay - 1, startDay + 6).forEach(function (d) {
      const tile = document.createElement("div");
      tile.className = "day-tile" + (d.day === state.selectedDay ? " selected" : "") + (state.dietDone[d.day] ? " done" : "");
      tile.innerHTML = '<div class="d-num">Dia ' + d.day + '</div><div class="d-kcal">' + d.kcal + '</div><div class="d-tag ' + d.type + '">' + d.label + '</div>';
      tile.addEventListener("click", function () {
        state.selectedDay = d.day;
        window.saveState();
        window.renderDietWeek();
        window.renderDayDetail();
      });
      grid.appendChild(tile);
    });
  };

  window.renderDayDetail = function () {
    const state = window.state;
    const plan = generateDietPlan(parseFloat(state.checkin.weight) || 67);
    const d = plan[state.selectedDay - 1];
    document.getElementById("detailTitle").textContent = "Dia " + d.day + " — Semana " + d.week;
    document.getElementById("detailSubtitle").textContent = d.desc;
    const badge = document.getElementById("detailBadge");
    badge.textContent = d.label;
    badge.className = "badge " + (d.type === "maint" ? "badge-maint" : d.type === "high" ? "badge-highdef" : "badge-def");

    const logs = state.foodLogs[d.day] || [];
    const sum = logs.reduce(function (acc, item) {
      acc.kcal += item.kcal; acc.p += item.p; acc.c += item.c; acc.f += item.f;
      return acc;
    }, { kcal: 0, p: 0, c: 0, f: 0 });

    document.getElementById("balanceGrid").innerHTML =
      formatBalanceBox("Calorias", sum.kcal, d.kcal, "kcal") +
      formatBalanceBox("Proteína", sum.p, d.protein, "g") +
      formatBalanceBox("Carbo", sum.c, d.carb, "g") +
      formatBalanceBox("Gordura", sum.f, d.fat, "g");

    const logsContainer = document.getElementById("dayFoodLogs");
    logsContainer.innerHTML = "";
    logs.forEach(function (entry, idx) {
      const row = document.createElement("div");
      row.className = "log-item";
      row.innerHTML = '<div><strong>' + entry.name + ' (' + entry.qty + entry.unit + ')</strong><span>' + Math.round(entry.kcal) + ' kcal • P ' + entry.p.toFixed(1) + 'g • C ' + entry.c.toFixed(1) + 'g • G ' + entry.f.toFixed(1) + 'g</span></div>';
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn-small danger";
      delBtn.textContent = "✕";
      delBtn.addEventListener("click", function () {
        logs.splice(idx, 1);
        state.foodLogs[d.day] = logs;
        window.saveState();
        window.renderDayDetail();
      });
      row.appendChild(delBtn);
      logsContainer.appendChild(row);
    });

    const mealList = document.getElementById("mealList");
    mealList.innerHTML = "";
    d.meals.forEach(function (m) {
      mealList.innerHTML += '<div class="meal-card"><div class="meal-top"><span>' + m.title + '</span><span class="meal-kcal">~' + m.kcal + ' kcal</span></div><ul class="meal-items"><li>• ' + m.items[0] + '</li></ul></div>';
    });

    document.getElementById("dayNotes").value = state.dayNotes[d.day] || "";
    document.getElementById("btnToggleDayDone").textContent = state.dietDone[d.day] ? "✓ Dia Concluído (clique para desfazer)" : "Marcar Dia como Concluído";
  };

  // === BUSCA LOCAL + API OPENFOODFACTS ===
  function addSearchedFoodToDay(item, qtyGrams) {
    const state = window.state;
    const day = state.selectedDay;
    if (!state.foodLogs[day]) state.foodLogs[day] = [];

    const qty = qtyGrams > 0 ? qtyGrams : 100;
    const factor = qty / (item.base || 100);
    state.foodLogs[day].push({
      id: item.id || "api_" + Date.now(),
      name: item.name,
      qty: qty,
      unit: item.unit || "g",
      kcal: (item.kcal || 0) * factor,
      p: (item.p || 0) * factor,
      c: (item.c || 0) * factor,
      f: (item.f || 0) * factor
    });

    if (typeof window.saveState === "function") window.saveState();
    if (typeof window.renderDayDetail === "function") window.renderDayDetail();
  }

  async function searchFoods() {
    const input = document.getElementById("foodSearchInput");
    const statusEl = document.getElementById("foodSearchStatus");
    const resultsEl = document.getElementById("foodSearchResults");
    const qtyInput = document.getElementById("foodQty");
    if (!input || !statusEl || !resultsEl) return;

    const query = input.value.trim();
    if (query.length < 2) {
      statusEl.textContent = "Digite pelo menos 2 letras para buscar.";
      resultsEl.innerHTML = "";
      return;
    }

    const qLower = query.toLowerCase();
    const localList = Array.isArray(window.FOOD_DB) ? window.FOOD_DB : [];
    const localMatches = localList
      .filter(function (f) {
        return (f.name || "").toLowerCase().includes(qLower);
      })
      .slice(0, 6)
      .map(function (f) {
        return {
          source: "local",
          id: f.id,
          name: f.name,
          unit: f.unit || "g",
          base: f.base || 100,
          kcal: f.kcal || 0,
          p: f.p || 0,
          c: f.c || 0,
          f: f.f || 0
        };
      });

    statusEl.textContent = "Buscando no banco local e na internet...";
    resultsEl.innerHTML = "";

    let apiMatches = [];
    try {
      const url =
        "https://world.openfoodfacts.org/cgi/search.pl?search_terms=" +
        encodeURIComponent(query) +
        "&search_simple=1&action=process&json=1&page_size=6&fields=product_name,nutriments";
      const resp = await fetch(url);
      if (resp.ok) {
        const data = await resp.json();
        apiMatches = (data.products || [])
          .filter(function (p) {
            return p.product_name && p.nutriments && p.nutriments["energy-kcal_100g"] != null;
          })
          .map(function (p) {
            const n = p.nutriments;
            return {
              source: "api",
              id: "off_" + Date.now() + "_" + Math.floor(Math.random() * 10000),
              name: p.product_name.trim(),
              unit: "g",
              base: 100,
              kcal: Math.round(Number(n["energy-kcal_100g"]) || 0),
              p: Number((Number(n["proteins_100g"]) || 0).toFixed(1)),
              c: Number((Number(n["carbohydrates_100g"]) || 0).toFixed(1)),
              f: Number((Number(n["fat_100g"]) || 0).toFixed(1))
            };
          });
      }
    } catch (err) {
      statusEl.textContent = "Sem conexão com a API agora — mostrando apenas itens locais.";
    }

    const combined = localMatches.concat(apiMatches);
    if (combined.length === 0) {
      statusEl.textContent = 'Nenhum item encontrado para "' + query + '".';
      return;
    }

    statusEl.textContent =
      combined.length + " resultado(s) — clique em + Usar para lançar no dia.";

    resultsEl.innerHTML = "";
    combined.forEach(function (item) {
      const row = document.createElement("div");
      row.className = "search-result-item";

      const badge = item.source === "api"
        ? '<span class="search-badge api">Web</span>'
        : '<span class="search-badge">Local</span>';

      const info = document.createElement("div");
      info.className = "search-result-info";
      info.innerHTML =
        "<strong>" + item.name + badge + "</strong>" +
        "<span>" + Math.round(item.kcal) + " kcal/" + item.base + item.unit + " • P " + item.p + "g • C " + item.c + "g • G " + item.f + "g</span>";

      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = "btn-small";
      addBtn.textContent = "+ Usar";
      addBtn.addEventListener("click", function () {
        const qty = parseFloat(qtyInput && qtyInput.value ? qtyInput.value : "100") || 100;
        addSearchedFoodToDay(item, qty);
        statusEl.textContent = 'Adicionado "' + item.name + '" (' + qty + (item.unit || "g") + ") ao dia.";
      });

      row.appendChild(info);
      row.appendChild(addBtn);
      resultsEl.appendChild(row);
    });
  }

  window.initFoodSearch = function () {
    const btnSearch = document.getElementById("btnSearchFood");
    const inputSearch = document.getElementById("foodSearchInput");
    if (btnSearch && !btnSearch.dataset.bound) {
      btnSearch.dataset.bound = "1";
      btnSearch.addEventListener("click", searchFoods);
    }
    if (inputSearch && !inputSearch.dataset.bound) {
      inputSearch.dataset.bound = "1";
      inputSearch.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          searchFoods();
        }
      });
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", window.initFoodSearch);
  } else {
    window.initFoodSearch();
  }

})();
