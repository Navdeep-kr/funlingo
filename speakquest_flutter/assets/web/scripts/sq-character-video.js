/* ==========================================================================
   SPEAKQUEST REAL-IMAGE SCENE VIDEO PLAYER
   Renders the crisp 3D Pixar-style characters in each lesson & conversation
   scene with smooth cinema camera pan/zoom onto the active speaker,
   directional focus lighting, and a speech-reactive equalizer pill (without
   distorting or painting over the character faces).
   ========================================================================== */
(function initSpeakQuestCharacterVideo() {
  const SCENE_MAPS = {
    lesson_video_clean: {
      a: { cx: 0.435, cy: 0.210, mx: 0.444, my: 0.246, mw: 0.017, mh: 0.012, eyeY: 0.195, eyeX: 0.440, headR: 0.095, label: 'Speaker A' },
      b: { cx: 0.582, cy: 0.245, mx: 0.572, my: 0.285, mw: 0.017, mh: 0.012, eyeY: 0.232, eyeX: 0.573, headR: 0.092, label: 'Speaker B' }
    },
    conv_airport_clean: {
      a: { cx: 0.340, cy: 0.335, mx: 0.376, my: 0.372, mw: 0.020, mh: 0.013, eyeY: 0.318, eyeX: 0.368, headR: 0.115, label: 'Traveler' },
      b: { cx: 0.742, cy: 0.355, mx: 0.715, my: 0.398, mw: 0.018, mh: 0.012, eyeY: 0.342, eyeX: 0.725, headR: 0.108, label: 'Staff' }
    },
    course_cafe_clean: {
      a: { cx: 0.315, cy: 0.415, mx: 0.356, my: 0.460, mw: 0.020, mh: 0.013, eyeY: 0.405, eyeX: 0.345, headR: 0.118, label: 'Speaker A' },
      b: { cx: 0.675, cy: 0.410, mx: 0.642, my: 0.455, mw: 0.020, mh: 0.013, eyeY: 0.395, eyeX: 0.652, headR: 0.118, label: 'Speaker B' }
    },
    topic_work_clean: {
      a: { cx: 0.345, cy: 0.400, mx: 0.378, my: 0.445, mw: 0.020, mh: 0.013, eyeY: 0.382, eyeX: 0.372, headR: 0.118, label: 'Speaker A' },
      b: { cx: 0.665, cy: 0.355, mx: 0.640, my: 0.398, mw: 0.020, mh: 0.013, eyeY: 0.335, eyeX: 0.642, headR: 0.118, label: 'Speaker B' }
    },
    track_conv_clean: {
      a: { cx: 0.315, cy: 0.430, mx: 0.325, my: 0.488, mw: 0.032, mh: 0.018, eyeY: 0.405, eyeX: 0.328, headR: 0.180, label: 'Friend A' },
      b: { cx: 0.670, cy: 0.425, mx: 0.655, my: 0.485, mw: 0.032, mh: 0.018, eyeY: 0.405, eyeX: 0.652, headR: 0.180, label: 'Friend B' }
    }
  };

  function getSceneKey(imgUrl) {
    const s = String(imgUrl || '').toLowerCase();
    for (const k of Object.keys(SCENE_MAPS)) {
      if (s.includes(k)) return k;
    }
    return 'lesson_video_clean';
  }

  function roundRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  class ImageCharacterVideoPlayer {
    constructor(canvasId, fallbackImgId) {
      this.canvasId = canvasId;
      this.fallbackImgId = fallbackImgId;
      this.rafId = null;
      this.running = false;
      this.activeSpeaker = 0; // 0 = left (A), 1 = right (B)
      this.rate = 1.0;
      this.lastBoundaryAt = 0;
      this.imgEl = null;
      this.imgSrc = '';
      this.sceneKey = 'lesson_video_clean';
      this.camBias = 0; // smooth pan between -1 (left speaker) and +1 (right speaker)
    }

    ensureImage(src) {
      const cleanSrc = src || document.getElementById(this.fallbackImgId)?.getAttribute('src') || 'assets/speakquest/lesson_video_clean.png';
      this.sceneKey = getSceneKey(cleanSrc);
      if (this.imgSrc === cleanSrc && this.imgEl && this.imgEl.complete) return;
      this.imgSrc = cleanSrc;
      const domImg = document.getElementById(this.fallbackImgId);
      if (domImg && domImg.complete && domImg.naturalWidth > 0 && (domImg.getAttribute('src') === cleanSrc || domImg.src.includes(this.sceneKey))) {
        this.imgEl = domImg;
        return;
      }
      const img = new Image();
      img.src = cleanSrc;
      this.imgEl = img;
    }

    pulseWord() {
      this.lastBoundaryAt = performance.now();
    }

    start(hintOrSrc, speakerIndex, rate = 1.0, imgSrcOverride = '') {
      const fallbackUrl = document.getElementById(this.fallbackImgId)?.getAttribute('src') || '';
      this.ensureImage(imgSrcOverride || fallbackUrl);
      this.activeSpeaker = speakerIndex % 2;
      this.rate = rate || 1.0;
      this.lastBoundaryAt = performance.now();

      const canvas = document.getElementById(this.canvasId);
      if (!canvas) return;
      canvas.style.display = 'block';
      if (this.running) return;
      this.running = true;

      const renderFrame = (now) => {
        if (!this.running) return;
        const el = document.getElementById(this.canvasId);
        if (!el) { this.running = false; return; }
        const rect = el.parentElement ? el.parentElement.getBoundingClientRect() : { width: 350, height: 200 };
        const cssW = Math.max(280, Math.round(rect.width || 350));
        const cssH = Math.max(175, Math.round(rect.height || 200));
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        if (el.width !== cssW * dpr || el.height !== cssH * dpr) {
          el.width = cssW * dpr;
          el.height = cssH * dpr;
        }
        const ctx = el.getContext('2d');
        if (!ctx) return;

        ctx.save();
        ctx.scale(dpr, dpr);

        const img = this.imgEl;
        if (!img || !img.complete || !img.naturalWidth) {
          ctx.fillStyle = '#1E1B4B';
          ctx.fillRect(0, 0, cssW, cssH);
          ctx.restore();
          this.rafId = requestAnimationFrame(renderFrame);
          return;
        }

        const t = now / 1000;
        const map = SCENE_MAPS[this.sceneKey] || SCENE_MAPS.lesson_video_clean;
        const targetBias = this.activeSpeaker === 0 ? -1 : 1;
        this.camBias += (targetBias - this.camBias) * 0.08;

        // Compute cover mapping with subtle active-speaker cinema zoom (1.07x) + pan
        const iw = img.naturalWidth;
        const ih = img.naturalHeight;
        const baseScale = Math.max(cssW / iw, cssH / ih);
        const zoom = 1.07 + Math.sin(t * 0.7) * 0.015;
        const drawW = iw * baseScale * zoom;
        const drawH = ih * baseScale * zoom;
        const maxPanX = Math.max(0, (drawW - cssW) * 0.5);
        const panShiftX = -this.camBias * Math.min(maxPanX * 0.78, cssW * 0.045);
        const ox = (cssW - drawW) * 0.5 + panShiftX;
        const oy = (cssH - drawH) * 0.44;

        // Helper converting normalized scene coords -> canvas coords
        const toX = (nx) => ox + nx * drawW;
        const toY = (ny) => oy + ny * drawH;

        // 1. Draw crisp base Pixar scene image
        ctx.drawImage(img, ox, oy, drawW, drawH);

        // 2. Subtle directional focus lighting (slight shade on listener, bright active speaker)
        const activeChar = this.activeSpeaker === 0 ? map.a : map.b;
        const activePxX = toX(activeChar.cx);
        const activePxY = toY(activeChar.cy + 0.06);
        const spotGrad = ctx.createRadialGradient(
          activePxX, activePxY, cssW * 0.16,
          activePxX, activePxY, cssW * 0.72
        );
        spotGrad.addColorStop(0, 'rgba(255, 250, 230, 0.06)');
        spotGrad.addColorStop(1, 'rgba(18, 8, 42, 0.30)');
        ctx.fillStyle = spotGrad;
        ctx.fillRect(0, 0, cssW, cssH);

        const spk = activeChar;

        // 3. Audio-reactive speech aura & indicator beside speaker (faces untouched)
        const sincePulse = (now - this.lastBoundaryAt) / 1000;
        const pulseBoost = sincePulse < 0.24 ? Math.sin((sincePulse / 0.24) * Math.PI) * 0.45 : 0;
        const voiceLevel = Math.max(0.15, Math.min(1.0, (Math.sin(t * 14 * this.rate) * 0.5 + 0.5) * 0.55 + pulseBoost));

        const tagX = this.activeSpeaker === 0
          ? Math.max(46, Math.min(cssW * 0.24, activePxX - cssW * 0.16))
          : Math.min(cssW - 46, Math.max(cssW * 0.76, activePxX + cssW * 0.16));
        const tagY = Math.min(cssH - 58, Math.max(60, toY(spk.cy + 0.22)));
        ctx.save();
        ctx.shadowColor = `rgba(251, 191, 36, ${(0.35 + voiceLevel * 0.45).toFixed(2)})`;
        ctx.shadowBlur = 8 + voiceLevel * 6;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
        roundRect(ctx, tagX - 40, tagY - 10, 80, 20, 10);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = 'rgba(124, 58, 237, 0.35)';
        ctx.lineWidth = 1;
        roundRect(ctx, tagX - 40, tagY - 10, 80, 20, 10);
        ctx.stroke();

        // Subtle live voice equalizer bars inside left edge of pill
        for (let b = 0; b < 3; b++) {
          const barPhase = Math.abs(Math.sin(t * 12 * this.rate + b * 1.1));
          const barH = 4 + barPhase * (5 + voiceLevel * 4);
          ctx.fillStyle = '#7C3AED';
          roundRect(ctx, tagX - 33 + b * 4, tagY - barH * 0.5, 2.2, barH, 1);
          ctx.fill();
        }

        ctx.fillStyle = '#5B21B6';
        ctx.font = '800 9px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(spk.label, tagX - 18, tagY + 0.5);
        ctx.restore();

        ctx.restore();
        this.rafId = requestAnimationFrame(renderFrame);
      };
      this.rafId = requestAnimationFrame(renderFrame);
    }

    stop(hideCanvas = true) {
      this.running = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      if (hideCanvas) {
        const canvas = document.getElementById(this.canvasId);
        if (canvas) canvas.style.display = 'none';
      }
    }
  }

  window.SpeakQuestCharVideo = {
    lesson: new ImageCharacterVideoPlayer('sqLessonVideoCanvas', 'videoLessonSceneImg'),
    conv: new ImageCharacterVideoPlayer('sqConvVideoCanvas', 'scenarioHeroImg')
  };
})();
