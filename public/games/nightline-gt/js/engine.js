// Bred RACING 2.0 — Engine de Simulação 60 FPS (Física, Nitro, Drift, Combos, Polícia, Ghost, 2P)
window.BredRacing = window.BredRacing || {};

(function (BR) {
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  class Racer {
    constructor(id, carConfig, controls, initialTime) {
      this.id = id;
      this.carConfig = carConfig;
      this.controls = controls;
      this.x = id === 1 ? -0.35 : 0.35;
      this.z = 0;
      this.totalDistance = 0;
      this.speed = 0;
      this.steer = 0;
      this.skyOffset = 0;
      this.nitro = 45; // starts with a bit of nitro ready
      this.isNitro = false;
      this.isDrifting = false;
      this.score = 0;
      this.combo = 1;
      this.comboTimer = 0;
      this.nearMissCount = 0;
      this.stage = 1;
      this.timeLeft = initialTime;
      this.elapsed = 0;
      this.progress = 0;
      this.finished = false;
      this.finishTime = 0;
      this.bustedMeter = 0;
      this.shake = 0;
      this.lastCheckpointSeg = -1;
      this.popups = [];
      this.ghostRecording = [];
      this.ghostRecordTimer = 0;
      this.hitCooldown = 0;
    }

    addPopup(text, color = "#f4f430") {
      this.popups.push({ text, color, life: 1.25 });
      if (this.popups.length > 4) this.popups.shift();
    }
  }

  class GameEngine {
    constructor(renderer, onFinishCallback) {
      this.renderer = renderer;
      this.onFinish = onFinishCallback;
      this.keys = {};
      this.state = "menu"; // menu | countdown | playing | paused | ended
      this.mode = BR.MODES.classic;
      this.biome = BR.BIOMES.synthwave;
      this.difficulty = BR.DIFFICULTIES.normal;
      this.track = null;
      this.racers = [];
      this.rafId = null;
      this.lastTime = 0;
      this.timeElapsed = 0;
      this.countdownTimer = 0;
      this.countdownText = "";
      this.lastCountdownBeep = -1;

      // Time Trial Ghost
      this.savedGhost = null;
      this.bestGhostTime = null;
      this.ghostSample = null;

      this._bindKeys();
    }

    _bindKeys() {
      const preventCodes = new Set([
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight",
        "Space",
      ]);
      window.addEventListener("keydown", (e) => {
        if (preventCodes.has(e.code) && this.state !== "menu") {
          e.preventDefault();
        }
        this.keys[e.code] = true;
      });
      window.addEventListener("keyup", (e) => {
        this.keys[e.code] = false;
      });
      window.addEventListener("blur", () => {
        this.keys = {};
      });
    }

    setVirtualKey(code, pressed) {
      this.keys[code] = !!pressed;
    }

    startPreview(biomeId, carId) {
      this.biome = BR.BIOMES[biomeId] || BR.BIOMES.synthwave;
      this.mode = BR.MODES.classic;
      this.difficulty = BR.DIFFICULTIES.normal;
      this.track = new BR.Track(this.mode, this.biome, this.difficulty);
      const demoCar = BR.CARS[carId] || BR.CARS.popular;
      const demo = new Racer(1, demoCar, {}, 99);
      demo.x = 0;
      demo.speed = 115 * BR.KMH_TO_WORLD;
      this.racers = [demo];
      this.state = "menu";
      this.countdownText = "";
      BR.audio.setMusicMode("menu");
      this._ensureLoop();
    }

    startRace(options) {
      this.storyChapter = null;

      if (options.mode === "story") {
        const ch =
          BR.STORY_CHAPTERS.find((c) => c.id === options.storyChapter) ||
          BR.STORY_CHAPTERS[0];
        this.storyChapter = ch;
        const base = BR.MODES[ch.baseMode] || BR.MODES.classic;
        this.mode = Object.assign({}, base, {
          id: ch.baseMode,
          trackLength: ch.trackLength || base.trackLength,
          isStory: true,
        });
        this.biome = BR.BIOMES[ch.biome] || BR.BIOMES.synthwave;
        this.difficulty =
          BR.DIFFICULTIES[ch.difficulty] || BR.DIFFICULTIES.normal;
      } else {
        this.mode = BR.MODES[options.mode] || BR.MODES.classic;
        this.biome = BR.BIOMES[options.biome] || BR.BIOMES.synthwave;
        this.difficulty =
          BR.DIFFICULTIES[options.difficulty] || BR.DIFFICULTIES.normal;
      }

      this.track = new BR.Track(this.mode, this.biome, this.difficulty);
      this.timeElapsed = 0;
      this.ghostSample = null;

      // Load saved ghost for Time Trial
      if (this.mode.hasGhost) {
        this.savedGhost = BR.Storage.getGhost(this.biome.id);
        this.bestGhostTime = this.savedGhost ? this.savedGhost.time : null;
      } else {
        this.savedGhost = null;
        this.bestGhostTime = null;
      }

      const baseTime =
        this.mode.id === "endless"
          ? 34
          : this.mode.id === "pursuit"
          ? 42
          : 55;
      const initialTime = Math.round(baseTime * this.difficulty.timeMult);

      const p1Controls = this.mode.splitScreen
        ? {
            up: ["KeyW"],
            down: ["KeyS"],
            left: ["KeyA"],
            right: ["KeyD"],
            nitro: ["ShiftLeft"],
            drift: ["Space"],
          }
        : {
            up: ["ArrowUp", "KeyW"],
            down: ["ArrowDown", "KeyS"],
            left: ["ArrowLeft", "KeyA"],
            right: ["ArrowRight", "KeyD"],
            nitro: ["ShiftLeft", "ShiftRight", "KeyX"],
            drift: ["Space", "KeyZ"],
          };

      const p2Controls = {
        up: ["ArrowUp"],
        down: ["ArrowDown"],
        left: ["ArrowLeft"],
        right: ["ArrowRight"],
        nitro: ["Enter", "ShiftRight"],
        drift: ["ControlRight", "Slash"],
      };

      const car1 = BR.CARS[options.car1] || BR.CARS.popular;
      const r1 = new Racer(1, car1, p1Controls, initialTime);
      if (!this.mode.splitScreen) r1.x = 0;
      this.racers = [r1];

      if (this.mode.splitScreen) {
        const car2 = BR.CARS[options.car2] || BR.CARS.popular;
        const r2 = new Racer(2, car2, p2Controls, initialTime);
        this.racers.push(r2);
      }

      this.state = "countdown";
      this.countdownTimer = 3.2;
      this.countdownText = "3";
      this.lastCountdownBeep = 4;
      BR.audio.setMusicMode("race");
      this._ensureLoop();
    }

    togglePause() {
      if (this.state === "playing") {
        this.state = "paused";
        BR.audio.updateEngine(0, false, false);
        BR.audio.updateSiren(0, 0);
        return true;
      } else if (this.state === "paused") {
        this.state = "playing";
        this.lastTime = performance.now();
        return false;
      }
      return false;
    }

    _ensureLoop() {
      if (this.rafId) return;
      this.lastTime = performance.now();
      const tick = (now) => {
        this.rafId = requestAnimationFrame(tick);
        const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
        this.lastTime = now;
        this.update(dt);
        this.renderer.renderFrame(this, dt);
      };
      this.rafId = requestAnimationFrame(tick);
    }

    _isPressed(list) {
      if (!list) return false;
      for (let i = 0; i < list.length; i++) {
        if (this.keys[list[i]]) return true;
      }
      return false;
    }

    update(dt) {
      if (this.state === "paused" || !this.track) return;

      this.timeElapsed += dt;

      // Attract-mode cruise on Menu
      if (this.state === "menu") {
        const r = this.racers[0];
        if (!r) return;
        const seg = this.track.findSegment(r.z);
        r.z = (r.z + r.speed * dt) % this.track.trackLength;
        r.skyOffset += seg.curve * dt * 22;
        r.x += (-r.x) * dt * 2;
        this._updateTraffic(dt);
        BR.audio.updateEngine(0, false, false);
        BR.audio.updateSiren(0, dt);
        return;
      }

      // Countdown 3..2..1..VAI!
      if (this.state === "countdown") {
        this.countdownTimer -= dt;
        const ceil = Math.ceil(this.countdownTimer);
        if (ceil > 0 && ceil <= 3) {
          this.countdownText = String(ceil);
          if (ceil !== this.lastCountdownBeep) {
            this.lastCountdownBeep = ceil;
            BR.audio.playBeep(false);
          }
        } else if (this.countdownTimer <= 0) {
          this.countdownText = "VAI!";
          BR.audio.playBeep(true);
          this.state = "playing";
          setTimeout(() => {
            if (this.countdownText === "VAI!") this.countdownText = "";
          }, 650);
        }
        return;
      }

      if (this.state === "ended") {
        // Gentle coast to stop
        for (let r of this.racers) {
          r.speed = Math.max(0, r.speed - 90 * BR.KMH_TO_WORLD * dt);
          r.z = (r.z + r.speed * dt) % this.track.trackLength;
        }
        BR.audio.updateEngine(0, false, false);
        BR.audio.updateSiren(0, dt);
        return;
      }

      // Playing state
      this._updateTraffic(dt);
      if (this.mode.hasPolice) {
        this._updatePolice(dt);
      }

      for (let r of this.racers) {
        this._updateRacer(r, dt);
      }

      // Update Ghost playback
      if (this.mode.hasGhost && this.savedGhost && this.savedGhost.samples.length > 0) {
        const t = this.racers[0].elapsed;
        const samples = this.savedGhost.samples;
        const idx = Math.min(samples.length - 1, Math.floor(t * 10));
        this.ghostSample = samples[idx];
      }

      // Engine audio driven by P1 (or fastest active racer)
      const mainRacer = this.racers[0];
      const maxW = mainRacer.carConfig.maxSpeed * BR.KMH_TO_WORLD;
      BR.audio.updateEngine(
        clamp(mainRacer.speed / maxW, 0, 1.3),
        mainRacer.isNitro,
        this.state === "playing"
      );

      // Check race end conditions
      this._checkEndConditions();
    }

    _updateRacer(r, dt) {
      if (r.finished) {
        r.speed = Math.max(0, r.speed - 110 * BR.KMH_TO_WORLD * dt);
        r.z = (r.z + r.speed * dt) % this.track.trackLength;
        return;
      }

      const car = r.carConfig;
      const biome = this.biome;
      const seg = this.track.findSegment(r.z);

      r.elapsed += dt;
      if (r.hitCooldown > 0) r.hitCooldown -= dt;
      if (r.shake > 0) r.shake = Math.max(0, r.shake - dt * 2.8);

      // Update popups
      for (let i = r.popups.length - 1; i >= 0; i--) {
        r.popups[i].life -= dt;
        if (r.popups[i].life <= 0) r.popups.splice(i, 1);
      }

      // Combo decay
      if (r.combo > 1) {
        r.comboTimer -= dt;
        if (r.comboTimer <= 0) {
          r.combo = 1;
        }
      }

      // Controls
      const accelBtn = this._isPressed(r.controls.up);
      const brakeBtn = this._isPressed(r.controls.down);
      const leftBtn = this._isPressed(r.controls.left);
      const rightBtn = this._isPressed(r.controls.right);
      const nitroBtn = this._isPressed(r.controls.nitro);
      const driftBtn = this._isPressed(r.controls.drift);

      // Endless mode scales max speed up slightly per stage
      const stageBoost = this.mode.id === "endless" ? 1 + (r.stage - 1) * 0.045 : 1;

      // Nitro activation
      const wasNitro = r.isNitro;
      if (nitroBtn && r.nitro > 4 && r.speed > 40 * BR.KMH_TO_WORLD) {
        r.isNitro = true;
        r.nitro = Math.max(0, r.nitro - 28 * dt);
        if (!wasNitro) BR.audio.playNitro();
      } else {
        r.isNitro = false;
      }

      const baseMaxSpeed = car.maxSpeed * BR.KMH_TO_WORLD * stageBoost;
      const effectiveMax = r.isNitro
        ? baseMaxSpeed * (1.28 + (car.nitroPower - 1) * 0.4)
        : baseMaxSpeed;

      // Speed physics
      const accelRate = (125 * car.accel * (r.isNitro ? 1.85 : 1)) * BR.KMH_TO_WORLD;
      const brakeRate = -240 * BR.KMH_TO_WORLD;
      const coastRate = -52 * BR.KMH_TO_WORLD;

      if (accelBtn || r.isNitro) {
        r.speed += accelRate * dt;
      } else if (brakeBtn) {
        r.speed += brakeRate * dt;
      } else {
        r.speed += coastRate * dt;
      }

      // Off-road slowdown
      const offRoad = Math.abs(r.x) > 1.05;
      const offRoadLimit = 95 * BR.KMH_TO_WORLD;
      if (offRoad && r.speed > offRoadLimit) {
        r.speed -= 175 * BR.KMH_TO_WORLD * dt;
      }

      r.speed = clamp(r.speed, 0, effectiveMax);
      const speedRatio = r.speed / baseMaxSpeed;

      // Steering & Drift (responsive OutRun-style arcade handling)
      const steerInput = (rightBtn ? 1 : 0) - (leftBtn ? 1 : 0);
      r.steer += (steerInput - r.steer) * Math.min(1, dt * 15);

      r.isDrifting =
        driftBtn &&
        Math.abs(steerInput) > 0 &&
        speedRatio > 0.3 &&
        !offRoad;

      const steerRate =
        (r.isDrifting ? 2.75 : 2.35) *
        car.handling *
        clamp(0.45 + speedRatio * 0.75, 0.45, 1.15);

      r.x += steerInput * steerRate * dt;

      // Decoupled centrifugal push: smooth & always controllable by player steering!
      const centrifugal = r.isDrifting ? 0.24 : 0.42;
      const push =
        (seg.curve * speedRatio * speedRatio * centrifugal) / biome.grip;
      r.x -= push * dt;

      if (r.isDrifting) {
        r.nitro = Math.min(100, r.nitro + 18 * car.nitroCharge * dt);
        r.score += 120 * r.combo * dt;
      }

      r.x = clamp(r.x, -1.9, 1.9);

      // Advance along track
      const prevZ = r.z;
      const dz = r.speed * dt;
      r.z = (r.z + dz) % this.track.trackLength;
      r.totalDistance += dz;
      r.skyOffset += seg.curve * speedRatio * dt * 45;

      // Base score from speed
      r.score += (r.speed / BR.KMH_TO_WORLD) * dt * 1.8 * r.combo * this.difficulty.scoreMult;

      // Record ghost in Time Trial
      if (this.mode.hasGhost) {
        r.ghostRecordTimer += dt;
        if (r.ghostRecordTimer >= 0.1) {
          r.ghostRecordTimer -= 0.1;
          r.ghostRecording.push({ z: Math.round(r.z), x: Number(r.x.toFixed(3)) });
        }
      }

      // Countdown timer (Classic / Endless / Pursuit)
      if (this.mode.id !== "timetrial" && !this.mode.splitScreen) {
        r.timeLeft = Math.max(0, r.timeLeft - dt);
      }

      // Progress & Finish Line
      if (this.mode.hasFinish) {
        const finishZ = this.track.finishSegment * this.track.segmentLength;
        r.progress = clamp(r.totalDistance / finishZ, 0, 1);
        if (r.totalDistance >= finishZ) {
          r.finished = true;
          r.finishTime = r.elapsed;
          r.score += Math.floor(r.timeLeft * 120);
          r.addPopup("CHEGADA!", "#25d8b1");
        }
      }

      // Checkpoints (Endless & Pursuit)
      if (this.mode.hasCheckpoints) {
        const curSeg = this.track.findSegment(r.z);
        if (curSeg.isCheckpoint && curSeg.index !== r.lastCheckpointSeg) {
          r.lastCheckpointSeg = curSeg.index;
          r.stage++;
          const bonusSec = Math.max(12, Math.round((24 - r.stage * 1.2) * this.difficulty.timeMult));
          r.timeLeft += bonusSec;
          r.score += 1000 * r.stage;
          r.nitro = Math.min(100, r.nitro + 30);
          r.addPopup(`CHECKPOINT +${bonusSec}s!`, "#00f5d4");
          BR.audio.playCheckpoint();
        }
        // Reset checkpoint lock once past it
        if (!curSeg.isCheckpoint && prevZ > r.z) {
          r.lastCheckpointSeg = -1;
        }
      }

      // Collisions & Near-Misses with traffic
      this._checkVehicleInteractions(r, this.track.traffic, false);
      if (this.mode.hasPolice) {
        this._checkVehicleInteractions(r, this.track.police, true);
      }
    }

    _updateTraffic(dt) {
      const len = this.track.trackLength;
      for (let car of this.track.traffic) {
        car.z = (car.z + car.speed * dt) % len;
      }
    }

    _updatePolice(dt) {
      const player = this.racers[0];
      if (!player) return;
      const len = this.track.trackLength;
      const aggro = this.difficulty.policeAggro;
      let closestDist = 99999;

      for (let cop of this.track.police) {
        // Signed circular distance ahead of player
        let dz = cop.z - player.z;
        if (dz > len / 2) dz -= len;
        if (dz < -len / 2) dz += len;

        const absDz = Math.abs(dz);
        if (absDz < closestDist) closestDist = absDz;

        // Respawn police slightly ahead/behind if too far
        if (absDz > 12000) {
          cop.z = (player.z + 5500 + Math.random() * 2500) % len;
          cop.offset = (Math.random() - 0.5) * 1.3;
        } else {
          // Match player speed aggressively to box them in
          const targetSpeed =
            dz > 800
              ? Math.max(95 * BR.KMH_TO_WORLD, player.speed * 0.85)
              : player.speed * (1.06 * aggro) + 35 * BR.KMH_TO_WORLD;
          cop.speed += (targetSpeed - cop.speed) * Math.min(1, dt * 3.5);
          cop.speed = clamp(cop.speed, 80 * BR.KMH_TO_WORLD, 325 * BR.KMH_TO_WORLD);
          cop.z = (cop.z + cop.speed * dt) % len;

          // Steer toward player's lane when close
          if (absDz < 3800) {
            const steerDir = Math.sign(player.x - cop.offset);
            cop.offset += steerDir * dt * 0.72 * aggro;
            cop.offset = clamp(cop.offset, -0.85, 0.85);
          }
        }
      }

      // Siren proximity audio & BUSTED meter
      const prox = clamp(1 - closestDist / 3800, 0, 1);
      BR.audio.updateSiren(prox, dt);

      const playerKmh = player.speed / BR.KMH_TO_WORLD;
      if (closestDist < 1200 && playerKmh < 135) {
        player.bustedMeter = Math.min(1, player.bustedMeter + dt * 0.34 * aggro);
      } else {
        player.bustedMeter = Math.max(0, player.bustedMeter - dt * 0.22);
      }
    }

    _checkVehicleInteractions(r, list, isPolice) {
      const len = this.track.trackLength;
      const now = this.timeElapsed;
      // Align collision Z with the EXACT point where the player car sits on the road!
      const playerZ =
        (r.z + BR.ROAD.CAMERA_HEIGHT * BR.ROAD.CAMERA_DEPTH) % len;

      for (let v of list) {
        let dz = v.z - playerZ;
        if (dz > len / 2) dz -= len;
        if (dz < -len / 2) dz += len;

        const absDz = Math.abs(dz);
        const dx = Math.abs(r.x - v.offset);

        // Tight, fair collision box matching visual car proportions
        if (absDz < 185 && dx < 0.27) {
          if (r.hitCooldown <= 0) {
            r.hitCooldown = 0.65;
            r.speed = Math.min(r.speed * 0.45, 70 * BR.KMH_TO_WORLD);
            r.combo = 1;
            r.shake = 1.0;
            // Push cleanly away from vehicle
            r.x += r.x >= v.offset ? 0.26 : -0.26;
            BR.audio.playCrash();
            r.addPopup(isPolice ? "BATIDA POLICIAL!" : "IMPACTO!", "#ff3b5c");
          }
        }
        // Near-miss / Raspão check!
        else if (
          absDz < 280 &&
          dx >= 0.27 &&
          dx < 0.56 &&
          r.speed > 110 * BR.KMH_TO_WORLD
        ) {
          const lastNM = v.nearMissedBy[r.id] || -10;
          if (now - lastNM > 2.5) {
            v.nearMissedBy[r.id] = now;
            r.combo = Math.min(10, r.combo + 1);
            r.comboTimer = 4.2;
            r.nearMissCount++;
            const pts = (isPolice ? 500 : 250) * r.combo;
            r.score += pts;
            r.nitro = Math.min(100, r.nitro + 18 * r.carConfig.nitroCharge);
            BR.audio.playNearMiss(r.combo);
            r.addPopup(
              isPolice
                ? `DESPISTE! +$${pts} x${r.combo}`
                : `RASPÃO! +${pts} x${r.combo}`,
              "#f4f430"
            );
          }
        }
      }
    }

    _checkEndConditions() {
      if (this.mode.splitScreen) {
        const [p1, p2] = this.racers;
        if (p1.finished || p2.finished) {
          const winner = p1.finished && (!p2.finished || p1.finishTime <= p2.finishTime) ? 1 : 2;
          this._finishRace({
            win: true,
            title: `JOGADOR ${winner} VENCEU!`,
            subtitle: `P1: ${Math.floor(p1.progress * 100)}% • P2: ${Math.floor(p2.progress * 100)}%`,
            racer: winner === 1 ? p1 : p2,
            racers: this.racers,
            winner,
          });
        }
        return;
      }

      const r = this.racers[0];

      // Story Mode: Pursuit bounty goal completed immediately!
      if (
        this.storyChapter &&
        this.storyChapter.goal.type === "pursuit_bounty" &&
        r.score >= this.storyChapter.goal.score
      ) {
        const ch = this.storyChapter;
        const { firstTime } = BR.Storage.completeChapter(ch.id);
        const earnedCredits = firstTime ? ch.reward : Math.round(ch.reward * 0.4);
        BR.Storage.addCredits(earnedCredits);
        this._finishRace({
          win: true,
          title: `${ch.title} — CONCLUÍDO!`,
          subtitle: `Você despistou a polícia e atingiu $${ch.goal.score}!`,
          racer: r,
          earnedCredits,
          storyChapter: ch,
          chapterCleared: true,
        });
        return;
      }

      // Pursuit busted
      if (this.mode.hasPolice && r.bustedMeter >= 1) {
        const earnedCredits = Math.max(40, Math.floor(r.score * 0.04));
        BR.Storage.addCredits(earnedCredits);
        this._finishRace({
          win: false,
          title: "PRESO PELA POLÍCIA!",
          subtitle: `Recompensa acumulada: $${Math.floor(r.score)}`,
          racer: r,
          earnedCredits,
          storyChapter: this.storyChapter,
        });
        return;
      }

      // Finish line reached
      if (this.mode.hasFinish && r.finished) {
        if (this.storyChapter) {
          const ch = this.storyChapter;
          let missionOk = true;
          let failReason = "";
          if (ch.goal.type === "finish_nearmiss" && r.nearMissCount < ch.goal.nearMisses) {
            missionOk = false;
            failReason = `Faltaram raspões (${r.nearMissCount}/${ch.goal.nearMisses}). Tente passar tirando fina!`;
          } else if (ch.goal.type === "finish_score" && r.score < ch.goal.score) {
            missionOk = false;
            failReason = `Pontuação insuficiente (${Math.floor(r.score)}/${ch.goal.score}). Use Drift e combos!`;
          }

          if (missionOk) {
            const { firstTime } = BR.Storage.completeChapter(ch.id);
            const earnedCredits = firstTime ? ch.reward : Math.round(ch.reward * 0.45);
            BR.Storage.addCredits(earnedCredits);
            this._finishRace({
              win: true,
              title: `${ch.title} — VITÓRIA!`,
              subtitle: `Rival ${ch.rival} derrotado em ${BR.formatTime(r.finishTime)}!`,
              racer: r,
              earnedCredits,
              storyChapter: ch,
              chapterCleared: true,
            });
          } else {
            const earnedCredits = Math.max(80, Math.floor(r.score * 0.03));
            BR.Storage.addCredits(earnedCredits);
            this._finishRace({
              win: false,
              title: "MISSÃO INCOMPLETA",
              subtitle: failReason,
              racer: r,
              earnedCredits,
              storyChapter: ch,
            });
          }
          return;
        }

        let isNewRecord = false;
        if (this.mode.hasGhost) {
          BR.Storage.saveGhost(this.biome.id, r.finishTime, r.ghostRecording);
        }
        isNewRecord = BR.Storage.saveRecord(this.mode.id, this.biome.id, {
          score: Math.floor(r.score),
          time: Number(r.finishTime.toFixed(3)),
          stage: r.stage,
          car: r.carConfig.name,
          difficulty: this.difficulty.name,
          date: new Date().toLocaleDateString("pt-BR"),
        });

        const earnedCredits = Math.max(
          150,
          Math.floor(r.score * 0.035 * this.difficulty.scoreMult)
        );
        BR.Storage.addCredits(earnedCredits);

        this._finishRace({
          win: true,
          title: isNewRecord ? "NOVO RECORDE!" : "CORRIDA CONCLUÍDA!",
          subtitle: `Tempo: ${BR.formatTime(r.finishTime)}`,
          racer: r,
          isNewRecord,
          earnedCredits,
        });
        return;
      }

      // Time up
      if (this.mode.id !== "timetrial" && r.timeLeft <= 0) {
        const isNewRecord =
          !this.storyChapter && (this.mode.id === "endless" || this.mode.id === "pursuit")
            ? BR.Storage.saveRecord(this.mode.id, this.biome.id, {
                score: Math.floor(r.score),
                time: Number(r.elapsed.toFixed(2)),
                stage: r.stage,
                car: r.carConfig.name,
                difficulty: this.difficulty.name,
                date: new Date().toLocaleDateString("pt-BR"),
              })
            : false;

        const earnedCredits = Math.max(40, Math.floor(r.score * 0.03));
        BR.Storage.addCredits(earnedCredits);

        this._finishRace({
          win: false,
          title: "TEMPO ESGOTADO!",
          subtitle:
            this.mode.id === "endless"
              ? `Você chegou ao Estágio ${r.stage}`
              : "Tente usar mais Drift e Raspões para ganhar Nitro!",
          racer: r,
          isNewRecord,
          earnedCredits,
          storyChapter: this.storyChapter,
        });
      }
    }

    _finishRace(result) {
      this.state = "ended";
      BR.audio.playFinish(result.win);
      if (this.onFinish) this.onFinish(result);
    }
  }

  BR.GameEngine = GameEngine;
})(window.BredRacing);
