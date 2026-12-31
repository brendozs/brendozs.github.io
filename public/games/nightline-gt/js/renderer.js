// Bred RACING 2.0 — Renderizador Canvas 60 FPS (1P e 2P Tela Dividida)
window.BredRacing = window.BredRacing || {};

(function (BR) {
  class Renderer {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.ctx.imageSmoothingEnabled = false;
      this.images = {};
      this.tintedHero = {};
      this.tintedTraffic = [];
      this.npcSprites = {};
      this.weatherParticles = [];
      this.initWeather();
      this.buildNpcSprites();
    }

    // Crisp offscreen 16-bit pixel-art NPC vehicles (Sedan, Coupe, Taxi, Van, Truck)
    buildNpcSprites() {
      const makeSprite = (w, h, drawFn) => {
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        const x = c.getContext("2d");
        x.imageSmoothingEnabled = false;
        drawFn(x, w, h);
        return c;
      };

      const palettes = [
        { body: "#cbd5e1", dark: "#64748b", hi: "#f8fafc" }, // silver
        { body: "#dc2626", dark: "#7f1d1d", hi: "#f87171" }, // red
        { body: "#2563eb", dark: "#1e3a8a", hi: "#60a5fa" }, // blue
        { body: "#10b981", dark: "#065f46", hi: "#6ee7b7" }, // emerald
        { body: "#f8fafc", dark: "#94a3b8", hi: "#ffffff" }, // pearl
      ];

      this.npcSprites.sedan = palettes.map((pal) =>
        makeSprite(48, 34, (x) => {
          // Tires
          x.fillStyle = "#0b0f19";
          x.fillRect(4, 24, 9, 10);
          x.fillRect(35, 24, 9, 10);
          // Roof & glass
          x.fillStyle = pal.dark;
          x.fillRect(10, 3, 28, 11);
          x.fillStyle = pal.hi;
          x.fillRect(12, 3, 24, 2);
          x.fillStyle = "#38bdf8";
          x.fillRect(12, 6, 24, 7);
          x.fillStyle = "#bae6fd";
          x.fillRect(14, 7, 8, 2);
          // Main body
          x.fillStyle = pal.body;
          x.fillRect(3, 13, 42, 14);
          x.fillStyle = pal.hi;
          x.fillRect(4, 13, 40, 2);
          x.fillStyle = pal.dark;
          x.fillRect(3, 24, 42, 4);
          // Taillights
          x.fillStyle = "#ef4444";
          x.fillRect(5, 16, 10, 5);
          x.fillRect(33, 16, 10, 5);
          x.fillStyle = "#facc15";
          x.fillRect(5, 19, 3, 2);
          x.fillRect(40, 19, 3, 2);
          // License plate & exhaust
          x.fillStyle = "#e2e8f0";
          x.fillRect(19, 18, 10, 5);
          x.fillStyle = "#94a3b8";
          x.fillRect(34, 28, 4, 2);
        })
      );

      this.npcSprites.coupe = palettes.map((pal) =>
        makeSprite(50, 32, (x) => {
          x.fillStyle = "#0b0f19";
          x.fillRect(3, 22, 10, 10);
          x.fillRect(37, 22, 10, 10);
          // Low roof
          x.fillStyle = pal.dark;
          x.fillRect(11, 5, 28, 9);
          x.fillStyle = "#1e293b";
          x.fillRect(13, 7, 24, 6);
          // Spoiler
          x.fillStyle = pal.dark;
          x.fillRect(6, 11, 38, 3);
          x.fillStyle = pal.hi;
          x.fillRect(7, 11, 36, 1);
          // Wide body
          x.fillStyle = pal.body;
          x.fillRect(2, 14, 46, 12);
          x.fillStyle = pal.dark;
          x.fillRect(2, 23, 46, 4);
          // Glowing LED bar
          x.fillStyle = "#ff1e42";
          x.fillRect(5, 16, 40, 4);
          x.fillStyle = "#fca5a5";
          x.fillRect(7, 17, 36, 1);
          // Diffuser & twin exhausts
          x.fillStyle = "#111827";
          x.fillRect(14, 24, 22, 4);
          x.fillStyle = "#cbd5e1";
          x.fillRect(16, 25, 4, 2);
          x.fillRect(30, 25, 4, 2);
        })
      );

      this.npcSprites.taxi = [
        makeSprite(48, 36, (x) => {
          // Roof TAXI sign
          x.fillStyle = "#fef08a";
          x.fillRect(19, 0, 10, 4);
          x.fillStyle = "#111";
          x.fillRect(20, 1, 8, 2);
          // Tires
          x.fillStyle = "#0b0f19";
          x.fillRect(4, 26, 9, 10);
          x.fillRect(35, 26, 9, 10);
          // Roof & glass
          x.fillStyle = "#ca8a04";
          x.fillRect(10, 4, 28, 11);
          x.fillStyle = "#38bdf8";
          x.fillRect(12, 7, 24, 7);
          // Yellow body
          x.fillStyle = "#facc15";
          x.fillRect(3, 15, 42, 14);
          // Checkered stripe
          for (let i = 0; i < 10; i++) {
            x.fillStyle = i % 2 === 0 ? "#111" : "#fff";
            x.fillRect(4 + i * 4, 23, 4, 2);
          }
          x.fillStyle = "#1e293b";
          x.fillRect(3, 26, 42, 4);
          // Taillights & plate
          x.fillStyle = "#ef4444";
          x.fillRect(5, 17, 10, 5);
          x.fillRect(33, 17, 10, 5);
          x.fillStyle = "#fff";
          x.fillRect(19, 18, 10, 4);
        }),
      ];

      this.npcSprites.van = [
        makeSprite(46, 44, (x) => {
          x.fillStyle = "#0b0f19";
          x.fillRect(4, 34, 9, 10);
          x.fillRect(33, 34, 9, 10);
          // Tall kei-van body
          x.fillStyle = "#e2e8f0";
          x.fillRect(4, 4, 38, 32);
          x.fillStyle = "#ffffff";
          x.fillRect(6, 4, 34, 3);
          x.fillStyle = "#38bdf8";
          x.fillRect(4, 22, 38, 4);
          // Rear window
          x.fillStyle = "#1e293b";
          x.fillRect(8, 8, 30, 12);
          x.fillStyle = "#38bdf8";
          x.fillRect(10, 10, 26, 8);
          // Bumper & taillights
          x.fillStyle = "#475569";
          x.fillRect(3, 32, 40, 5);
          x.fillStyle = "#ef4444";
          x.fillRect(5, 25, 6, 7);
          x.fillRect(35, 25, 6, 7);
          x.fillStyle = "#fef08a";
          x.fillRect(18, 28, 10, 4);
        }),
      ];

      this.npcSprites.truck = [
        makeSprite(56, 56, (x) => {
          // Heavy dual tires
          x.fillStyle = "#0b0f19";
          x.fillRect(5, 44, 12, 12);
          x.fillRect(39, 44, 12, 12);
          // Tall cargo box
          x.fillStyle = "#e2e8f0";
          x.fillRect(4, 4, 48, 36);
          x.fillStyle = "#cbd5e1";
          x.fillRect(4, 4, 4, 36);
          x.fillRect(48, 4, 4, 36);
          x.fillStyle = "#94a3b8";
          x.fillRect(27, 6, 2, 32); // rear door seam
          // Blue company stripe
          x.fillStyle = "#2563eb";
          x.fillRect(6, 16, 44, 6);
          // Top red clearance lights
          x.fillStyle = "#ef4444";
          x.fillRect(6, 5, 4, 2);
          x.fillRect(26, 5, 4, 2);
          x.fillRect(46, 5, 4, 2);
          // Underbody & bumper
          x.fillStyle = "#1e293b";
          x.fillRect(4, 40, 48, 8);
          // Red/white hazard stripes
          for (let i = 0; i < 8; i++) {
            x.fillStyle = i % 2 === 0 ? "#ef4444" : "#f8fafc";
            x.fillRect(6 + i * 5.5, 41, 5, 3);
          }
          // Tail lights
          x.fillStyle = "#ff1e42";
          x.fillRect(6, 44, 8, 3);
          x.fillRect(42, 44, 8, 3);
        }),
      ];
    }

    initWeather() {
      this.weatherParticles = [];
      for (let i = 0; i < 110; i++) {
        this.weatherParticles.push({
          x: Math.random(),
          y: Math.random(),
          speed: 0.6 + Math.random() * 0.9,
          size: 1 + Math.random() * 2.5,
        });
      }
    }

    loadAssets(onDone) {
      // 100% Original Assets (Zero legacy CodePen files!)
      const manifest = {
        building_cyber: "images/building_cyber.png",
        building_tower: "images/building_tower.png",
        pine_snow: "images/pine_snow.png",
        neon_pillar: "images/neon_pillar.png",
        billboard_retro: "images/billboard_retro.png",
        prop_palm: "images/prop_palm.png",
        prop_synth_palm: "images/prop_synth_palm.png",
        prop_beach_board: "images/prop_beach_board.png",
        prop_snow_cabin: "images/prop_snow_cabin.png",
        car_popular: "images/car_popular_sheet.png",
        car_civic: "images/car_civic_sheet.png",
        car_ae86: "images/car_ae86_sheet.png",
        car_bredgt: "images/car_bredgt_sheet.png",
        car_rx7: "images/car_rx7_sheet.png",
        car_jdm: "images/car_jdm_sheet.png",
        car_supra: "images/car_supra_sheet.png",
        car_countach: "images/car_countach_sheet.png",
        car_hyper: "images/car_hyper_sheet.png",
      };

      const keys = Object.keys(manifest);
      let loaded = 0;
      const doneOne = () => {
        loaded++;
        if (loaded >= keys.length) {
          this.buildTintedSprites();
          if (onDone) onDone();
        }
      };

      keys.forEach((k) => {
        const img = new Image();
        img.onload = () => {
          this.images[k] = img;
          doneOne();
        };
        img.onerror = () => {
          this.images[k] = null;
          doneOne();
        };
        img.src = manifest[k];
      });
    }

    // Create cached recolored versions of hero.png and car04.png
    buildTintedSprites() {
      if (this.images.hero) {
        Object.values(BR.CARS).forEach((car) => {
          if (car.spriteType === "custom") return;
          const c = document.createElement("canvas");
          c.width = this.images.hero.width;
          c.height = this.images.hero.height;
          const x = c.getContext("2d");
          x.imageSmoothingEnabled = false;
          if ((car.hueRotate || 0) !== 0 || (car.saturate || 1) !== 1) {
            x.filter = `hue-rotate(${car.hueRotate || 0}deg) saturate(${car.saturate || 1})`;
          }
          x.drawImage(this.images.hero, 0, 0);
          x.filter = "none";
          this.tintedHero[car.id] = c;
        });
      }

      // Build real 16-bit pixel-art tinted NPC traffic variants from our crisp car sheets (center frame)!
      const makeNpcVariants = (sheetImg, hues) => {
        if (!sheetImg) return [];
        const fw = Math.floor(sheetImg.width / 3);
        const fh = sheetImg.height;
        return hues.map((h) => {
          const c = document.createElement("canvas");
          c.width = fw;
          c.height = fh;
          const x = c.getContext("2d");
          x.imageSmoothingEnabled = false;
          if (h !== 0) x.filter = `hue-rotate(${h}deg) saturate(1.15)`;
          x.drawImage(sheetImg, fw, 0, fw, fh, 0, 0, fw, fh);
          x.filter = "none";
          return c;
        });
      };

      this.npcSprites.npc_popular = makeNpcVariants(this.images.car_popular, [0, 140, 210, 320]);
      this.npcSprites.npc_civic = makeNpcVariants(this.images.car_civic, [0, 45, 195, 340]);
      this.npcSprites.npc_ae86 = makeNpcVariants(this.images.car_ae86, [0, 180, 290, 40]);
      this.npcSprites.npc_rx7 = makeNpcVariants(this.images.car_rx7, [0, 110, 210, 310]);
    }

    // Project a 3D point into viewport screen coords
    project(p, camX, camY, camZ, camDepth, width, height, roadWidth) {
      p.camera.x = (p.world.x || 0) - camX;
      p.camera.y = (p.world.y || 0) - camY;
      p.camera.z = (p.world.z || 0) - camZ;
      const denom = Math.max(1, p.camera.z);
      p.screen.scale = camDepth / denom;
      p.screen.x = Math.round(
        width / 2 + (p.screen.scale * p.camera.x * width) / 2
      );
      p.screen.y = Math.round(
        height / 2 - (p.screen.scale * p.camera.y * height) / 2
      );
      p.screen.w = Math.round((p.screen.scale * roadWidth * width) / 2);
    }

    drawPoly(ctx, x1, y1, x2, y2, x3, y3, x4, y4, color) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.lineTo(x3, y3);
      ctx.lineTo(x4, y4);
      ctx.closePath();
      ctx.fill();
    }

    renderFrame(engine, dt) {
      const ctx = this.ctx;
      const W = this.canvas.width;
      const H = this.canvas.height;
      ctx.clearRect(0, 0, W, H);

      // Update weather animation
      for (let p of this.weatherParticles) {
        p.y += dt * p.speed * (engine.biome.weather === "rain" ? 2.6 : 0.35);
        p.x -= dt * (engine.biome.weather === "rain" ? 0.35 : 0.08);
        if (p.y > 1) {
          p.y -= 1;
          p.x = Math.random();
        }
        if (p.x < 0) p.x += 1;
      }

      if (engine.mode.splitScreen && engine.racers.length === 2) {
        const halfH = Math.floor(H / 2);
        this.renderViewport(engine, engine.racers[0], 0, 0, W, halfH, 0);
        this.renderViewport(engine, engine.racers[1], 0, halfH, W, H - halfH, 1);

        // Divider bar
        ctx.fillStyle = "#000";
        ctx.fillRect(0, halfH - 3, W, 6);
        ctx.fillStyle = "#25d8b1";
        ctx.fillRect(0, halfH - 1, W, 2);
      } else {
        this.renderViewport(engine, engine.racers[0], 0, 0, W, H, 0);
      }
    }

    renderViewport(engine, racer, vx, vy, vw, vh, racerIndex) {
      const ctx = this.ctx;
      const track = engine.track;
      const biome = engine.biome;
      const segLen = track.segmentLength;
      const roadW = BR.ROAD.ROAD_WIDTH;
      const camH = BR.ROAD.CAMERA_HEIGHT;
      const drawDist = BR.ROAD.DRAW_DISTANCE;

      // Dynamic FOV kick during Nitro
      const nitroBoostDepth = racer.isNitro ? 0.74 : BR.ROAD.CAMERA_DEPTH;

      // Screen shake offset
      const shakeX =
        racer.shake > 0 ? (Math.random() - 0.5) * 14 * racer.shake : 0;
      const shakeY =
        racer.shake > 0 ? (Math.random() - 0.5) * 10 * racer.shake : 0;

      ctx.save();
      ctx.beginPath();
      ctx.rect(vx, vy, vw, vh);
      ctx.clip();
      ctx.translate(vx + shakeX, vy + shakeY);

      const baseSeg = track.findSegment(racer.z);
      const basePercent = (racer.z % segLen) / segLen;
      const playerSeg = track.findSegment(
        racer.z + camH * nitroBoostDepth
      );
      const playerPercent = ((racer.z + camH * nitroBoostDepth) % segLen) / segLen;
      const playerY =
        playerSeg.p1.world.y +
        (playerSeg.p2.world.y - playerSeg.p1.world.y) * playerPercent;

      // Horizon shifts slightly with hills
      const horizonY = Math.round(vh * 0.52);

      // 1. Sky + Sun + Parallax Clouds + Mountains
      this.drawSkyAndBackdrop(ctx, biome, racer.skyOffset, vw, vh, horizonY);

      // 2. Project ALL road segments front-to-back (store clipY on EVERY segment so cars NEVER flicker!)
      let x = 0;
      let dx = -(baseSeg.curve * basePercent);
      let maxy = vh;
      const visibleSegs = [];

      const totalSegs = track.segments.length;
      for (let n = 0; n < drawDist; n++) {
        const segIdx = (baseSeg.index + n) % totalSegs;
        const seg = track.segments[segIdx];
        const looped = segIdx < baseSeg.index;
        const camZ = racer.z - (looped ? track.trackLength : 0);

        this.project(
          seg.p1,
          racer.x * roadW - x,
          playerY + camH,
          camZ,
          nitroBoostDepth,
          vw,
          vh,
          roadW
        );
        this.project(
          seg.p2,
          racer.x * roadW - x - dx,
          playerY + camH,
          camZ,
          nitroBoostDepth,
          vw,
          vh,
          roadW
        );

        x += dx;
        dx += seg.curve;

        seg.clip = maxy;

        if (seg.p1.camera.z > nitroBoostDepth) {
          visibleSegs.push({ seg, n });
        }

        if (
          seg.p1.camera.z <= nitroBoostDepth ||
          seg.p2.screen.y >= seg.p1.screen.y ||
          seg.p2.screen.y >= maxy
        ) {
          continue;
        }

        // Draw grass, rumble, road, lanes
        this.drawSegment(ctx, vw, seg, biome);
        maxy = seg.p2.screen.y;
      }

      // 3. Draw sprites, traffic, police, other player (2P), and ghost back-to-front across ALL visibleSegs
      const segCarsMap = new Map();
      const addCarToMap = (zPos, obj) => {
        const s = track.findSegment(zPos);
        const key = s.index;
        if (!segCarsMap.has(key)) segCarsMap.set(key, []);
        segCarsMap.get(key).push(obj);
      };

      for (let car of track.traffic) {
        addCarToMap(car.z, { kind: "traffic", ref: car });
      }
      for (let cop of track.police) {
        addCarToMap(cop.z, { kind: "police", ref: cop });
      }
      if (engine.mode.splitScreen && engine.racers.length === 2) {
        const other = engine.racers[racerIndex === 0 ? 1 : 0];
        addCarToMap(other.z, { kind: "rival", ref: other });
      }
      if (engine.mode.hasGhost && engine.ghostSample) {
        addCarToMap(engine.ghostSample.z, {
          kind: "ghost",
          ref: engine.ghostSample,
        });
      }

      for (let i = visibleSegs.length - 1; i >= 0; i--) {
        const { seg } = visibleSegs[i];
        const scale = seg.p1.screen.scale;
        const sx = seg.p1.screen.x;
        const sy = seg.p1.screen.y;
        const sw = seg.p1.screen.w;
        const clipY = seg.clip;

        // Static roadside sprites (skip sprites behind/too close to camera to prevent pop-in spikes!)
        if (seg.p1.camera.z >= 360) {
          for (let sp of seg.sprites) {
            this.drawRoadsideSprite(ctx, sp, sx, sy, sw, scale, clipY, biome);
          }
        }

        // Dynamic vehicles on this segment
        const dynList = segCarsMap.get(seg.index);
        if (dynList) {
          for (let item of dynList) {
            this.drawDynamicCar(ctx, item, seg, vw, clipY, biome, engine.timeElapsed);
          }
        }
      }

      // 4. Draw player car + nitro flames + drift sparks
      this.drawPlayerCar(ctx, racer, vw, vh, biome, engine.timeElapsed);

      // 5. Weather overlay (rain / snow)
      if (biome.weather === "rain") {
        this.drawRain(ctx, vw, vh);
      } else if (biome.weather === "snow") {
        this.drawSnow(ctx, vw, vh);
      }

      // 6. Speed lines when fast or nitro
      const speedKmh = racer.speed / BR.KMH_TO_WORLD;
      if (speedKmh > 235 || racer.isNitro) {
        this.drawSpeedLines(ctx, vw, vh, racer.isNitro);
      }

      // 7. Floating popups (RASPÃO, CHECKPOINT, etc.)
      this.drawPopups(ctx, racer, vw, vh);

      // 8. In-canvas Arcade HUD (hidden during menu attract-mode so Title Screen stays crystal clean)
      if (engine.state !== "menu") {
        this.drawHUD(ctx, engine, racer, vw, vh, racerIndex);
      }

      ctx.restore();
    }

    drawSkyAndBackdrop(ctx, biome, skyOffset, vw, vh, horizonY) {
      // Sky gradient
      const grad = ctx.createLinearGradient(0, 0, 0, horizonY);
      grad.addColorStop(0, biome.skyTop);
      grad.addColorStop(0.55, biome.skyMid);
      grad.addColorStop(1, biome.skyBottom);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, vw, horizonY + 4);

      // Original procedural pixel stars (night/synthwave) & parallax clouds
      if (biome.night || biome.id === "synthwave") {
        ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
        for (let s = 0; s < 38; s++) {
          const sx = ((s * 173 + 47 - skyOffset * 0.08) % vw + vw) % vw;
          const sy = ((s * 67 + 19) % Math.max(20, Math.floor(horizonY * 0.62)));
          const sz = s % 5 === 0 ? 3 : 2;
          ctx.fillRect(Math.floor(sx), Math.floor(sy), sz, sz);
        }
      }

      // Layered retro pixel clouds moving in parallax
      ctx.save();
      const cloudCol = biome.night
        ? "rgba(45, 70, 120, 0.35)"
        : biome.id === "synthwave"
        ? "rgba(255, 85, 190, 0.24)"
        : biome.id === "sunset"
        ? "rgba(255, 224, 175, 0.36)"
        : "rgba(255, 255, 255, 0.45)";
      ctx.fillStyle = cloudCol;
      for (let c = 0; c < 7; c++) {
        const cw = 70 + (c % 3) * 38;
        const ch = 12 + (c % 2) * 8;
        const cx = ((c * 195 + 60 - skyOffset * (0.22 + (c % 2) * 0.1)) % (vw + 160) + (vw + 160)) % (vw + 160) - 80;
        const cy = Math.floor(horizonY * (0.14 + (c % 4) * 0.12));
        ctx.fillRect(cx, cy, cw, ch);
        ctx.fillRect(cx + cw * 0.18, cy - ch * 0.55, cw * 0.58, ch * 0.65);
      }
      ctx.restore();

      // Synthwave Sun or Moon
      const sunR = Math.min(vw, vh) * 0.14;
      const sunX = vw * 0.5 - ((skyOffset * 0.12) % 120);
      const sunY = horizonY - sunR * 0.65;
      const sunGrad = ctx.createLinearGradient(sunX, sunY - sunR, sunX, sunY + sunR);
      sunGrad.addColorStop(0, biome.sunColorTop);
      sunGrad.addColorStop(1, biome.sunColorBot);

      ctx.save();
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
      ctx.fill();

      if (biome.sunStripes) {
        ctx.fillStyle = biome.skyMid;
        for (let k = 0; k < 5; k++) {
          const sy = sunY + sunR * (0.12 + k * 0.17);
          const sh = 2 + k * 1.4;
          ctx.fillRect(sunX - sunR - 2, sy, sunR * 2 + 4, sh);
        }
      }
      ctx.restore();

      // Parallax Mountains or Tokyo City Skyline
      if (biome.id === "tokyo") {
        this.drawCitySkyline(ctx, vw, horizonY, skyOffset * 0.28, "#0a1026", 0.34, 18);
        this.drawCitySkyline(ctx, vw, horizonY, skyOffset * 0.55, "#111b3b", 0.22, 24);
      } else {
        this.drawMountainLayer(ctx, vw, horizonY, skyOffset * 0.35, biome.mountainFar, 0.2, 6);
        this.drawMountainLayer(ctx, vw, horizonY, skyOffset * 0.7, biome.mountainNear, 0.12, 9);
      }

      // Base ground below horizon
      ctx.fillStyle = biome.grassDark;
      ctx.fillRect(0, horizonY, vw, vh - horizonY);
    }

    drawCitySkyline(ctx, vw, horizonY, offset, color, maxH, count) {
      const step = vw / count;
      const shift = ((offset % step) + step) % step;
      for (let i = -1; i <= count + 1; i++) {
        const bx = Math.floor(i * step - shift);
        const bw = Math.ceil(step * 0.86);
        const seed = Math.abs(Math.sin(i * 12.9898 + count * 78.233));
        const bh = Math.floor(horizonY * maxH * (0.32 + seed * 0.68));
        ctx.fillStyle = color;
        ctx.fillRect(bx, horizonY - bh, bw, bh + 2);
        // Subtle neon rooftop / window accents
        if (bh > 28) {
          ctx.fillStyle = i % 3 === 0 ? "rgba(0, 245, 212, 0.5)" : "rgba(255, 42, 133, 0.45)";
          ctx.fillRect(bx + 2, horizonY - bh + 2, bw - 4, 2);
          ctx.fillStyle = "rgba(186, 230, 253, 0.24)";
          for (let wy = horizonY - bh + 8; wy < horizonY - 6; wy += 8) {
            ctx.fillRect(bx + 4, wy, bw - 8, 2);
          }
        }
      }
    }

    drawMountainLayer(ctx, vw, horizonY, offset, color, heightRatio, peaks) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, horizonY + 2);
      const step = vw / peaks;
      const shift = ((offset % step) + step) % step;
      for (let i = -1; i <= peaks + 1; i++) {
        const x1 = i * step - shift;
        const peakH =
          horizonY * heightRatio * (0.55 + 0.45 * Math.abs(Math.sin(i * 1.7 + peaks)));
        ctx.lineTo(x1 + step * 0.5, horizonY - peakH);
        ctx.lineTo(x1 + step, horizonY + 2);
      }
      ctx.lineTo(vw, horizonY + 2);
      ctx.closePath();
      ctx.fill();
    }

    drawSegment(ctx, vw, seg, biome) {
      const p1 = seg.p1.screen;
      const p2 = seg.p2.screen;
      const r1 = p1.w / 6;
      const r2 = p2.w / 6;
      const l1 = p1.w / 32;
      const l2 = p2.w / 32;
      const dark = Math.floor(seg.index / BR.ROAD.RUMBLE_LENGTH) % 2 === 1;

      // Ground / Grass / Urban Sidewalk
      if (biome.id === "tokyo") {
        // Dark urban night ground + concrete sidewalks + curb + neon puddle glints
        ctx.fillStyle = dark ? "#0b1020" : "#11182c";
        ctx.fillRect(0, p2.y, vw, p1.y - p2.y);

        // Wide urban sidewalks flanking the road
        const sw1 = p1.w * 2.2;
        const sw2 = p2.w * 2.2;
        const sideCol = dark ? "#1f293d" : "#27334a";
        this.drawPoly(ctx, p1.x - p1.w - r1 - sw1, p1.y, p1.x - p1.w - r1, p1.y, p2.x - p2.w - r2, p2.y, p2.x - p2.w - r2 - sw2, p2.y, sideCol);
        this.drawPoly(ctx, p1.x + p1.w + r1, p1.y, p1.x + p1.w + r1 + sw1, p1.y, p2.x + p2.w + r2 + sw2, p2.y, p2.x + p2.w + r2, p2.y, sideCol);

        // Crisp concrete curb highlight line
        const curbCol = dark ? "#475569" : "#64748b";
        const c1 = Math.max(2, p1.w * 0.045);
        const c2 = Math.max(1, p2.w * 0.045);
        this.drawPoly(ctx, p1.x - p1.w - r1 - c1, p1.y, p1.x - p1.w - r1, p1.y, p2.x - p2.w - r2, p2.y, p2.x - p2.w - r2 - c2, p2.y, curbCol);
        this.drawPoly(ctx, p1.x + p1.w + r1, p1.y, p1.x + p1.w + r1 + c1, p1.y, p2.x + p2.w + r2 + c2, p2.y, p2.x + p2.w + r2, p2.y, curbCol);

        // Subtle wet neon sidewalk reflection strip every few segments
        if (seg.index % 6 === 0) {
          ctx.fillStyle = seg.index % 12 === 0 ? "rgba(0, 245, 212, 0.22)" : "rgba(255, 0, 127, 0.2)";
          ctx.fillRect(0, p2.y, vw, Math.max(1, (p1.y - p2.y) * 0.45));
        }
      } else {
        ctx.fillStyle = seg.color.grass;
        ctx.fillRect(0, p2.y, vw, p1.y - p2.y);

        // Synthwave glowing horizontal perspective grid lines
        if (biome.id === "synthwave" && seg.index % 3 === 0) {
          ctx.fillStyle = "rgba(255, 42, 133, 0.45)";
          ctx.fillRect(0, p2.y, vw, Math.max(1, (p1.y - p2.y) * 0.22));
        }
      }

      // Rumble strips
      this.drawPoly(ctx, p1.x - p1.w - r1, p1.y, p1.x - p1.w, p1.y, p2.x - p2.w, p2.y, p2.x - p2.w - r2, p2.y, seg.color.rumble);
      this.drawPoly(ctx, p1.x + p1.w + r1, p1.y, p1.x + p1.w, p1.y, p2.x + p2.w, p2.y, p2.x + p2.w + r2, p2.y, seg.color.rumble);

      // Road asphalt
      let roadColor = seg.color.road;
      if (seg.isFinish) {
        roadColor = seg.index % 2 === 0 ? "#ffffff" : "#111111";
      } else if (seg.isCheckpoint) {
        roadColor = "#00f5d4";
      }
      this.drawPoly(ctx, p1.x - p1.w, p1.y, p1.x + p1.w, p1.y, p2.x + p2.w, p2.y, p2.x - p2.w, p2.y, roadColor);

      // Wet neon asphalt shimmer in Tokyo
      if (biome.id === "tokyo" && !seg.isFinish && !seg.isCheckpoint && seg.index % 5 === 0) {
        const refCol = seg.index % 10 === 0 ? "rgba(0, 245, 212, 0.14)" : "rgba(255, 42, 133, 0.12)";
        this.drawPoly(ctx, p1.x - p1.w * 0.85, p1.y, p1.x - p1.w * 0.55, p1.y, p2.x - p2.w * 0.55, p2.y, p2.x - p2.w * 0.85, p2.y, refCol);
        this.drawPoly(ctx, p1.x + p1.w * 0.55, p1.y, p1.x + p1.w * 0.85, p1.y, p2.x + p2.w * 0.85, p2.y, p2.x + p2.w * 0.55, p2.y, refCol);
      }

      // Lane dashes (3 lanes -> 2 dividers)
      if (seg.color.lane && !seg.isFinish && !seg.isCheckpoint) {
        const lanew1 = (p1.w * 2) / BR.ROAD.LANES;
        const lanew2 = (p2.w * 2) / BR.ROAD.LANES;
        let lx1 = p1.x - p1.w + lanew1;
        let lx2 = p2.x - p2.w + lanew2;
        for (let lane = 1; lane < BR.ROAD.LANES; lane++, lx1 += lanew1, lx2 += lanew2) {
          this.drawPoly(
            ctx,
            lx1 - l1 / 2,
            p1.y,
            lx1 + l1 / 2,
            p1.y,
            lx2 + l2 / 2,
            p2.y,
            lx2 - l2 / 2,
            p2.y,
            seg.color.lane
          );
        }
      }
    }

    drawRoadsideSprite(ctx, sp, sx, sy, sw, scale, clipY, biome) {
      if (sy <= 0) return;

      if (sp.type === "finish") {
        // 100% Original Neon Checkered Finish Arch
        const w = sw * 2.55;
        const h = w * 0.5;
        const dx = sx - w / 2;
        const dy = sy - h;
        if (dy >= clipY) return;
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, this.canvas.width, clipY);
        ctx.clip();
        const pillarW = Math.max(5, w * 0.065);
        // Metallic support trusses
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(dx, dy, pillarW, h);
        ctx.fillRect(dx + w - pillarW, dy, pillarW, h);
        ctx.fillStyle = "#25d8b1";
        ctx.fillRect(dx + pillarW * 0.3, dy, pillarW * 0.25, h);
        ctx.fillRect(dx + w - pillarW * 0.55, dy, pillarW * 0.25, h);
        // Checkered top banner
        const bannerH = h * 0.32;
        const cols = 14;
        const rows = 3;
        const cellW = w / cols;
        const cellH = bannerH / rows;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            ctx.fillStyle = (r + c) % 2 === 0 ? "#ffffff" : "#111827";
            ctx.fillRect(dx + c * cellW, dy + r * cellH, Math.ceil(cellW), Math.ceil(cellH));
          }
        }
        // Neon border + FINISH text
        ctx.strokeStyle = "#ff2a85";
        ctx.lineWidth = Math.max(2, w * 0.014);
        ctx.strokeRect(dx, dy, w, bannerH);
        if (w > 90) {
          ctx.fillStyle = "#090412";
          ctx.fillRect(sx - w * 0.28, dy + bannerH * 0.16, w * 0.56, bannerH * 0.68);
          ctx.fillStyle = "#f4f430";
          ctx.font = `bold ${Math.max(8, Math.floor(bannerH * 0.45))}px "Press Start 2P", monospace`;
          ctx.textAlign = "center";
          ctx.fillText("FINISH", sx, dy + bannerH * 0.66);
        }
        ctx.restore();
        return;
      }

      if (sp.type === "checkpoint") {
        const w = sw * 2.5;
        const h = w * 0.45;
        const dx = sx - w / 2;
        const dy = sy - h;
        if (dy >= clipY) return;
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, this.canvas.width, clipY);
        ctx.clip();
        const pillarW = Math.max(4, w * 0.06);
        ctx.fillStyle = "#00f5d4";
        ctx.fillRect(dx, dy, pillarW, h);
        ctx.fillRect(dx + w - pillarW, dy, pillarW, h);
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(dx, dy, w, h * 0.28);
        ctx.strokeStyle = "#f4f430";
        ctx.lineWidth = Math.max(1, w * 0.015);
        ctx.strokeRect(dx, dy, w, h * 0.28);
        if (w > 85) {
          ctx.fillStyle = "#f4f430";
          ctx.font = `bold ${Math.max(8, Math.floor(h * 0.14))}px "Press Start 2P", monospace`;
          ctx.textAlign = "center";
          ctx.fillText("CHECKPOINT", sx, dy + h * 0.2);
        }
        ctx.restore();
        return;
      }

      // Anchor inner edge outside the road/rumble strip so wide sprites NEVER overlap the asphalt!
      const isLeft = sp.offset < 0;
      const anchorX = sx + sw * sp.offset;
      const placeX = (w) => (isLeft ? anchorX - w : anchorX);
      const baseSize = sw * 0.38;
      if (baseSize < 4 || baseSize > this.canvas.width * 0.55) return;

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, this.canvas.width, clipY);
      ctx.clip();

      if (sp.type === "synth_palm" && this.images.prop_synth_palm) {
        const img = this.images.prop_synth_palm;
        const w = baseSize * 1.18;
        const h = w * (img.height / img.width);
        ctx.drawImage(img, placeX(w), sy - h, w, h);
      } else if (sp.type === "palm" && this.images.prop_palm) {
        const img = this.images.prop_palm;
        const w = baseSize * 1.18;
        const h = w * (img.height / img.width);
        ctx.drawImage(img, placeX(w), sy - h, w, h);
      } else if (sp.type === "beach_board" && this.images.prop_beach_board) {
        const img = this.images.prop_beach_board;
        const w = baseSize * 1.05;
        const h = w * (img.height / img.width);
        ctx.drawImage(img, placeX(w), sy - h, w, h);
      } else if (sp.type === "pine" && this.images.pine_snow) {
        const img = this.images.pine_snow;
        const w = baseSize * 1.25;
        const h = w * (img.height / img.width);
        ctx.drawImage(img, placeX(w), sy - h, w, h);
      } else if (sp.type === "snow_cabin" && this.images.prop_snow_cabin) {
        const img = this.images.prop_snow_cabin;
        const w = baseSize * 1.45;
        const h = w * (img.height / img.width);
        ctx.drawImage(img, placeX(w), sy - h, w, h);
      } else if (sp.type === "neon_pillar" && this.images.neon_pillar) {
        const img = this.images.neon_pillar;
        const h = baseSize * 1.75;
        const w = h * (img.width / img.height);
        ctx.drawImage(img, placeX(w), sy - h, w, h);
      } else if (
        (sp.type === "building_cyber" || sp.type === "building_tower" || sp.type === "building") &&
        (this.images[sp.type] || this.images.building_cyber)
      ) {
        const img = this.images[sp.type] || this.images.building_cyber;
        const h = baseSize * (sp.type === "building_tower" ? 2.45 : 2.85);
        const w = h * (img.width / img.height);
        ctx.drawImage(img, placeX(w), sy - h, w, h);
      } else if (sp.type === "billboard" && this.images.billboard_retro) {
        const img = this.images.billboard_retro;
        const w = baseSize * 1.55;
        const h = w * (img.height / img.width);
        ctx.drawImage(img, placeX(w), sy - h, w, h);
      } else if (sp.type === "sign_left" || sp.type === "sign_right") {
        const w = baseSize * 0.58;
        const h = baseSize * 0.72;
        const sx0 = placeX(w);
        const cx0 = sx0 + w / 2;
        ctx.fillStyle = "#94a3b8";
        ctx.fillRect(cx0 - w * 0.08, sy - h * 0.55, w * 0.16, h * 0.55);
        ctx.fillStyle = "#facc15";
        ctx.fillRect(sx0, sy - h, w, h * 0.5);
        ctx.fillStyle = "#111";
        ctx.font = `bold ${Math.max(6, Math.floor(h * 0.34))}px monospace`;
        ctx.textAlign = "center";
        ctx.fillText(sp.type === "sign_right" ? ">>" : "<<", cx0, sy - h * 0.64);
      } else if (this.images.tree) {
        const w = baseSize * 1.1;
        const h = w * (this.images.tree.height / this.images.tree.width);
        ctx.drawImage(this.images.tree, placeX(w), sy - h, w, h);
      }

      ctx.restore();
    }

    drawDynamicCar(ctx, item, seg, vw, clipY, biome, timeElapsed) {
      // Only skip cars actually behind the camera lens; every car near playerZ (~882) is 100% visible!
      if (seg.p1.camera.z < 260) return;

      const p1 = seg.p1.screen;
      const p2 = seg.p2.screen;
      const segLen = BR.ROAD.SEGMENT_LENGTH;
      const zVal = item.ref.z !== undefined ? item.ref.z : 0;
      const pct = (((zVal % segLen) + segLen) % segLen) / segLen;

      // Smooth 60 FPS sub-segment interpolation!
      const sx = p1.x + (p2.x - p1.x) * pct;
      const sy = p1.y + (p2.y - p1.y) * pct;
      const sw = p1.w + (p2.w - p1.w) * pct;

      const vType = item.ref.vType || "sedan";
      // Realistic arcade proportions matching player car width (~180px at camera.z ~880 -> 0.19 * sw)
      const widthMult =
        item.kind === "traffic" && vType === "truck"
          ? 0.23
          : item.kind === "traffic" && vType === "van"
          ? 0.2
          : 0.19;

      const carW = sw * widthMult;
      if (carW < 2.5 || carW > vw * 0.28) return;

      const offset = item.ref.offset !== undefined ? item.ref.offset : item.ref.x;
      const centerX = sx + sw * offset;
      const destX = centerX - carW / 2;

      // Pick sprite & natural aspect ratio (no more giant car04.png!)
      let sprite = null;
      let carH = carW * 0.68;

      if (item.kind === "traffic") {
        const pool = this.npcSprites[vType] || this.npcSprites.sedan;
        sprite = pool[item.ref.colorIdx % pool.length];
        if (sprite) carH = carW * (sprite.height / sprite.width);
      }

      const destY = sy - carH;
      if (destY >= clipY) return;

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, vw, clipY);
      ctx.clip();

      if (item.kind === "ghost") {
        ctx.globalAlpha = 0.45;
        const gSprite = this.images.car_hyper || this.images.hero;
        if (gSprite) {
          const fw = gSprite.width / 3;
          const fh = gSprite.height;
          const h = carW * (fh / fw);
          ctx.drawImage(gSprite, fw, 0, fw, fh, destX, sy - h, carW, h);
        }
        if (carW > 30) {
          ctx.globalAlpha = 0.85;
          ctx.fillStyle = "#38bdf8";
          ctx.font = `bold ${Math.max(7, Math.floor(carW * 0.16))}px "Press Start 2P", monospace`;
          ctx.textAlign = "center";
          ctx.fillText("GHOST", centerX, destY - 4);
        }
        ctx.restore();
        return;
      }

      if (item.kind === "rival") {
        const cfg = item.ref.carConfig;
        const rSprite =
          cfg.spriteType === "custom" && this.images[cfg.spriteKey]
            ? this.images[cfg.spriteKey]
            : this.tintedHero[cfg.id] || this.images.hero;
        if (rSprite) {
          const fw = rSprite.width / 3;
          const fh = rSprite.height;
          const h = carW * (fh / fw);
          ctx.drawImage(rSprite, fw, 0, fw, fh, destX, sy - h, carW, h);
        }
        if (carW > 28) {
          ctx.fillStyle = item.ref.id === 1 ? "#25d8b1" : "#f4f430";
          ctx.font = `bold ${Math.max(7, Math.floor(carW * 0.17))}px "Press Start 2P", monospace`;
          ctx.textAlign = "center";
          ctx.fillText("P" + item.ref.id, centerX, destY - 4);
        }
        ctx.restore();
        return;
      }

      if (item.kind === "police") {
        // Police Cruiser with flashing red/blue lightbar
        ctx.fillStyle = "rgba(0,0,0,0.45)";
        ctx.fillRect(destX + carW * 0.05, sy - 3, carW * 0.9, 4);
        ctx.fillStyle = "#111827";
        ctx.fillRect(destX, destY + carH * 0.28, carW, carH * 0.65);
        ctx.fillStyle = "#f8fafc";
        ctx.fillRect(destX + carW * 0.12, destY + carH * 0.08, carW * 0.76, carH * 0.34);
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(destX + carW * 0.2, destY + carH * 0.14, carW * 0.6, carH * 0.18);
        ctx.fillStyle = "#000";
        ctx.fillRect(destX + carW * 0.05, destY + carH * 0.82, carW * 0.2, carH * 0.18);
        ctx.fillRect(destX + carW * 0.75, destY + carH * 0.82, carW * 0.2, carH * 0.18);
        const flash = Math.floor(timeElapsed * 10 + item.ref.sirenPhase) % 2 === 0;
        const leftCol = flash ? "#ff1e42" : "#2563eb";
        const rightCol = flash ? "#2563eb" : "#ff1e42";
        ctx.fillStyle = leftCol;
        ctx.fillRect(destX + carW * 0.22, destY, carW * 0.26, carH * 0.12);
        ctx.fillStyle = rightCol;
        ctx.fillRect(destX + carW * 0.52, destY, carW * 0.26, carH * 0.12);

        ctx.globalAlpha = 0.32;
        ctx.fillStyle = leftCol;
        ctx.beginPath();
        ctx.arc(destX + carW * 0.32, destY + carH * 0.05, carW * 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = rightCol;
        ctx.beginPath();
        ctx.arc(destX + carW * 0.68, destY + carH * 0.05, carW * 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return;
      }

      // Ground shadow under NPC car
      ctx.fillStyle = "rgba(0,0,0,0.4)";
      ctx.fillRect(destX + carW * 0.06, sy - 3, carW * 0.88, 4);

      // Draw varied NPC vehicle sprite
      if (sprite) {
        ctx.drawImage(sprite, destX, destY, carW, carH);
      } else {
        ctx.fillStyle = "#f97316";
        ctx.fillRect(destX, destY, carW, carH);
      }

      // Tail lights glow at night
      if (biome.night) {
        ctx.fillStyle = "rgba(255, 40, 60, 0.55)";
        ctx.fillRect(destX + carW * 0.1, destY + carH * 0.6, carW * 0.18, carH * 0.12);
        ctx.fillRect(destX + carW * 0.72, destY + carH * 0.6, carW * 0.18, carH * 0.12);
      }

      ctx.restore();
    }

    drawPlayerCar(ctx, racer, vw, vh, biome, timeElapsed) {
      const cfg = racer.carConfig;
      const isCustom = cfg.spriteType === "custom" && this.images[cfg.spriteKey];
      const sprite = isCustom
        ? this.images[cfg.spriteKey]
        : this.tintedHero[cfg.id] || this.images.hero;

      const scale = vh < 320 ? 1.15 : 1.65;
      const drawW = 110 * scale;
      // All player car sprites (both hero.png and *_sheet.png) are 3-frame horizontal sheets [LEFT | CENTER | RIGHT]
      const frameW = sprite ? sprite.width / 3 : 110;
      const frameH = sprite ? sprite.height : 56;
      const drawH = drawW * (frameH / frameW);

      // Subtle engine vibration & road bounce
      const speedRatio = racer.speed / (cfg.maxSpeed * BR.KMH_TO_WORLD);
      const bounce =
        speedRatio > 0.05
          ? Math.sin(timeElapsed * 42) * (1.2 + speedRatio * 2.2) +
            (Math.abs(racer.x) > 1.0 ? Math.sin(timeElapsed * 70) * 3 : 0)
          : 0;

      const cx = vw / 2;
      const cy = vh - drawH * 0.56 + bounce;

      // Night headlights cone
      if (biome.night) {
        ctx.save();
        const beam = ctx.createLinearGradient(cx, cy - drawH * 0.3, cx, vh * 0.5);
        beam.addColorStop(0, "rgba(220, 245, 255, 0.25)");
        beam.addColorStop(1, "rgba(220, 245, 255, 0)");
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.moveTo(cx - drawW * 0.35, cy - drawH * 0.2);
        ctx.lineTo(cx + drawW * 0.35, cy - drawH * 0.2);
        ctx.lineTo(cx + drawW * 1.1, vh * 0.52);
        ctx.lineTo(cx - drawW * 1.1, vh * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Ground shadow
      ctx.fillStyle = "rgba(0,0,0,0.45)";
      ctx.beginPath();
      ctx.ellipse(cx, cy + drawH * 0.44, drawW * 0.48, drawH * 0.14, 0, 0, Math.PI * 2);
      ctx.fill();

      // Drift smoke & sparks behind tires
      if (racer.isDrifting && speedRatio > 0.25) {
        for (let i = 0; i < 6; i++) {
          const side = i % 2 === 0 ? -1 : 1;
          const px = cx + side * drawW * 0.34 + (Math.random() - 0.5) * 18;
          const py = cy + drawH * 0.4 + Math.random() * 14;
          ctx.fillStyle = i < 3 ? "rgba(255, 220, 80, 0.9)" : "rgba(220, 220, 240, 0.5)";
          ctx.fillRect(px, py, 4 + Math.random() * 4, 4 + Math.random() * 4);
        }
      }

      ctx.save();
      ctx.translate(cx, cy);
      if (racer.isDrifting) {
        ctx.rotate(racer.steer * 0.1);
      }

      if (sprite) {
        // 3-frame turning animation (0 = left, 1 = straight, 2 = right) matching hero.png!
        let frameIdx = 1;
        if (racer.steer < -0.15) frameIdx = 0;
        else if (racer.steer > 0.15) frameIdx = 2;
        ctx.drawImage(
          sprite,
          frameIdx * frameW,
          0,
          frameW,
          frameH,
          -drawW / 2,
          -drawH / 2,
          drawW,
          drawH
        );
      } else {
        ctx.fillStyle = cfg.color;
        ctx.fillRect(-drawW / 2, -drawH / 2, drawW, drawH);
      }

      // Nitro exhaust flames
      if (racer.isNitro) {
        const fl = 14 + Math.random() * 18;
        [-0.17, 0.17].forEach((ex) => {
          ctx.fillStyle = "#00f5ff";
          ctx.beginPath();
          ctx.moveTo(drawW * ex - 7, drawH * 0.33);
          ctx.lineTo(drawW * ex + 7, drawH * 0.33);
          ctx.lineTo(drawW * ex, drawH * 0.33 + fl);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.moveTo(drawW * ex - 3, drawH * 0.33);
          ctx.lineTo(drawW * ex + 3, drawH * 0.33);
          ctx.lineTo(drawW * ex, drawH * 0.33 + fl * 0.55);
          ctx.closePath();
          ctx.fill();
        });
      }

      ctx.restore();
    }

    drawRain(ctx, vw, vh) {
      ctx.strokeStyle = "rgba(180, 225, 255, 0.45)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let p of this.weatherParticles) {
        const x = p.x * vw;
        const y = p.y * vh;
        ctx.moveTo(x, y);
        ctx.lineTo(x - 6, y + 18);
      }
      ctx.stroke();
    }

    drawSnow(ctx, vw, vh) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
      for (let p of this.weatherParticles) {
        ctx.beginPath();
        ctx.arc(p.x * vw, p.y * vh, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    drawSpeedLines(ctx, vw, vh, isNitro) {
      ctx.save();
      ctx.strokeStyle = isNitro
        ? "rgba(0, 245, 255, 0.38)"
        : "rgba(255, 255, 255, 0.22)";
      ctx.lineWidth = isNitro ? 2.5 : 1.5;
      const cx = vw / 2;
      const cy = vh * 0.48;
      for (let i = 0; i < (isNitro ? 16 : 8); i++) {
        const ang = Math.random() * Math.PI * 2;
        const r1 = vw * (0.28 + Math.random() * 0.12);
        const r2 = vw * 0.62;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1 * 0.65);
        ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2 * 0.65);
        ctx.stroke();
      }
      ctx.restore();
    }

    drawPopups(ctx, racer, vw, vh) {
      ctx.save();
      ctx.textAlign = "center";
      for (let pop of racer.popups) {
        const alpha = Math.min(1, pop.life / 0.5);
        ctx.globalAlpha = alpha;
        const py = vh * 0.34 - (1.2 - pop.life) * 42;
        ctx.font = `bold ${vh < 320 ? 11 : 15}px "Press Start 2P", monospace`;
        ctx.fillStyle = "#000";
        ctx.fillText(pop.text, vw / 2 + 2, py + 2);
        ctx.fillStyle = pop.color || "#f4f430";
        ctx.fillText(pop.text, vw / 2, py);
      }
      ctx.restore();
    }

    drawHUD(ctx, engine, racer, vw, vh, racerIndex) {
      const compact = vh < 320 || vw < 620;
      const pad = compact ? 10 : 16;
      const fontSm = compact ? 8 : 11;
      const fontMd = compact ? 11 : 16;

      ctx.save();
      ctx.textBaseline = "top";

      // Top translucent bar
      ctx.fillStyle = "rgba(10, 6, 24, 0.58)";
      ctx.fillRect(0, 0, vw, compact ? 36 : 46);

      const drawStat = (label, val, x, color, align = "left") => {
        ctx.textAlign = align;
        ctx.font = `bold ${fontSm}px "Press Start 2P", monospace`;
        ctx.fillStyle = "#94a3b8";
        ctx.fillText(label, x, compact ? 4 : 6);
        ctx.font = `bold ${fontMd}px "Press Start 2P", monospace`;
        ctx.fillStyle = color;
        ctx.fillText(val, x, compact ? 16 : 22);
      };

      // Left: Time or Stage
      if (engine.mode.id === "timetrial") {
        drawStat("TEMPO", BR.formatTime(racer.elapsed), pad, "#38bdf8");
      } else if (engine.mode.id === "pursuit") {
        drawStat("RECOMPENSA", "$" + Math.floor(racer.score), pad, "#f4f430");
      } else if (engine.mode.splitScreen) {
        drawStat(
          racerIndex === 0 ? "JOGADOR 1" : "JOGADOR 2",
          Math.min(100, Math.floor((racer.progress || 0) * 100)) + "%",
          pad,
          racerIndex === 0 ? "#25d8b1" : "#f4f430"
        );
      } else {
        const tCol = racer.timeLeft <= 10 ? "#ff3b5c" : "#f4f430";
        drawStat("TEMPO", Math.ceil(racer.timeLeft) + "s", pad, tCol);
      }

      // Center: Score / Stage / Ghost diff
      if (engine.mode.id === "endless") {
        drawStat(
          "ESTÁGIO " + racer.stage,
          String(Math.floor(racer.score)).padStart(7, "0"),
          vw / 2,
          "#ffffff",
          "center"
        );
      } else if (engine.mode.id === "timetrial") {
        const best = engine.bestGhostTime
          ? BR.formatTime(engine.bestGhostTime)
          : "--'--\"---";
        drawStat("RECORDE GHOST", best, vw / 2, "#25d8b1", "center");
      } else if (engine.mode.id === "pursuit") {
        drawStat(
          "TEMPO",
          Math.ceil(racer.timeLeft) + "s",
          vw / 2,
          racer.timeLeft <= 10 ? "#ff3b5c" : "#ffffff",
          "center"
        );
      } else {
        drawStat(
          "PONTOS",
          String(Math.floor(racer.score)).padStart(7, "0"),
          vw / 2,
          "#ffffff",
          "center"
        );
      }

      // Right: Progress or Combo
      if (racer.combo > 1) {
        drawStat(
          "COMBO",
          "x" + racer.combo,
          vw - pad,
          "#ff2a85",
          "right"
        );
      } else if (engine.mode.hasFinish) {
        const pct = Math.min(100, Math.floor((racer.progress || 0) * 100));
        drawStat("PISTA", pct + "%", vw - pad, "#25d8b1", "right");
      } else {
        drawStat("NÍVEL", "x" + racer.stage, vw - pad, "#c084fc", "right");
      }

      // Pursuit BUSTED meter
      if (engine.mode.hasPolice && racer.bustedMeter > 0) {
        const bw = 220;
        const bh = 14;
        const bx = vw / 2 - bw / 2;
        const by = (compact ? 40 : 56);
        ctx.fillStyle = "rgba(0,0,0,0.75)";
        ctx.fillRect(bx - 3, by - 3, bw + 6, bh + 6);
        ctx.fillStyle = racer.bustedMeter > 0.65 ? "#ff1e42" : "#f97316";
        ctx.fillRect(bx, by, bw * Math.min(1, racer.bustedMeter), bh);
        ctx.font = `bold 9px "Press Start 2P", monospace`;
        ctx.fillStyle = "#fff";
        ctx.textAlign = "center";
        ctx.fillText("PERIGO DE CAPTURA!", vw / 2, by + 2);
      } else if (engine.storyChapter) {
        // Subtle responsive mission banner in Story Mode
        const ch = engine.storyChapter;
        let goalProgress = ch.goalText;
        if (ch.goal.type === "finish_nearmiss") {
          goalProgress = `RASPÕES ${racer.nearMissCount}/${ch.goal.nearMisses} + CHEGADA`;
        } else if (ch.goal.type === "finish_score") {
          goalProgress = `${Math.floor(racer.score)}/${ch.goal.score} PTS + CHEGADA`;
        } else if (ch.goal.type === "pursuit_bounty") {
          goalProgress = `RECOMPENSA $${Math.floor(racer.score)}/$${ch.goal.score}`;
        } else {
          goalProgress = `CRUZE A LINHA DE CHEGADA`;
        }
        const bw = Math.min(460, vw - 20);
        const by = compact ? 40 : 50;
        ctx.fillStyle = "rgba(15, 6, 30, 0.72)";
        ctx.fillRect(vw / 2 - bw / 2, by, bw, 20);
        ctx.strokeStyle = "#ff9f1c";
        ctx.lineWidth = 1;
        ctx.strokeRect(vw / 2 - bw / 2, by, bw, 20);
        ctx.font = `bold ${compact ? 7.5 : 9}px "Press Start 2P", monospace`;
        ctx.fillStyle = "#ff9f1c";
        ctx.textAlign = "center";
        ctx.fillText(goalProgress, vw / 2, by + 6);
      }

      // Bottom-left: Speedometer
      const kmh = Math.floor(racer.speed / BR.KMH_TO_WORLD);
      ctx.textAlign = "left";
      ctx.font = `bold ${compact ? 18 : 26}px "Press Start 2P", monospace`;
      ctx.fillStyle = "#000";
      ctx.fillText(String(kmh).padStart(3, "0"), pad + 2, vh - (compact ? 26 : 38) + 2);
      ctx.fillStyle = racer.isNitro ? "#00f5ff" : "#ff4d4d";
      ctx.fillText(String(kmh).padStart(3, "0"), pad, vh - (compact ? 26 : 38));
      ctx.font = `bold ${compact ? 9 : 11}px "Press Start 2P", monospace`;
      ctx.fillStyle = "#fab453";
      ctx.fillText("km/h", pad + (compact ? 62 : 90), vh - (compact ? 18 : 24));

      // Bottom-right: Nitro bar
      const nw = compact ? 120 : 170;
      const nh = compact ? 12 : 16;
      const nx = vw - pad - nw;
      const ny = vh - pad - nh;
      ctx.textAlign = "right";
      ctx.font = `bold ${fontSm}px "Press Start 2P", monospace`;
      ctx.fillStyle = racer.isNitro ? "#00f5ff" : "#cbd5e1";
      ctx.fillText(racer.isDrifting ? "DRIFT +NITRO" : "NITRO", vw - pad, ny - (compact ? 13 : 16));

      ctx.fillStyle = "rgba(0,0,0,0.7)";
      ctx.fillRect(nx - 2, ny - 2, nw + 4, nh + 4);
      const nGrad = ctx.createLinearGradient(nx, ny, nx + nw, ny);
      nGrad.addColorStop(0, "#00f5ff");
      nGrad.addColorStop(1, "#ff2a85");
      ctx.fillStyle = nGrad;
      ctx.fillRect(nx, ny, nw * Math.max(0, Math.min(1, racer.nitro / 100)), nh);
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(nx, ny, nw, nh);

      // Countdown overlay (3, 2, 1, VAI!)
      if (engine.countdownText) {
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `bold ${compact ? 32 : 58}px "Press Start 2P", monospace`;
        ctx.fillStyle = "#000";
        ctx.fillText(engine.countdownText, vw / 2 + 4, vh / 2 + 4);
        ctx.fillStyle = engine.countdownText === "VAI!" ? "#25d8b1" : "#f4f430";
        ctx.fillText(engine.countdownText, vw / 2, vh / 2);
      }

      ctx.restore();
    }
  }

  BR.Renderer = Renderer;
})(window.BredRacing);
