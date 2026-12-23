/* ==========================================================================
   SPEAKQUEST INTERACTIVE TWO-CHARACTER DIALOGUE VIDEO STAGE
   Renders practical, expressive 2-character face-to-face conversations with
   context-aware backdrops, blinking eyes, gestures, speech bubbles & lip-sync.
   ========================================================================== */
(function initSpeakQuestCharacterVideo() {
  const THEME_CASTS = {
    travel: {
      skyTop: '#2E1065', skyBot: '#6D28D9', floor: '#EDE9FE', accent: '#38BDF8',
      prop: 'board',
      a: { name: 'Traveler', skin: '#E0AC82', hair: '#1E1B4B', shirt: '#7C3AED', tie: '', role: 'guest' },
      b: { name: 'Staff', skin: '#D49A6A', hair: '#27272A', shirt: '#1E3A8A', tie: '#F59E0B', role: 'agent' }
    },
    cafe: {
      skyTop: '#451A03', skyBot: '#78350F', floor: '#FEF3C7', accent: '#F59E0B',
      prop: 'counter',
      a: { name: 'Customer', skin: '#E2AF88', hair: '#18181B', shirt: '#2563EB', tie: '', role: 'guest' },
      b: { name: 'Barista', skin: '#C68B59', hair: '#2E1065', shirt: '#047857', tie: '#FFFFFF', role: 'apron' }
    },
    work: {
      skyTop: '#1E1B4B', skyBot: '#312E81', floor: '#E0E7FF', accent: '#818CF8',
      prop: 'desk',
      a: { name: 'Speaker', skin: '#DBA477', hair: '#111827', shirt: '#0284C7', tie: '#1E293B', role: 'formal' },
      b: { name: 'Manager', skin: '#E8BC96', hair: '#312E81', shirt: '#334155', tie: '#7C3AED', role: 'formal' }
    },
    doctor: {
      skyTop: '#0F766E', skyBot: '#115E59', floor: '#CCFBF1', accent: '#2DD4BF',
      prop: 'clinic',
      a: { name: 'Patient', skin: '#E0AC82', hair: '#1F2937', shirt: '#7C3AED', tie: '', role: 'guest' },
      b: { name: 'Doctor', skin: '#D49A6A', hair: '#1E1B4B', shirt: '#F8FAFC', tie: '#0D9488', role: 'doctor' }
    },
    shopping: {
      skyTop: '#4C1D95', skyBot: '#7E22CE', floor: '#FAE8FF', accent: '#F472B6',
      prop: 'shop',
      a: { name: 'Shopper', skin: '#E2AF88', hair: '#1E1B4B', shirt: '#EC4899', tie: '', role: 'guest' },
      b: { name: 'Seller', skin: '#C88D5E', hair: '#27272A', shirt: '#6D28D9', tie: '#FDE047', role: 'apron' }
    },
    daily: {
      skyTop: '#311068', skyBot: '#5B21B6', floor: '#F3E8FF', accent: '#FDE047',
      prop: 'street',
      a: { name: 'Aarav', skin: '#E0AC82', hair: '#1E1B4B', shirt: '#7C3AED', tie: '', role: 'guest' },
      b: { name: 'Meera', skin: '#D89E72', hair: '#18181B', shirt: '#059669', tie: '', role: 'woman' }
    }
  };

  function detectTheme(hintText) {
    const s = String(hintText || '').toLowerCase();
    if (/airport|flight|boarding|passport|train|metro|station|bus|cab|auto|travel|ticket/.test(s)) return 'travel';
    if (/cafe|coffee|tea|chai|snack|restaurant|hotel|order|cup|sugar/.test(s)) return 'cafe';
    if (/doctor|clinic|fever|medicine|cough|health|hospital|medical/.test(s)) return 'doctor';
    if (/work|interview|office|boss|supervisor|salary|hr|meeting|job|team|deadline/.test(s)) return 'work';
    if (/shop|kirana|bill|receipt|upi|refund|exchange|shirt|size|market|vegetable|tomato/.test(s)) return 'shopping';
    return 'daily';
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

  function drawBackdrop(ctx, w, h, themeKey, t) {
    const theme = THEME_CASTS[themeKey] || THEME_CASTS.daily;
    const grad = ctx.createLinearGradient(0, 0, 0, h * 0.72);
    grad.addColorStop(0, theme.skyTop);
    grad.addColorStop(1, theme.skyBot);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Soft glowing window / ambience light
    const glowX = w * 0.5 + Math.sin(t * 0.5) * 14;
    const glow = ctx.createRadialGradient(glowX, h * 0.28, 8, glowX, h * 0.28, w * 0.45);
    glow.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
    glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h * 0.72);

    // Scenario props in background
    ctx.save();
    if (theme.prop === 'board') {
      // Airport departure board
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      roundRect(ctx, w * 0.34, h * 0.1, w * 0.32, h * 0.22, 8);
      ctx.fill();
      ctx.fillStyle = '#FDE047';
      ctx.fillRect(w * 0.37, h * 0.15, w * 0.18, 4);
      ctx.fillStyle = (Math.floor(t * 2) % 2 === 0) ? '#34D399' : '#38BDF8';
      ctx.fillRect(w * 0.58, h * 0.15, 10, 4);
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.fillRect(w * 0.37, h * 0.22, w * 0.22, 3);
      ctx.fillRect(w * 0.37, h * 0.27, w * 0.16, 3);
    } else if (theme.prop === 'counter') {
      // Warm cafe menu sign & rising steam
      ctx.fillStyle = 'rgba(255, 247, 237, 0.18)';
      roundRect(ctx, w * 0.35, h * 0.09, w * 0.3, h * 0.2, 10);
      ctx.fill();
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.5)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.fillRect(w * 0.39, h * 0.15, w * 0.22, 4);
      ctx.fillRect(w * 0.41, h * 0.21, w * 0.16, 3);
    } else if (theme.prop === 'clinic') {
      // Clinic cross sign
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      roundRect(ctx, w * 0.44, h * 0.1, w * 0.12, w * 0.12, 10);
      ctx.fill();
      ctx.fillStyle = '#EF4444';
      const cx = w * 0.5;
      const cy = h * 0.1 + w * 0.06;
      ctx.fillRect(cx - 3, cy - 10, 6, 20);
      ctx.fillRect(cx - 10, cy - 3, 20, 6);
    } else {
      // Subtle cityscape / cozy window frames
      ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
      roundRect(ctx, w * 0.36, h * 0.1, w * 0.28, h * 0.24, 10);
      ctx.fill();
      ctx.fillStyle = 'rgba(253, 224, 71, 0.3)';
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.22, 14, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Foreground floor / counter band
    const floorY = h * 0.72;
    ctx.fillStyle = theme.floor;
    ctx.fillRect(0, floorY, w, h - floorY);
    ctx.fillStyle = 'rgba(124, 58, 237, 0.12)';
    ctx.fillRect(0, floorY, w, 4);
  }

  function drawCharacter(ctx, spec, x, y, scale, side, isSpeaking, mouthVal, t) {
    ctx.save();
    const bob = isSpeaking ? Math.sin(t * 7.5) * 3.2 : Math.sin(t * 2.1 + (side === 'right' ? 2 : 0)) * 1.2;
    const lean = isSpeaking ? (side === 'left' ? 3 : -3) : 0;
    ctx.translate(x + lean, y + bob);
    ctx.scale(scale, scale);

    // Subtle dimming on the listener so viewer's eye locks on speaker
    ctx.globalAlpha = isSpeaking ? 1.0 : 0.84;

    // Soft spotlight aura behind active speaker
    if (isSpeaking) {
      const aura = ctx.createRadialGradient(0, -18, 12, 0, -18, 68);
      aura.addColorStop(0, 'rgba(253, 224, 71, 0.42)');
      aura.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, -18, 68, 0, Math.PI * 2);
      ctx.fill();
    }

    // Shoulders & Torso
    ctx.fillStyle = spec.shirt;
    roundRect(ctx, -32, 14, 64, 54, 20);
    ctx.fill();

    // Role accessory (tie, apron, or stethoscope)
    if (spec.role === 'apron') {
      ctx.fillStyle = '#FFFFFF';
      roundRect(ctx, -20, 26, 40, 42, 8);
      ctx.fill();
    } else if (spec.tie) {
      ctx.fillStyle = spec.tie;
      ctx.beginPath();
      ctx.moveTo(-4, 20);
      ctx.lineTo(4, 20);
      ctx.lineTo(6, 48);
      ctx.lineTo(0, 54);
      ctx.lineTo(-6, 48);
      ctx.closePath();
      ctx.fill();
    }
    if (spec.role === 'doctor') {
      ctx.strokeStyle = '#0F766E';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 24, 16, 0.2, Math.PI - 0.2);
      ctx.stroke();
    }

    // Gesture hand when speaking
    if (isSpeaking) {
      const gx = side === 'left' ? 34 : -34;
      const gy = 30 + Math.sin(t * 9) * 5;
      ctx.fillStyle = spec.skin;
      ctx.beginPath();
      ctx.arc(gx, gy, 7.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Neck
    ctx.fillStyle = spec.skin;
    ctx.fillRect(-8, 4, 16, 16);

    // Back hair for long hair
    if (spec.role === 'woman') {
      ctx.fillStyle = spec.hair;
      roundRect(ctx, -30, -40, 60, 56, 22);
      ctx.fill();
    }

    // Head
    ctx.fillStyle = spec.skin;
    ctx.beginPath();
    ctx.arc(0, -18, 27, 0, Math.PI * 2);
    ctx.fill();

    // Hair top
    ctx.fillStyle = spec.hair;
    ctx.beginPath();
    ctx.arc(0, -24, 27, Math.PI * 0.92, Math.PI * 2.08);
    ctx.quadraticCurveTo(10, -34, -22, -22);
    ctx.fill();

    // Eyes facing conversation partner
    const lookDir = side === 'left' ? 4 : -4;
    const blinkCycle = (t + (side === 'right' ? 1.6 : 0)) % 3.4;
    const isBlinking = blinkCycle > 3.24;

    ctx.fillStyle = '#1E1B4B';
    if (isBlinking) {
      ctx.fillRect(-12 + lookDir * 0.6, -21, 7, 2);
      ctx.fillRect(5 + lookDir * 0.6, -21, 7, 2);
    } else {
      ctx.beginPath();
      ctx.arc(-8 + lookDir * 0.7, -20, 3.2, 0, Math.PI * 2);
      ctx.arc(8 + lookDir * 0.7, -20, 3.2, 0, Math.PI * 2);
      ctx.fill();
      // Eye catchlights
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-7 + lookDir * 0.7, -21.2, 1.1, 0, Math.PI * 2);
      ctx.arc(9 + lookDir * 0.7, -21.2, 1.1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Eyebrows (expressive raise when speaking)
    const browY = isSpeaking ? -27 - Math.abs(Math.sin(t * 5)) * 1.6 : -26;
    ctx.strokeStyle = spec.hair;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-12 + lookDir * 0.6, browY);
    ctx.lineTo(-4 + lookDir * 0.6, browY - 0.8);
    ctx.moveTo(4 + lookDir * 0.6, browY - 0.8);
    ctx.lineTo(12 + lookDir * 0.6, browY);
    ctx.stroke();

    // Soft blush cheeks
    ctx.fillStyle = 'rgba(244, 114, 182, 0.25)';
    ctx.beginPath();
    ctx.arc(-15 + lookDir * 0.4, -12, 4, 0, Math.PI * 2);
    ctx.arc(15 + lookDir * 0.4, -12, 4, 0, Math.PI * 2);
    ctx.fill();

    // Animated Lip-Sync Mouth
    const mx = lookDir * 0.6;
    const my = -6;
    if (isSpeaking && mouthVal > 0.14) {
      const h = 2.5 + mouthVal * 8.5;
      const wM = 6 + (1 - mouthVal * 0.3) * 4;
      ctx.fillStyle = '#881337';
      ctx.beginPath();
      ctx.ellipse(mx, my, wM, h, 0, 0, Math.PI * 2);
      ctx.fill();
      // Upper teeth & tongue glimpse
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(mx - wM * 0.6, my - h * 0.72, wM * 1.2, Math.min(2.6, h * 0.4));
      ctx.fillStyle = '#FB7185';
      ctx.beginPath();
      ctx.arc(mx, my + h * 0.45, wM * 0.55, 0, Math.PI, true);
      ctx.fill();
    } else {
      // Friendly warm smile when listening or paused
      ctx.strokeStyle = '#9F1239';
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.arc(mx, my - 2, 6.5, 0.2, Math.PI - 0.2);
      ctx.stroke();
    }

    // Active speaking badge above head
    if (isSpeaking) {
      const pillW = 68;
      ctx.fillStyle = '#FFFFFF';
      roundRect(ctx, -pillW / 2, -66, pillW, 18, 9);
      ctx.fill();
      ctx.fillStyle = '#5B21B6';
      ctx.font = '800 9px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(spec.name, 0, -57);
      // Tiny speech bubble tail pointing toward mouth
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(-4, -48);
      ctx.lineTo(4, -48);
      ctx.lineTo(0, -42);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  }

  class CharacterStagePlayer {
    constructor(canvasId) {
      this.canvasId = canvasId;
      this.rafId = null;
      this.running = false;
      this.activeSpeaker = 0; // 0 = left (A), 1 = right (B)
      this.themeKey = 'daily';
      this.lastBoundaryAt = 0;
      this.rate = 1.0;
    }

    setScene(hintText, speakerIndex, rate = 1.0) {
      this.themeKey = detectTheme(hintText);
      this.activeSpeaker = speakerIndex % 2;
      this.rate = rate || 1.0;
      this.lastBoundaryAt = performance.now();
    }

    pulseWord() {
      this.lastBoundaryAt = performance.now();
    }

    start(hintText, speakerIndex, rate = 1.0) {
      this.setScene(hintText, speakerIndex, rate);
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
        const t = now / 1000;
        drawBackdrop(ctx, cssW, cssH, this.themeKey, t);

        // Compute organic syllable-paced mouth opening (0..1)
        const sincePulse = (now - this.lastBoundaryAt) / 1000;
        const pulseBoost = sincePulse < 0.25 ? Math.sin((sincePulse / 0.25) * Math.PI) * 0.45 : 0;
        const syllableWave = (Math.sin(t * 14 * this.rate) * 0.5 + 0.5) * 0.65 + (Math.sin(t * 23) * 0.15);
        const mouthVal = Math.max(0.08, Math.min(1.0, syllableWave + pulseBoost));

        const cast = THEME_CASTS[this.themeKey] || THEME_CASTS.daily;
        const charScale = Math.min(1.15, Math.max(0.84, cssH / 185));
        const baseY = cssH * 0.58;
        drawCharacter(ctx, cast.a, cssW * 0.26, baseY, charScale, 'left', this.activeSpeaker === 0, this.activeSpeaker === 0 ? mouthVal : 0, t);
        drawCharacter(ctx, cast.b, cssW * 0.74, baseY, charScale, 'right', this.activeSpeaker === 1, this.activeSpeaker === 1 ? mouthVal : 0, t);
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
    lesson: new CharacterStagePlayer('sqLessonVideoCanvas'),
    conv: new CharacterStagePlayer('sqConvVideoCanvas'),
    detectTheme
  };
})();
