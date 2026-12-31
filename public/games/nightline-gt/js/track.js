// Bred RACING 2.0 — Gerador de Pistas Pseudo-3D, Tráfego e Polícia
window.BredRacing = window.BredRacing || {};

(function (BR) {
  function easeIn(a, b, p) {
    return a + (b - a) * Math.pow(p, 2);
  }
  function easeInOut(a, b, p) {
    return a + (b - a) * (-Math.cos(p * Math.PI) / 2 + 0.5);
  }

  // Deterministic PRNG so Time Trial tracks are consistent per biome
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashStr(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  class Track {
    constructor(mode, biome, difficulty) {
      this.mode = mode;
      this.biome = biome;
      this.difficulty = difficulty;
      this.segments = [];
      this.traffic = [];
      this.police = [];
      this.segmentLength = BR.ROAD.SEGMENT_LENGTH;
      this.rumbleLength = BR.ROAD.RUMBLE_LENGTH;
      this.trackLength = 0;
      this.finishSegment = -1;

      const seed =
        mode.id === "timetrial"
          ? hashStr(biome.id + "_tt_v2")
          : (Date.now() ^ hashStr(biome.id + mode.id)) >>> 0;
      this.rand = mulberry32(seed);

      this.build();
    }

    lastY() {
      return this.segments.length === 0
        ? 0
        : this.segments[this.segments.length - 1].p2.world.y;
    }

    addSegment(curve, y) {
      const n = this.segments.length;
      const segLen = this.segmentLength;
      const dark = Math.floor(n / this.rumbleLength) % 2 === 1;
      const b = this.biome;

      this.segments.push({
        index: n,
        p1: {
          world: { y: this.lastY(), z: n * segLen },
          camera: {},
          screen: {},
        },
        p2: {
          world: { y: y, z: (n + 1) * segLen },
          camera: {},
          screen: {},
        },
        curve: curve,
        sprites: [],
        cars: [],
        color: {
          road: dark ? b.roadDark : b.roadLight,
          grass: dark ? b.grassDark : b.grassLight,
          rumble: dark ? b.rumbleDark : b.rumbleLight,
          lane: dark ? null : b.laneColor,
        },
        isFinish: false,
        isCheckpoint: false,
        checkpointId: 0,
      });
    }

    addRoad(enter, hold, leave, curve, y) {
      const startY = this.lastY();
      const endY = startY + y * this.segmentLength;
      const total = enter + hold + leave;
      for (let n = 0; n < enter; n++) {
        this.addSegment(
          easeIn(0, curve, n / enter),
          easeInOut(startY, endY, n / total)
        );
      }
      for (let n = 0; n < hold; n++) {
        this.addSegment(curve, easeInOut(startY, endY, (enter + n) / total));
      }
      for (let n = 0; n < leave; n++) {
        this.addSegment(
          easeInOut(curve, 0, n / leave),
          easeInOut(startY, endY, (enter + hold + n) / total)
        );
      }
    }

    build() {
      const targetSegs = this.mode.trackLength;
      const r = this.rand;

      // Safe straight start
      this.addRoad(10, 40, 10, 0, 0);

      while (this.segments.length < targetSegs - 100) {
        const pick = r();
        const enter = 15 + Math.floor(r() * 20);
        const hold = 25 + Math.floor(r() * 45);
        const leave = 15 + Math.floor(r() * 20);

        if (pick < 0.22) {
          // Straight with rolling hill
          const hill = (r() > 0.5 ? 1 : -1) * (18 + Math.floor(r() * 28));
          this.addRoad(enter, hold, leave, 0, hill);
        } else if (pick < 0.55) {
          // Smooth sweeping arcade curve
          const dir = r() > 0.5 ? 1 : -1;
          const curve = dir * (1.4 + r() * 2.1);
          const hill = (r() - 0.5) * 20;
          this.addRoad(enter, hold, leave, curve, hill);
        } else if (pick < 0.8) {
          // Flowing S-Curve
          const dir = r() > 0.5 ? 1 : -1;
          const c = 1.6 + r() * 1.6;
          this.addRoad(18, 28, 18, dir * c, 10);
          this.addRoad(18, 28, 18, -dir * c, -10);
        } else {
          // High speed straight
          this.addRoad(10, 35 + Math.floor(r() * 25), 10, 0, 0);
        }
      }

      // Smoothly return elevation to 0 for seamless looping
      const backY = -this.lastY() / this.segmentLength;
      this.addRoad(25, 45, 25, 0, backY);

      this.trackLength = this.segments.length * this.segmentLength;

      // Mark finish or checkpoints
      if (this.mode.hasFinish) {
        this.finishSegment = this.segments.length - 55;
        for (let k = 0; k < 4; k++) {
          const seg = this.segments[this.finishSegment + k];
          if (seg) seg.isFinish = true;
        }
        this.segments[this.finishSegment].sprites.push({
          type: "finish",
          offset: 0,
        });
      }

      if (this.mode.hasCheckpoints) {
        const step = this.mode.checkpointEvery || 480;
        let cpId = 1;
        for (let i = step; i < this.segments.length - 40; i += step) {
          this.segments[i].isCheckpoint = true;
          this.segments[i].checkpointId = cpId++;
          this.segments[i].sprites.push({
            type: "checkpoint",
            offset: 0,
          });
        }
      }

      this.populateSprites();
      if (this.mode.hasTraffic) {
        this.populateTraffic();
      }
      if (this.mode.hasPolice) {
        this.populatePolice();
      }
    }

    populateSprites() {
      const r = this.rand;
      const style = this.biome.propStyle;

      for (let i = 6; i < this.segments.length; i++) {
        const seg = this.segments[i];
        if (seg.isFinish || seg.isCheckpoint) continue;

        // Curve warning signs on sharp bends
        if (Math.abs(seg.curve) > 2.2 && i % 10 === 0) {
          const side = seg.curve > 0 ? -1.32 : 1.32;
          seg.sprites.push({
            type: seg.curve > 0 ? "sign_right" : "sign_left",
            offset: side,
          });
        }

        // Biome roadside props (inner edge anchored strictly outside rumble strip >= 1.34)
        if (style === "city") {
          // Clean rhythmic city spacing: neon streetlamps close, skyscrapers spaced further apart
          if (i % 8 === 0) {
            seg.sprites.push({ type: "neon_pillar", offset: -1.32 });
            seg.sprites.push({ type: "neon_pillar", offset: 1.32 });
          }
          if (i % 14 === 0) {
            seg.sprites.push({
              type: r() < 0.55 ? "building_cyber" : "building_tower",
              offset: -1.68 - r() * 0.45,
            });
          }
          if ((i + 7) % 14 === 0) {
            seg.sprites.push({
              type: r() < 0.55 ? "building_tower" : "building_cyber",
              offset: 1.68 + r() * 0.45,
            });
          }
        } else {
          if (i % 8 === 0) {
            const leftOff = -1.36 - r() * 0.5;
            seg.sprites.push({ type: this._pickProp(style, r), offset: leftOff });
          }
          if ((i + 4) % 8 === 0) {
            const rightOff = 1.36 + r() * 0.5;
            seg.sprites.push({ type: this._pickProp(style, r), offset: rightOff });
          }
          if (i % 22 === 0) {
            seg.sprites.push({
              type: this._pickProp(style, r),
              offset: (r() > 0.5 ? 1 : -1) * (2.6 + r() * 1.4),
            });
          }
        }
      }
    }

    _pickProp(style, r) {
      if (style === "synth") {
        // Pure 80s Synthwave: Neon palms + retro BRED TURBO billboards (NO Tokyo cyberpunk streetlamps!)
        return r() < 0.72 ? "synth_palm" : "billboard";
      }
      if (style === "palm") {
        // Pure Sunset Coast: Tropical palms + beach surfboard signs
        return r() < 0.78 ? "palm" : "beach_board";
      }
      if (style === "pine") {
        // Pure Snow Mountain: Snowy alpine pines + cozy snow cabins
        return r() < 0.8 ? "pine" : "snow_cabin";
      }
      if (style === "city") {
        const p = r();
        if (p < 0.45) return "building_cyber";
        if (p < 0.8) return "building_tower";
        return "neon_pillar";
      }
      return "palm";
    }

    populateTraffic() {
      const r = this.rand;
      const count = this.difficulty.trafficCount;
      const lanes = [-0.64, 0, 0.64];
      // 100% real 16-bit pixel-art NPC traffic pool (zero crude rectangles!)
      const vehicleTypes = ["npc_popular", "npc_civic", "npc_ae86", "npc_rx7"];

      for (let i = 0; i < count; i++) {
        // Space cars evenly with slight randomness so they don't stack on top of each other
        const spacing = (this.segments.length - 80) / Math.max(1, count);
        const segPos = 38 + Math.floor(i * spacing + r() * spacing * 0.6);
        const z = segPos * this.segmentLength;
        const lane = lanes[Math.floor(r() * lanes.length)];
        const vType = vehicleTypes[Math.floor(r() * vehicleTypes.length)];
        const speedFactor = vType === "npc_popular" ? 0.82 : vType === "npc_rx7" ? 1.12 : 1.0;
        const baseKmh = (72 + r() * 58) * speedFactor * this.difficulty.trafficSpeedMult;
        this.traffic.push({
          id: i,
          z: z,
          offset: lane,
          speed: baseKmh * BR.KMH_TO_WORLD,
          vType: vType,
          colorIdx: Math.floor(r() * 4),
          isPolice: false,
          nearMissedBy: {},
        });
      }
    }

    populatePolice() {
      const count = this.difficulty.id === "extreme" ? 3 : 2;
      for (let i = 0; i < count; i++) {
        this.police.push({
          id: 1000 + i,
          z: (24 + i * 32) * this.segmentLength,
          offset: i % 2 === 0 ? -0.55 : 0.55,
          speed: 140 * BR.KMH_TO_WORLD,
          isPolice: true,
          sirenPhase: i * 1.7,
          nearMissedBy: {},
        });
      }
    }

    findSegment(z) {
      const len = this.segments.length;
      const idx = Math.floor(z / this.segmentLength) % len;
      return this.segments[(idx + len) % len];
    }
  }

  BR.Track = Track;
})(window.BredRacing);
