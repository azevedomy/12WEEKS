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
    if (!sel) return;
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
    const sel = document.getElementById("foodSelect");
    if (!sel) return;
    const id = sel.value;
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

      const infoDiv = document.createElement("div");
      infoDiv.innerHTML =
        '<strong>' + entry.name + ' (' + entry.qty + entry.unit + ')</strong>' +
        '<span>' + Math.round(entry.kcal) + ' kcal • P ' + entry.p.toFixed(1) + 'g • C ' + entry.c.toFixed(1) + 'g • G ' + entry.f.toFixed(1) + 'g</span>';

      const btnGroup = document.createElement("div");
      btnGroup.style.cssText = "display: flex; gap: 6px; align-items: center;";

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "btn-small";
      editBtn.title = "Editar quantidade";
      editBtn.textContent = "✎";
      editBtn.addEventListener("click", function () {
        const existingPanel = logsContainer.querySelector(".search-confirm-panel");
        if (existingPanel) existingPanel.remove();

        const oldQty = entry.qty > 0 ? entry.qty : 100;
        const unitLabel = entry.unit || "g";
        const kcalPerUnit = entry.kcal / oldQty;
        const pPerUnit = entry.p / oldQty;
        const cPerUnit = entry.c / oldQty;
        const fPerUnit = entry.f / oldQty;

        const panel = document.createElement("div");
        panel.className = "search-confirm-panel";
        panel.style.cssText =
          "background: var(--surface); border: 1px solid var(--accent-blue, #3b82f6); border-radius: 10px; padding: 10px; margin-top: 6px; display: flex; flex-direction: column; gap: 8px;";

        const title = document.createElement("div");
        title.style.cssText = "font-size: 0.82rem; font-weight: 700; color: var(--text);";
        title.textContent = "Editar quantidade — " + entry.name;

        const controls = document.createElement("div");
        controls.style.cssText = "display: flex; align-items: center; gap: 8px;";

        const label = document.createElement("label");
        label.style.cssText = "font-size: 0.78rem; color: var(--text-muted); white-space: nowrap;";
        label.textContent = "Quantidade (" + unitLabel + "):";

        const adjInput = document.createElement("input");
        adjInput.type = "number";
        adjInput.min = "1";
        adjInput.step = "1";
        adjInput.value = String(oldQty);
        adjInput.style.cssText =
          "width: 90px; background: var(--bg); border: 1px solid var(--border); color: var(--text); padding: 6px 8px; border-radius: 8px; font-size: 0.85rem;";

        controls.appendChild(label);
        controls.appendChild(adjInput);

        const preview = document.createElement("div");
        preview.style.cssText = "font-size: 0.78rem; color: var(--text-muted);";

        function updatePreview() {
          const q = parseFloat(adjInput.value) || 0;
          preview.textContent =
            "Novo total: " + Math.round(kcalPerUnit * q) + " kcal • P " +
            (pPerUnit * q).toFixed(1) + "g • C " + (cPerUnit * q).toFixed(1) +
            "g • G " + (fPerUnit * q).toFixed(1) + "g";
        }
        updatePreview();
        adjInput.addEventListener("input", updatePreview);

        const actions = document.createElement("div");
        actions.style.cssText = "display: flex; gap: 8px; justify-content: flex-end;";

        const cancelBtn = document.createElement("button");
        cancelBtn.type = "button";
        cancelBtn.className = "btn-small";
        cancelBtn.textContent = "Cancelar";
        cancelBtn.addEventListener("click", function () {
          panel.remove();
        });

        const saveBtn = document.createElement("button");
        saveBtn.type = "button";
        saveBtn.className = "btn-primary";
        saveBtn.style.cssText = "padding: 6px 12px; font-size: 0.8rem;";
        saveBtn.textContent = "✓ Salvar";
        saveBtn.addEventListener("click", function () {
          const newQty = parseFloat(adjInput.value);
          if (!newQty || newQty <= 0) return;
          logs[idx] = {
            id: entry.id,
            name: entry.name,
            qty: newQty,
            unit: unitLabel,
            kcal: Math.round(kcalPerUnit * newQty),
            p: Number((pPerUnit * newQty).toFixed(1)),
            c: Number((cPerUnit * newQty).toFixed(1)),
            f: Number((fPerUnit * newQty).toFixed(1))
          };
          state.foodLogs[d.day] = logs;
          window.saveState();
          window.renderDayDetail();
        });

        actions.appendChild(cancelBtn);
        actions.appendChild(saveBtn);

        panel.appendChild(title);
        panel.appendChild(controls);
        panel.appendChild(preview);
        panel.appendChild(actions);

        row.insertAdjacentElement("afterend", panel);
        adjInput.focus();
        adjInput.select();
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn-small danger";
      delBtn.title = "Remover item";
      delBtn.textContent = "✕";
      delBtn.addEventListener("click", function () {
        logs.splice(idx, 1);
        state.foodLogs[d.day] = logs;
        window.saveState();
        window.renderDayDetail();
      });

      btnGroup.appendChild(editBtn);
      btnGroup.appendChild(delBtn);

      row.appendChild(infoDiv);
      row.appendChild(btnGroup);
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

  // === BUSCA LOCAL + API OPENFOODFACTS COM DEBOUNCE E AJUSTE DE PESO ===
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
      kcal: Math.round((item.kcal || 0) * factor),
      p: Number(((item.p || 0) * factor).toFixed(1)),
      c: Number(((item.c || 0) * factor).toFixed(1)),
      f: Number(((item.f || 0) * factor).toFixed(1))
    });

    if (typeof window.saveState === "function") window.saveState();
    if (typeof window.renderDayDetail === "function") window.renderDayDetail();
  }

  async function searchFoods(queryOrSignal) {
    const input = document.getElementById("foodSearchInput");
    const statusEl = document.getElementById("foodSearchStatus");
    const resultsEl = document.getElementById("foodSearchResults");
    const qtyInput = document.getElementById("foodQty");
    if (!input || !statusEl || !resultsEl) return;

    const query = (typeof queryOrSignal === "object" && queryOrSignal !== null)
      ? input.value.trim()
      : (queryOrSignal || input.value).trim();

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

      const fetchOpts = (typeof queryOrSignal === "object" && queryOrSignal !== null && queryOrSignal.signal)
        ? { signal: queryOrSignal.signal }
        : {};

      const resp = await fetch(url, fetchOpts);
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
      if (err && err.name === "AbortError") {
        return;
      }
      statusEl.textContent = "Sem conexão com a API agora — mostrando apenas itens locais.";
    }

    const combined = localMatches.concat(apiMatches);
    if (combined.length === 0) {
      statusEl.textContent = 'Nenhum item encontrado para "' + query + '".';
      return;
    }

    statusEl.textContent =
      combined.length + " resultado(s) — clique em + Usar para ajustar o peso e confirmar.";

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
        const existingPanel = resultsEl.querySelector(".search-confirm-panel");
        if (existingPanel) existingPanel.remove();

        const baseQty = item.base || 100;
        const unitLabel = item.unit || "g";

        const panel = document.createElement("div");
        panel.className = "search-confirm-panel";
        panel.style.cssText =
          "background: var(--surface); border: 1px solid var(--accent-blue, #3b82f6); border-radius: 10px; padding: 10px; margin-top: 6px; display: flex; flex-direction: column; gap: 8px;";

        const title = document.createElement("div");
        title.style.cssText = "font-size: 0.82rem; font-weight: 700; color: var(--text);";
        title.textContent = "Ajustar quantidade — " + item.name;

        const controls = document.createElement("div");
        controls.style.cssText = "display: flex; align-items: center; gap: 8px;";

        const label = document.createElement("label");
        label.style.cssText = "font-size: 0.78rem; color: var(--text-muted); white-space: nowrap;";
        label.textContent = "Quantidade (" + unitLabel + "):";

        const adjInput = document.createElement("input");
        adjInput.type = "number";
        adjInput.min = "1";
        adjInput.step = "1";
        adjInput.value = String(parseFloat(qtyInput && qtyInput.value ? qtyInput.value : String(baseQty)) || baseQty);
        adjInput.style.cssText =
          "width: 90px; background: var(--bg); border: 1px solid var(--border); color: var(--text); padding: 6px 8px; border-radius: 8px; font-size: 0.85rem;";

        controls.appendChild(label);
        controls.appendChild(adjInput);

        const preview = document.createElement("div");
        preview.style.cssText = "font-size: 0.78rem; color: var(--text-muted);";

        function updatePreview() {
          const q = parseFloat(adjInput.value) || 0;
          const factor = q / baseQty;
          const kcal = Math.round((item.kcal || 0) * factor);
          const p = ((item.p || 0) * factor).toFixed(1);
          const c = ((item.c || 0) * factor).toFixed(1);
          const f = ((item.f || 0) * factor).toFixed(1);
          preview.textContent = "Total: " + kcal + " kcal • P " + p + "g • C " + c + "g • G " + f + "g";
        }
        updatePreview();
        adjInput.addEventListener("input", updatePreview);

        const actions = document.createElement("div");
        actions.style.cssText = "display: flex; gap: 8px; justify-content: flex-end;";

        const cancelBtn = document.createElement("button");
        cancelBtn.type = "button";
        cancelBtn.className = "btn-small";
        cancelBtn.textContent = "Cancelar";
        cancelBtn.addEventListener("click", function () {
          panel.remove();
        });

        const confirmBtn = document.createElement("button");
        confirmBtn.type = "button";
        confirmBtn.className = "btn-primary";
        confirmBtn.style.cssText = "padding: 6px 12px; font-size: 0.8rem;";
        confirmBtn.textContent = "✓ Confirmar inclusão";
        confirmBtn.addEventListener("click", function () {
          const finalQty = parseFloat(adjInput.value);
          if (!finalQty || finalQty <= 0) {
            statusEl.textContent = "Informe uma quantidade válida maior que zero.";
            return;
          }
          addSearchedFoodToDay(item, finalQty);
          statusEl.textContent = 'Adicionado "' + item.name + '" (' + finalQty + unitLabel + ") ao dia.";
          panel.remove();
        });

        actions.appendChild(cancelBtn);
        actions.appendChild(confirmBtn);

        panel.appendChild(title);
        panel.appendChild(controls);
        panel.appendChild(preview);
        panel.appendChild(actions);

        row.insertAdjacentElement("afterend", panel);
        adjInput.focus();
        adjInput.select();
      });

      row.appendChild(info);
      row.appendChild(addBtn);
      resultsEl.appendChild(row);
    });
  }

  window.initFoodSearch = function () {
    const btnSearch = document.getElementById("btnSearchFood");
    const inputSearch = document.getElementById("foodSearchInput");

    let searchTimer = null;
    let activeController = null;

    if (btnSearch && !btnSearch.dataset.bound) {
      btnSearch.dataset.bound = "1";
      btnSearch.addEventListener("click", function () {
        window.clearTimeout(searchTimer);
        if (activeController) activeController.abort();
        searchFoods(inputSearch ? inputSearch.value : "");
      });
    }

    if (inputSearch && !inputSearch.dataset.bound) {
      inputSearch.dataset.bound = "1";

      inputSearch.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          window.clearTimeout(searchTimer);
          if (activeController) activeController.abort();
          searchFoods(inputSearch.value);
        }
      });

      inputSearch.addEventListener("input", function () {
        const query = inputSearch.value.trim();
        window.clearTimeout(searchTimer);

        if (query.length < 2) {
          const statusEl = document.getElementById("foodSearchStatus");
          const resultsEl = document.getElementById("foodSearchResults");
          if (statusEl) statusEl.textContent = "";
          if (resultsEl) resultsEl.innerHTML = "";
          return;
        }

        searchTimer = window.setTimeout(function () {
          if (activeController) activeController.abort();
          activeController = new AbortController();
          searchFoods({ signal: activeController.signal });
        }, 450);
      });
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", window.initFoodSearch);
  } else {
    window.initFoodSearch();
  }

  // === ANÁLISE DE PRATO POR FOTO (IA) COM TELA EDITÁVEL ANTES DE CONFIRMAR ===
  async function analyzeFoodPhoto(base64Image) {
    const statusEl = document.getElementById("foodSearchStatus");
    if (statusEl) statusEl.textContent = "Analisando prato com IA...";

    try {
      // Substitua 'SUA_API_ENDPOINT_AQUI' pelo seu endpoint de visão (ex.: Gemini Vision / backend proxy)
      const response = await fetch("SUA_API_ENDPOINT_AQUI", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: base64Image })
      });

      if (!response.ok) throw new Error("Falha na resposta da API");
      const data = await response.json();

      if (statusEl) statusEl.textContent = "Estimativa recebida — confira e ajuste os valores antes de salvar.";
      renderEditablePhotoModal(
        data.name || "Refeição Estimada",
        Math.round(Number(data.kcal) || 0),
        Number(data.p) || 0,
        Number(data.c) || 0,
        Number(data.f) || 0
      );
    } catch (error) {
      if (statusEl) {
        statusEl.textContent = "Endpoint da IA não configurado ainda — abrindo janela editável para preenchimento manual.";
      }
      // Abre o modal mesmo sem API configurada para você já testar o fluxo editável
      renderEditablePhotoModal("Refeição da Foto", 0, 0, 0, 0);
    }
  }

  function renderEditablePhotoModal(name, kcal, p, c, f) {
    const existingModal = document.getElementById("foodEditModal");
    if (existingModal) existingModal.remove();

    const modal = document.createElement("div");
    modal.id = "foodEditModal";
    modal.style.cssText =
      "position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.75); display:flex; justify-content:center; align-items:center; z-index:1000; padding:16px;";

    modal.innerHTML =
      '<div style="background:var(--surface); border:1px solid var(--border); padding:20px; border-radius:14px; max-width:400px; width:100%; box-shadow:0 8px 24px rgba(0,0,0,0.4); display:flex; flex-direction:column; gap:12px;">' +
        '<h3 style="margin:0; font-size:1.05rem; color:var(--text);">Ajustar Estimativa da IA</h3>' +
        '<p style="margin:0; font-size:0.78rem; color:var(--text-muted);">Confira e edite os valores se necessário antes de lançar no dia.</p>' +
        '<div>' +
          '<label style="font-size:0.78rem; color:var(--text-muted); display:block; margin-bottom:4px;">Nome do prato / alimento</label>' +
          '<input type="text" id="aiFoodName" style="width:100%; padding:8px 10px; border-radius:8px; border:1px solid var(--border); box-sizing:border-box; color:var(--text); background:var(--bg); font-size:0.88rem;">' +
        '</div>' +
        '<div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">' +
          '<div>' +
            '<label style="font-size:0.78rem; color:var(--text-muted); display:block; margin-bottom:4px;">Calorias (kcal)</label>' +
            '<input type="number" id="aiFoodKcal" min="0" step="1" style="width:100%; padding:8px 10px; border-radius:8px; border:1px solid var(--border); box-sizing:border-box; color:var(--text); background:var(--bg); font-size:0.88rem;">' +
          '</div>' +
          '<div>' +
            '<label style="font-size:0.78rem; color:var(--text-muted); display:block; margin-bottom:4px;">Proteína (g)</label>' +
            '<input type="number" id="aiFoodP" min="0" step="0.1" style="width:100%; padding:8px 10px; border-radius:8px; border:1px solid var(--border); box-sizing:border-box; color:var(--text); background:var(--bg); font-size:0.88rem;">' +
          '</div>' +
          '<div>' +
            '<label style="font-size:0.78rem; color:var(--text-muted); display:block; margin-bottom:4px;">Carboidratos (g)</label>' +
            '<input type="number" id="aiFoodC" min="0" step="0.1" style="width:100%; padding:8px 10px; border-radius:8px; border:1px solid var(--border); box-sizing:border-box; color:var(--text); background:var(--bg); font-size:0.88rem;">' +
          '</div>' +
          '<div>' +
            '<label style="font-size:0.78rem; color:var(--text-muted); display:block; margin-bottom:4px;">Gorduras (g)</label>' +
            '<input type="number" id="aiFoodF" min="0" step="0.1" style="width:100%; padding:8px 10px; border-radius:8px; border:1px solid var(--border); box-sizing:border-box; color:var(--text); background:var(--bg); font-size:0.88rem;">' +
          '</div>' +
        '</div>' +
        '<div style="display:flex; gap:8px; margin-top:6px;">' +
          '<button type="button" id="cancelAiModal" class="btn-small" style="flex:1; padding:10px;">Cancelar</button>' +
          '<button type="button" id="confirmAiModal" class="btn-primary" style="flex:1; padding:10px;">✓ Confirmar e Adicionar</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(modal);

    document.getElementById("aiFoodName").value = name;
    document.getElementById("aiFoodKcal").value = String(kcal);
    document.getElementById("aiFoodP").value = String(p);
    document.getElementById("aiFoodC").value = String(c);
    document.getElementById("aiFoodF").value = String(f);

    document.getElementById("cancelAiModal").addEventListener("click", function () {
      modal.remove();
    });

    document.getElementById("confirmAiModal").addEventListener("click", function () {
      const state = window.state;
      const day = state.selectedDay;
      if (!state.foodLogs[day]) state.foodLogs[day] = [];

      const finalEntry = {
        id: "photo_" + Date.now(),
        name: (document.getElementById("aiFoodName").value || "Refeição da Foto").trim(),
        qty: 1,
        unit: "porção",
        kcal: Math.round(parseFloat(document.getElementById("aiFoodKcal").value) || 0),
        p: Number((parseFloat(document.getElementById("aiFoodP").value) || 0).toFixed(1)),
        c: Number((parseFloat(document.getElementById("aiFoodC").value) || 0).toFixed(1)),
        f: Number((parseFloat(document.getElementById("aiFoodF").value) || 0).toFixed(1))
      };

      state.foodLogs[day].push(finalEntry);
      if (typeof window.saveState === "function") window.saveState();
      if (typeof window.renderDayDetail === "function") window.renderDayDetail();

      const statusEl = document.getElementById("foodSearchStatus");
      if (statusEl) statusEl.textContent = 'Adicionado "' + finalEntry.name + '" ao dia.';
      modal.remove();
    });
  }

  window.initPhotoFoodCapture = function () {
    const btnPhoto = document.getElementById("btnPhotoFood");
    const inputPhoto = document.getElementById("foodPhotoInput");
    if (!btnPhoto || !inputPhoto || btnPhoto.dataset.bound) return;

    btnPhoto.dataset.bound = "1";
    btnPhoto.addEventListener("click", function () {
      inputPhoto.value = "";
      inputPhoto.click();
    });

    inputPhoto.addEventListener("change", function () {
      const file = inputPhoto.files && inputPhoto.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = function () {
        const result = String(reader.result || "");
        const base64Image = result.includes(",") ? result.split(",")[1] : result;
        analyzeFoodPhoto(base64Image);
      };
      reader.readAsDataURL(file);
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", window.initPhotoFoodCapture);
  } else {
    window.initPhotoFoodCapture();
  }

})();
