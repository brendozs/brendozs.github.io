// Bred RACING 2.0 — Navegação por Telas Separadas (Entrada, História, Arcade, Loja, Config)
window.BredRacing = window.BredRacing || {};

(function (BR) {
  let engine = null;
  let renderer = null;
  let prefs = BR.Storage.getPrefs();
  let lastResult = null;
  let currentScreen = "title"; // title | story | arcade | shop | settings | records | playing
  let returnScreenFromShop = "title";

  const $ = (id) => document.getElementById(id);
  const SCREENS = [
    "screenTitle",
    "screenStory",
    "screenArcade",
    "screenShop",
    "screenSettings",
    "screenRecords",
  ];

  function showScreen(name) {
    currentScreen = name;
    SCREENS.forEach((id) => {
      const el = $(id);
      if (el) el.classList.add("hidden");
    });

    if (name === "playing") return;

    const map = {
      title: "screenTitle",
      story: "screenStory",
      arcade: "screenArcade",
      shop: "screenShop",
      settings: "screenSettings",
      records: "screenRecords",
    };
    const target = $(map[name]);
    if (target) target.classList.remove("hidden");

    refreshCreditsUI();
    updateEquippedCarUI();

    if (name === "story") {
      renderStoryPanel();
      if (engine && engine.state === "menu") {
        engine.startPreview(getCurrentChapter().biome);
      }
    } else if (name === "arcade") {
      renderArcadeModes();
      renderBiomeCards();
      if (engine && engine.state === "menu") {
        engine.startPreview(prefs.biome);
      }
    } else if (name === "shop") {
      renderShopGrid();
    } else if (name === "settings") {
      renderDifficultyButtons();
      renderTouchModeButtons();
      updateMuteButton();
    } else if (name === "records") {
      renderRecordsTable();
    } else if (name === "title") {
      updateTitleScreenSummary();
      if (engine && engine.state === "menu") {
        engine.startPreview(prefs.biome || "synthwave", prefs.car1);
      }
    }
  }

  function resizeCanvas() {
    const canvas = $("gameCanvas");
    const wrap = canvas && canvas.parentElement;
    if (!canvas || !wrap) return;
    const rect = wrap.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    // Keep crisp pixel-art internal resolution matching the real screen aspect ratio (no stretching!)
    const targetW = Math.min(960, Math.max(480, Math.round(rect.width * 1.25)));
    const targetH = Math.round(targetW * (rect.height / rect.width));
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
      if (renderer && renderer.ctx) {
        renderer.ctx.imageSmoothingEnabled = false;
      }
    }
  }

  function initUI() {
    const canvas = $("gameCanvas");
    canvas.width = BR.CANVAS_W;
    canvas.height = BR.CANVAS_H;

    renderer = new BR.Renderer(canvas);
    engine = new BR.GameEngine(renderer, showResultScreen);
    resizeCanvas();

    // Ensure equipped cars exist and are unlocked (default starter is "popular")
    if (!BR.CARS[prefs.car1] || !BR.Storage.isCarUnlocked(prefs.car1)) {
      prefs.car1 = "popular";
    }
    if (!BR.CARS[prefs.car2] || !BR.Storage.isCarUnlocked(prefs.car2)) {
      prefs.car2 = "popular";
    }
    if (!prefs.touchMode) prefs.touchMode = "auto";
    if (prefs.mode === "story") {
      prefs.arcadeMode = prefs.arcadeMode || "classic";
    } else {
      prefs.arcadeMode = BR.MODES[prefs.mode] ? prefs.mode : "classic";
    }
    BR.Storage.savePrefs(prefs);

    BR.audio.setMuted(prefs.muted);
    updateMuteButton();
    refreshCreditsUI();
    initTouchControls();
    updateControlsBar(false);

    // Unlock Web Audio menu theme on very first user gesture anywhere
    const unlockMenuAudio = () => {
      BR.audio.init();
      BR.audio.setMusicMode(currentScreen === "playing" ? "race" : "menu");
      window.removeEventListener("pointerdown", unlockMenuAudio);
      window.removeEventListener("keydown", unlockMenuAudio);
    };
    window.addEventListener("pointerdown", unlockMenuAudio);
    window.addEventListener("keydown", unlockMenuAudio);

    // Quick car dock on Title Screen opens Shop
    const carDock = $("titleCarQuickShop");
    if (carDock) {
      carDock.addEventListener("click", () => {
        BR.audio.init();
        BR.audio.playBeep(false);
        returnScreenFromShop = "title";
        showScreen("shop");
      });
    }

    // Subtle tactile hover sound on Title buttons
    document.querySelectorAll("#screenTitle .arc-link").forEach((b) => {
      b.addEventListener("mouseenter", () => BR.audio.playTick());
    });

    // Title Navigation
    $("navStory").addEventListener("click", () => {
      BR.audio.init();
      BR.audio.playBeep(false);
      showScreen("story");
    });
    $("navArcade").addEventListener("click", () => {
      BR.audio.init();
      BR.audio.playBeep(false);
      showScreen("arcade");
    });
    $("navShop").addEventListener("click", () => {
      BR.audio.init();
      BR.audio.playBeep(false);
      returnScreenFromShop = "title";
      showScreen("shop");
    });
    $("navSettings").addEventListener("click", () => {
      BR.audio.init();
      BR.audio.playBeep(false);
      showScreen("settings");
    });
    $("navRecords").addEventListener("click", () => {
      BR.audio.init();
      BR.audio.playBeep(false);
      showScreen("records");
    });

    // Generic back & goto buttons
    document.querySelectorAll("[data-back]").forEach((btn) => {
      btn.addEventListener("click", () => {
        BR.audio.playBeep(false);
        const dest =
          currentScreen === "shop" ? returnScreenFromShop : btn.dataset.back;
        showScreen(dest || "title");
      });
    });
    document.querySelectorAll("[data-goto='shop']").forEach((btn) => {
      btn.addEventListener("click", () => {
        BR.audio.init();
        BR.audio.playBeep(false);
        returnScreenFromShop = currentScreen;
        showScreen("shop");
      });
    });

    // Start buttons
    $("btnStartStory").addEventListener("click", () => {
      BR.audio.init();
      BR.audio.playBeep(true);
      prefs.mode = "story";
      BR.Storage.savePrefs(prefs);
      startRaceNow();
    });

    $("btnStartArcade").addEventListener("click", () => {
      BR.audio.init();
      BR.audio.playBeep(true);
      prefs.mode = prefs.arcadeMode || "classic";
      BR.Storage.savePrefs(prefs);
      startRaceNow();
    });

    // Settings actions
    $("btnSettingsAudio").addEventListener("click", toggleMuteAction);
    $("btnMute").addEventListener("click", toggleMuteAction);

    $("btnResetRecords").addEventListener("click", () => {
      BR.Storage.clearRecords();
      BR.audio.playBeep(false);
      $("btnResetRecords").textContent = "RECORDES LIMPOS!";
      setTimeout(() => ($("btnResetRecords").textContent = "LIMPAR RECORDES"), 1500);
    });

    $("btnResetProfile").addEventListener("click", () => {
      localStorage.removeItem("bred_racing_v2_profile");
      prefs.car1 = "popular";
      prefs.car2 = "popular";
      prefs.storyChapter = 1;
      BR.Storage.savePrefs(prefs);
      refreshCreditsUI();
      updateEquippedCarUI();
      BR.audio.playBeep(false);
      $("btnResetProfile").textContent = "PROGRESSO RESETADO!";
      setTimeout(
        () => ($("btnResetProfile").textContent = "RESETAR HISTÓRIA & LOJA"),
        1500
      );
    });

    // Pause & Result buttons
    $("btnPause").addEventListener("click", () => {
      if (engine.state === "playing" || engine.state === "paused") {
        const paused = engine.togglePause();
        $("pauseOverlay").classList.toggle("hidden", !paused);
      }
    });
    $("btnResume").addEventListener("click", () => {
      engine.togglePause();
      $("pauseOverlay").classList.add("hidden");
    });
    $("btnRestartPause").addEventListener("click", () => {
      $("pauseOverlay").classList.add("hidden");
      startRaceNow();
    });
    $("btnMenuPause").addEventListener("click", () => {
      $("pauseOverlay").classList.add("hidden");
      returnToMenu("title");
    });

    $("btnPlayAgain").addEventListener("click", () => {
      $("resultOverlay").classList.add("hidden");
      startRaceNow();
    });
    $("btnNextChapter").addEventListener("click", () => {
      $("resultOverlay").classList.add("hidden");
      if (lastResult && lastResult.storyChapter) {
        prefs.mode = "story";
        prefs.storyChapter = Math.min(
          BR.STORY_CHAPTERS.length,
          lastResult.storyChapter.id + 1
        );
        BR.Storage.savePrefs(prefs);
        startRaceNow();
      }
    });
    $("btnOpenShopResult").addEventListener("click", () => {
      $("resultOverlay").classList.add("hidden");
      returnScreenFromShop = "title";
      returnToMenu("shop");
    });
    $("btnBackMenu").addEventListener("click", () => {
      $("resultOverlay").classList.add("hidden");
      returnToMenu("title");
    });

    $("p2CarSelect").addEventListener("change", (e) => {
      prefs.car2 = e.target.value;
      BR.Storage.savePrefs(prefs);
    });

    // Global shortcuts
    window.addEventListener("keydown", (e) => {
      if (e.code === "KeyM") {
        toggleMuteAction();
      } else if (e.code === "Escape" || e.code === "KeyP") {
        if (engine.state === "playing" || engine.state === "paused") {
          const paused = engine.togglePause();
          $("pauseOverlay").classList.toggle("hidden", !paused);
        } else if (currentScreen !== "title" && currentScreen !== "playing") {
          showScreen(currentScreen === "shop" ? returnScreenFromShop : "title");
        }
      } else if (e.code === "KeyC" && engine.state === "menu") {
        if (currentScreen === "title") {
          BR.audio.init();
          prefs.mode = prefs.arcadeMode || "classic";
          startRaceNow();
        } else if (currentScreen === "story") {
          BR.audio.init();
          prefs.mode = "story";
          startRaceNow();
        } else if (currentScreen === "arcade") {
          BR.audio.init();
          prefs.mode = prefs.arcadeMode || "classic";
          startRaceNow();
        }
      }
    });

    showScreen("title");
    renderer.loadAssets(() => {
      engine.startPreview(prefs.biome || "synthwave", prefs.car1);
    });
  }

  function toggleMuteAction() {
    BR.audio.init();
    prefs.muted = BR.audio.toggleMute();
    BR.Storage.savePrefs(prefs);
    updateMuteButton();
  }

  function updateMuteButton() {
    const useEl = document.querySelector("#muteIcon use");
    if (useEl) {
      useEl.setAttribute("href", prefs.muted ? "#ic-sound-off" : "#ic-sound-on");
    }
    const ml = $("muteLabel");
    if (ml) ml.textContent = prefs.muted ? "MUDO" : "SOM";
    const sa = $("btnSettingsAudio");
    if (sa) {
      sa.textContent = prefs.muted ? "SOM: DESLIGADO" : "SOM: LIGADO";
      sa.classList.toggle("active", !prefs.muted);
    }
  }

  function getCurrentChapter() {
    return (
      BR.STORY_CHAPTERS.find((c) => c.id === prefs.storyChapter) ||
      BR.STORY_CHAPTERS[0]
    );
  }

  function refreshCreditsUI() {
    const profile = BR.Storage.getProfile();
    const label = profile.credits.toLocaleString("pt-BR");
    $("creditsBadge").textContent = label;
    $("shopCredits").textContent = label;
  }

  function updateTitleScreenSummary() {
    const profile = BR.Storage.getProfile();
    const totalCh = BR.STORY_CHAPTERS.length;
    $("navStorySub").textContent = `${profile.completedChapters.length}/${totalCh} CONCLUÍDOS`;
    $("navShopSub").textContent = `${profile.unlockedCars.length}/${Object.keys(BR.CARS).length} CARROS`;
    updateEquippedCarUI();
  }

  function updateEquippedCarUI() {
    const car = BR.CARS[prefs.car1] || BR.CARS.popular;
    $("titleCarName").textContent = car.name;
    $("titleCarName").style.color = car.color;
    $("titleCarTag").textContent = `${car.maxSpeed} KM/H • ${car.tag.replace("🎁 ", "")}`;
    $("storyCarName").textContent = car.name;
    $("storyCarName").style.color = car.color;
    $("arcadeCarName").textContent = car.name;
    $("arcadeCarName").style.color = car.color;

    const preview = $("titleCarPreview");
    preview.innerHTML = `<img src="images/${car.spriteKey}.png" alt="${car.name}" />`;

    // P2 dropdown
    const profile = BR.Storage.getProfile();
    const sel = $("p2CarSelect");
    sel.innerHTML = "";
    Object.values(BR.CARS).forEach((c) => {
      if (profile.unlockedCars.includes(c.id)) {
        const opt = document.createElement("option");
        opt.value = c.id;
        opt.textContent = c.name;
        if (prefs.car2 === c.id) opt.selected = true;
        sel.appendChild(opt);
      }
    });
  }

  function renderStoryPanel() {
    const profile = BR.Storage.getProfile();
    const maxUnlocked = Math.min(
      BR.STORY_CHAPTERS.length,
      profile.completedChapters.length + 1
    );
    if (prefs.storyChapter > maxUnlocked) {
      prefs.storyChapter = maxUnlocked;
      BR.Storage.savePrefs(prefs);
    }

    const grid = $("chapterGrid");
    grid.innerHTML = "";
    BR.STORY_CHAPTERS.forEach((ch) => {
      const done = profile.completedChapters.includes(ch.id);
      const unlocked = ch.id <= maxUnlocked;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "chapter-btn" +
        (prefs.storyChapter === ch.id ? " active" : "") +
        (done ? " done" : "") +
        (!unlocked ? " locked" : "");
      btn.disabled = !unlocked;
      btn.innerHTML = `
        <span>CAP ${ch.id}</span>
        <span>${done ? "✓ OK" : unlocked ? "ABERTO" : "BLOQ"}</span>
      `;
      btn.addEventListener("click", () => {
        BR.audio.init();
        BR.audio.playBeep(false);
        prefs.storyChapter = ch.id;
        BR.Storage.savePrefs(prefs);
        renderStoryPanel();
        if (engine && engine.state === "menu") {
          engine.startPreview(ch.biome);
        }
      });
      grid.appendChild(btn);
    });

    const cur = getCurrentChapter();
    $("storyTitle").textContent = `${cur.title} • RIVAL: ${cur.rival}`;
    $("storyReward").textContent = `PRÊMIO: +${cur.reward} CR$`;
    $("storyDialogue").textContent = cur.dialogue;
    $("storyGoal").textContent = `OBJETIVO: ${cur.goalText}`;
  }

  function renderArcadeModes() {
    const container = $("modeGrid");
    container.innerHTML = "";
    const arcadeModes = Object.values(BR.MODES).filter((m) => m.id !== "story");
    arcadeModes.forEach((m) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "card-btn" + (prefs.arcadeMode === m.id ? " active" : "");
      btn.style.setProperty("--accent", m.badge);
      btn.innerHTML = `
        <span class="card-title">${m.name}</span>
        <span class="card-sub">${m.short}</span>
      `;
      btn.addEventListener("click", () => {
        BR.audio.init();
        BR.audio.playBeep(false);
        prefs.arcadeMode = m.id;
        BR.Storage.savePrefs(prefs);
        renderArcadeModes();
      });
      container.appendChild(btn);
    });

    const active = BR.MODES[prefs.arcadeMode] || BR.MODES.classic;
    $("modeDesc").textContent = active.desc;
    $("p2Wrap").classList.toggle("hidden", !active.splitScreen);
    updateControlsBar(!!active.splitScreen);
  }

  function updateControlsBar(is2P) {
    const ctrlBar = $("controlsBar");
    if (is2P) {
      ctrlBar.innerHTML = `
        <span><b>P1:</b> <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> + <kbd>Shift</kbd> Nitro + <kbd>Espaço</kbd> Drift</span>
        <span><b>P2:</b> <kbd>SETAS</kbd> + <kbd>Enter</kbd> Nitro + <kbd>Ctrl</kbd> Drift</span>
      `;
    } else {
      ctrlBar.innerHTML = `
        <span><kbd>SETAS</kbd> ou <kbd>WASD</kbd> Dirigir</span>
        <span><kbd>Shift</kbd> Nitro</span>
        <span><kbd>Espaço</kbd> Drift</span>
        <span><kbd>P</kbd> Pausa</span>
        <span><kbd>M</kbd> Som</span>
      `;
    }
  }

  function renderBiomeCards() {
    const container = $("biomeGrid");
    container.innerHTML = "";
    Object.values(BR.BIOMES).forEach((b) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "card-btn biome-btn" + (prefs.biome === b.id ? " active" : "");
      btn.style.setProperty("--accent", b.rumbleLight);
      btn.innerHTML = `
        <span class="swatch" style="background: linear-gradient(135deg, ${b.skyMid}, ${b.rumbleLight})"></span>
        <span class="card-title">${b.name}</span>
      `;
      btn.addEventListener("click", () => {
        BR.audio.init();
        BR.audio.playBeep(false);
        prefs.biome = b.id;
        BR.Storage.savePrefs(prefs);
        renderBiomeCards();
        if (engine && engine.state === "menu") {
          engine.startPreview(prefs.biome);
        }
      });
      container.appendChild(btn);
    });
  }

  function renderShopGrid() {
    const profile = BR.Storage.getProfile();
    const grid = $("shopGrid");
    grid.innerHTML = "";

    Object.values(BR.CARS).forEach((c) => {
      const unlocked = profile.unlockedCars.includes(c.id);
      const equipped = prefs.car1 === c.id;
      const canAfford = profile.credits >= c.price;

      const card = document.createElement("div");
      card.className = "shop-card" + (equipped ? " equipped" : "");

      const previewHtml = `<img src="images/${c.spriteKey}.png" alt="${c.name}" />`;

      let btnHtml = "";
      if (equipped) {
        btnHtml = `<button type="button" class="shop-action-btn is-equipped" disabled>EQUIPADO</button>`;
      } else if (unlocked) {
        btnHtml = `<button type="button" class="shop-action-btn" data-equip="${c.id}">EQUIPAR</button>`;
      } else if (c.isGift) {
        btnHtml = `<button type="button" class="shop-action-btn gift" data-buy="${c.id}">🎁 RESGATAR GRÁTIS</button>`;
      } else {
        btnHtml = `<button type="button" class="shop-action-btn buy" data-buy="${c.id}" ${
          canAfford ? "" : "disabled"
        }>CR$ ${c.price}</button>`;
      }

      card.innerHTML = `
        <div class="shop-preview">${previewHtml}</div>
        <span class="card-title" style="color:${c.color}">${c.name}</span>
        <span class="card-sub">${c.tag}</span>
        <div class="mini-bars">
          <div><span>VEL</span><i style="width:${c.stats.speed}%; background:${c.color}"></i></div>
          <div><span>ACE</span><i style="width:${c.stats.accel}%; background:${c.color}"></i></div>
          <div><span>DRF</span><i style="width:${c.stats.grip}%; background:${c.color}"></i></div>
          <div><span>NIT</span><i style="width:${c.stats.nitro}%; background:${c.color}"></i></div>
        </div>
        ${btnHtml}
      `;

      const equipBtn = card.querySelector("[data-equip]");
      if (equipBtn) {
        equipBtn.addEventListener("click", () => {
          BR.audio.playBeep(true);
          prefs.car1 = c.id;
          BR.Storage.savePrefs(prefs);
          updateEquippedCarUI();
          renderShopGrid();
        });
      }

      const buyBtn = card.querySelector("[data-buy]");
      if (buyBtn) {
        buyBtn.addEventListener("click", () => {
          const res = BR.Storage.buyCar(c.id, c.price);
          if (res.ok) {
            BR.audio.playCheckpoint();
            prefs.car1 = c.id;
            BR.Storage.savePrefs(prefs);
            refreshCreditsUI();
            updateEquippedCarUI();
            renderShopGrid();
          }
        });
      }

      grid.appendChild(card);
    });
  }

  function renderDifficultyButtons() {
    const container = $("diffGrid");
    container.innerHTML = "";
    Object.values(BR.DIFFICULTIES).forEach((d) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill-btn" + (prefs.difficulty === d.id ? " active" : "");
      btn.textContent = d.name;
      btn.addEventListener("click", () => {
        BR.audio.init();
        BR.audio.playBeep(false);
        prefs.difficulty = d.id;
        BR.Storage.savePrefs(prefs);
        renderDifficultyButtons();
      });
      container.appendChild(btn);
    });
  }

  function isTouchDeviceDetected() {
    return (
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia("(pointer: coarse)").matches ||
      window.innerWidth <= 900
    );
  }

  function shouldShowTouchControls() {
    if (prefs.touchMode === "always") return true;
    if (prefs.touchMode === "off") return false;
    return isTouchDeviceDetected();
  }

  function syncTouchControlsVisibility(inRace) {
    const show = inRace && shouldShowTouchControls();
    $("touchControls").classList.toggle("hidden", !show);
    $("controlsBar").classList.toggle("hidden", shouldShowTouchControls());
    requestAnimationFrame(resizeCanvas);
  }

  function initTouchControls() {
    const buttons = document.querySelectorAll("#touchControls .touch-btn");
    buttons.forEach((btn) => {
      const code = btn.dataset.key;
      const press = (e) => {
        e.preventDefault();
        BR.audio.init();
        btn.classList.add("pressed");
        engine.setVirtualKey(code, true);
      };
      const release = (e) => {
        if (e) e.preventDefault();
        btn.classList.remove("pressed");
        engine.setVirtualKey(code, false);
      };
      btn.addEventListener("pointerdown", press);
      btn.addEventListener("pointerup", release);
      btn.addEventListener("pointercancel", release);
      btn.addEventListener("pointerleave", release);
      btn.addEventListener("contextmenu", (e) => e.preventDefault());
    });

    window.addEventListener("resize", () => {
      resizeCanvas();
      syncTouchControlsVisibility(currentScreen === "playing");
    });
    syncTouchControlsVisibility(false);
  }

  function renderTouchModeButtons() {
    const container = $("touchModeGrid");
    if (!container) return;
    container.innerHTML = "";
    const opts = [
      { id: "auto", name: "AUTO (DETECÇÃO)" },
      { id: "always", name: "SEMPRE LIGADO" },
      { id: "off", name: "DESLIGADO" },
    ];
    opts.forEach((o) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill-btn" + (prefs.touchMode === o.id ? " active" : "");
      btn.textContent = o.name;
      btn.addEventListener("click", () => {
        BR.audio.init();
        BR.audio.playBeep(false);
        prefs.touchMode = o.id;
        BR.Storage.savePrefs(prefs);
        renderTouchModeButtons();
        syncTouchControlsVisibility(currentScreen === "playing");
      });
      container.appendChild(btn);
    });
  }

  function startRaceNow() {
    showScreen("playing");
    $("resultOverlay").classList.add("hidden");
    $("pauseOverlay").classList.add("hidden");
    $("btnPause").classList.remove("hidden");
    updateControlsBar(prefs.mode === "splitscreen");
    syncTouchControlsVisibility(true);
    engine.startRace(prefs);
  }

  function returnToMenu(screenName) {
    $("btnPause").classList.add("hidden");
    syncTouchControlsVisibility(false);
    engine.startPreview(prefs.biome || "synthwave");
    showScreen(screenName || "title");
  }

  function showResultScreen(res) {
    lastResult = res;
    $("btnPause").classList.add("hidden");
    syncTouchControlsVisibility(false);
    refreshCreditsUI();

    $("resultTitle").textContent = res.title;
    $("resultTitle").style.color = res.win ? "#25d8b1" : "#ff3b5c";
    $("resultSubtitle").textContent = res.subtitle || "";

    const showNext =
      res.chapterCleared &&
      res.storyChapter &&
      res.storyChapter.id < BR.STORY_CHAPTERS.length;
    $("btnNextChapter").classList.toggle("hidden", !showNext);

    const r = res.racer;
    const profile = BR.Storage.getProfile();
    const creditsRow =
      res.earnedCredits > 0
        ? `<div class="res-row"><span>CRÉDITOS GANHOS</span><b class="credits-earned">+${res.earnedCredits} CR$ (Total: ${profile.credits})</b></div>`
        : "";

    $("resultStats").innerHTML = `
      <div class="res-row"><span>PONTUAÇÃO</span><b>${Math.floor(r.score)}</b></div>
      <div class="res-row"><span>TEMPO</span><b>${BR.formatTime(r.finishTime || r.elapsed)}</b></div>
      <div class="res-row"><span>RASPÕES</span><b>${r.nearMissCount}</b></div>
      <div class="res-row"><span>PISTA</span><b>${engine.biome.name}</b></div>
      ${creditsRow}
      ${res.isNewRecord ? '<div class="new-record-badge">★ NOVO RECORDE SALVO! ★</div>' : ""}
    `;
    $("resultOverlay").classList.remove("hidden");
  }

  function renderRecordsTable() {
    const modeId = prefs.arcadeMode || "classic";
    const mode = BR.MODES[modeId] || BR.MODES.classic;
    const biome = BR.BIOMES[prefs.biome] || BR.BIOMES.synthwave;
    $("recordsSubtitle").textContent = `${mode.name} — ${biome.name}`;
    const list = BR.Storage.getRecords(modeId, biome.id);
    const body = $("recordsBody");

    if (!list.length) {
      body.innerHTML = `<p class="empty-msg">Nenhum recorde salvo nesta combinação ainda. Corra para registrar!</p>`;
      return;
    }

    body.innerHTML = list
      .map(
        (rec, i) => `
      <div class="record-row">
        <span class="rec-rank">#${i + 1}</span>
        <span class="rec-val">${modeId === "timetrial" ? BR.formatTime(rec.time) : rec.score + " pts"}</span>
        <span class="rec-car">${rec.car}</span>
        <span class="rec-diff">${rec.difficulty}</span>
      </div>`
      )
      .join("");
  }

  window.addEventListener("DOMContentLoaded", initUI);
})(window.BredRacing);
