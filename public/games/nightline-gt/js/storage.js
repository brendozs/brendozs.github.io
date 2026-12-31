// Bred RACING 2.0 — Persistência de Recordes, Ghost, Créditos e Modo História
window.BredRacing = window.BredRacing || {};

(function (BR) {
  const KEY_RECORDS = "bred_racing_v2_records";
  const KEY_GHOSTS = "bred_racing_v2_ghosts";
  const KEY_PREFS = "bred_racing_v2_prefs";
  const KEY_PROFILE = "bred_racing_v2_profile";

  function safeParse(raw, fallback) {
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  BR.Storage = {
    getPrefs() {
      return Object.assign(
        {
          mode: "story",
          arcadeMode: "classic",
          biome: "synthwave",
          car1: "popular",
          car2: "popular",
          difficulty: "normal",
          storyChapter: 1,
          touchMode: "auto", // auto | always | off
          muted: false,
        },
        safeParse(localStorage.getItem(KEY_PREFS), {})
      );
    },

    savePrefs(prefs) {
      try {
        localStorage.setItem(KEY_PREFS, JSON.stringify(prefs));
      } catch (_) {}
    },

    getProfile() {
      const def = {
        credits: 250,
        unlockedCars: ["popular"],
        completedChapters: [],
      };
      const saved = safeParse(localStorage.getItem(KEY_PROFILE), null);
      if (!saved) return def;
      return {
        credits: typeof saved.credits === "number" ? saved.credits : def.credits,
        unlockedCars: Array.isArray(saved.unlockedCars)
          ? Array.from(new Set(["popular", ...saved.unlockedCars]))
          : def.unlockedCars,
        completedChapters: Array.isArray(saved.completedChapters)
          ? saved.completedChapters
          : [],
      };
    },

    saveProfile(profile) {
      try {
        localStorage.setItem(KEY_PROFILE, JSON.stringify(profile));
      } catch (_) {}
    },

    addCredits(amount) {
      const p = this.getProfile();
      p.credits = Math.max(0, Math.floor(p.credits + amount));
      this.saveProfile(p);
      return p;
    },

    isCarUnlocked(carId) {
      const p = this.getProfile();
      return p.unlockedCars.includes(carId);
    },

    buyCar(carId, price) {
      const p = this.getProfile();
      if (p.unlockedCars.includes(carId)) return { ok: true, profile: p };
      if (p.credits < price) return { ok: false, reason: "Créditos insuficientes", profile: p };
      p.credits -= price;
      p.unlockedCars.push(carId);
      this.saveProfile(p);
      return { ok: true, profile: p };
    },

    completeChapter(chapterId) {
      const p = this.getProfile();
      const firstTime = !p.completedChapters.includes(chapterId);
      if (firstTime) {
        p.completedChapters.push(chapterId);
        p.completedChapters.sort((a, b) => a - b);
        this.saveProfile(p);
      }
      return { firstTime, profile: p };
    },

    getAllRecords() {
      return safeParse(localStorage.getItem(KEY_RECORDS), {});
    },

    getRecords(modeId, biomeId) {
      const all = this.getAllRecords();
      const key = `${modeId}_${biomeId}`;
      return all[key] || [];
    },

    saveRecord(modeId, biomeId, entry) {
      const all = this.getAllRecords();
      const key = `${modeId}_${biomeId}`;
      const list = all[key] || [];
      list.push(entry);

      if (modeId === "timetrial") {
        list.sort((a, b) => a.time - b.time);
      } else {
        list.sort((a, b) => b.score - a.score);
      }

      const trimmed = list.slice(0, 8);
      all[key] = trimmed;
      try {
        localStorage.setItem(KEY_RECORDS, JSON.stringify(all));
      } catch (_) {}

      return trimmed[0] === entry;
    },

    getGhost(biomeId) {
      const all = safeParse(localStorage.getItem(KEY_GHOSTS), {});
      return all[biomeId] || null;
    },

    saveGhost(biomeId, time, samples) {
      const all = safeParse(localStorage.getItem(KEY_GHOSTS), {});
      const prev = all[biomeId];
      if (!prev || time < prev.time) {
        all[biomeId] = { time, samples };
        try {
          localStorage.setItem(KEY_GHOSTS, JSON.stringify(all));
        } catch (_) {}
        return true;
      }
      return false;
    },

    clearRecords() {
      try {
        localStorage.removeItem(KEY_RECORDS);
        localStorage.removeItem(KEY_GHOSTS);
      } catch (_) {}
    },
  };
})(window.BredRacing);
