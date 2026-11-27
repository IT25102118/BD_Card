/**
 * ROMANTIC INTERACTIVE BIRTHDAY WEBSITE FOR MY BOYFRIEND
 * Features:
 * 1. Web Audio API Romantic Chime / Piano Synthesizer (Zero external audio dependency)
 * 2. Canvas Floating Ambient Particles (Hearts & Sparkles)
 * 3. Confetti Cannon System (Foil ribbons & romantic hearts)
 * 4. 3D Animated Envelope & Heartfelt Letter Reveal
 * 5. Polaroid Memory Gallery with Lightbox
 * 6. "Reasons Why I Love You" Tappable Hearts Wall
 * 7. Interactive Birthday Cake with Blow-out Candles & Smoke
 * 8. Grand Finale with Eternal Love Clock & Love Shower
 * 9. Live Customizer Drawer (Saves to localStorage)
 */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // 1. DATA: 22 REASONS WHY I LOVE YOU (22ND BIRTHDAY EDITION)
  // =========================================================================
  const reasonsData = [
    {
      id: 1,
      title: "The Way Your Smile Warms My Soul",
      text: "Whenever you smile, the whole room seems to light up. It’s impossible to have a bad day when I get to see that genuine warmth on your face."
    },
    {
      id: 2,
      title: "How Safe I Feel In Your Arms",
      text: "The moment your arms wrap around me, all my worries, anxieties, and tiredness dissolve. You are my true sanctuary and safe harbor."
    },
    {
      id: 3,
      title: "Your Quiet Strength & Resilience",
      text: "I admire how gracefully you face challenges, never giving up and always keeping your head held high with quiet determination."
    },
    {
      id: 4,
      title: "Our Goofy Cheek Squishes",
      text: "How you playfully pinch my cheeks and make me laugh like a child. You turn ordinary, everyday moments into pure, unfiltered joy."
    },
    {
      id: 5,
      title: "Your Gentle & Generous Heart",
      text: "The way you treat animals, strangers, and the people you care about shows just how pure, thoughtful, and golden your heart truly is."
    },
    {
      id: 6,
      title: "You Always Believe In Me",
      text: "Even on days when I doubt my own abilities, you look at me with complete confidence and remind me of who I am. You are my biggest cheerleader."
    },
    {
      id: 7,
      title: "How You Listen So Deeply",
      text: "You don't just hear my words—you remember the little things I said weeks ago. Being truly heard and understood by you is an unmatched gift."
    },
    {
      id: 8,
      title: "Your Dedication & Ambition at 22",
      text: "Watching you work hard for your goals inspires me every single day. Seeing that fire in your eyes when you talk about what you love is so attractive."
    },
    {
      id: 9,
      title: "The Way You Hold My Hand",
      text: "Whether we're crossing the street or sitting quietly in the car, that quiet squeeze of your hand tells me everything I ever need to know."
    },
    {
      id: 10,
      title: "Your Sleepy Morning Voice",
      text: "That raspy, sleepy 'Good morning, baby' never fails to give me butterflies, no matter how many times I hear it."
    },
    {
      id: 11,
      title: "Our Inside Jokes & Silent Language",
      text: "A single sideways glance across a crowded room is enough for both of us to burst into laughter. Nobody understands my brain like you do."
    },
    {
      id: 12,
      title: "Your Tender Forehead Kisses",
      text: "Every time you kiss my forehead, I feel cherished, protected, and loved beyond measure. It's my favorite feeling in the world."
    },
    {
      id: 13,
      title: "How Incredibly Handsome You Are",
      text: "Whether dressed up in your sharp black suit under fairy lights or cozy in a simple t-shirt, you take my breath away every single time I look at you."
    },
    {
      id: 14,
      title: "Our Long Car Rides & Spontaneous Singing",
      text: "Singing along to our favorite songs together on spontaneous drives, watching the scenery pass by with my hand warmly resting in yours."
    },
    {
      id: 15,
      title: "Your Steady Calm & Patience",
      text: "Whenever the world feels chaotic or overwhelming, your steady calm grounds me. You are my anchor and peace."
    },
    {
      id: 16,
      title: "The Way You Make Me Laugh Until I Cry",
      text: "Your goofy humor, playful teasing, and silly jokes bring so much sunshine into my everyday life."
    },
    {
      id: 17,
      title: "How Selfless You Are",
      text: "You are always ready to lend a helping hand, share what you have, and make the people you love feel prioritized and cared for."
    },
    {
      id: 18,
      title: "The Way You Look Deep Into My Eyes",
      text: "Those tender, loving glances under the open sky that make the entire universe fade away until it's just you and me."
    },
    {
      id: 19,
      title: "How You Inspire Me To Grow",
      text: "Being by your side makes me want to be the best version of myself. You help me dream bigger, laugh louder, and love deeper."
    },
    {
      id: 20,
      title: "Stepping Into Chapter 22 Hand-in-Hand",
      text: "Seeing the extraordinary man you have grown into and feeling so blessed to be the one walking beside you as you conquer 22."
    },
    {
      id: 21,
      title: "The Unconditional Way You Love Me",
      text: "Patiently, softly, faithfully, and fiercely. You show me every single day what true, honest love feels like."
    },
    {
      id: 22,
      title: "Simply Because You Are My Forever Person",
      text: "With all your quirks, your brilliance, your warmth, and your golden heart. In every lifetime, in every age, my soul would still choose yours. Happy 22nd Birthday, My Love! ❤️"
    }
  ];

  // =========================================================================
  // 2. WEB AUDIO API ROMANTIC SYNTHESIZER
  // =========================================================================
  class RomanticAudioPlayer {
    constructor() {
      this.ctx = null;
      this.isPlaying = false;
      this.timer = null;
      this.noteIndex = 0;
      
      // Romantic Chord Progression Melody (Frequencies in Hz)
      // C Maj9 -> A min9 -> F Maj7 -> G sus4
      this.melody = [
        // Chord 1 (Cmaj9 arpeggio)
        261.63, 329.63, 392.00, 493.88, 587.33, 493.88, 392.00, 329.63,
        // Chord 2 (Am9 arpeggio)
        220.00, 261.63, 329.63, 392.00, 493.88, 392.00, 329.63, 261.63,
        // Chord 3 (Fmaj7 arpeggio)
        174.61, 261.63, 329.63, 349.23, 440.00, 349.23, 329.63, 261.63,
        // Chord 4 (G9 / Gsus4 arpeggio)
        196.00, 246.94, 293.66, 392.00, 440.00, 392.00, 293.66, 246.94
      ];

      this.initUI();
    }

    initUI() {
      this.toggleBtn = document.getElementById('audio-toggle-btn');
      this.statusText = document.getElementById('audio-status-text');
      this.wave = document.getElementById('audio-wave');
      this.musicIcon = document.getElementById('music-icon');

      if (this.toggleBtn) {
        this.toggleBtn.addEventListener('click', () => this.toggle());
      }
    }

    initContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    }

    playTone(freq, time, duration = 0.8) {
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      // Soft sine wave with a hint of warm triangle for a music box/rhodes feel
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);

      // Gentle envelope: fast soft attack, sweet decay
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.exponentialRampToValueAtTime(0.18, time + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(time);
      osc.stop(time + duration);
    }

    startPlayback() {
      this.initContext();
      this.isPlaying = true;
      if (this.wave) this.wave.classList.add('playing');
      if (this.statusText) this.statusText.textContent = "Playing Melody";
      if (this.musicIcon) this.musicIcon.textContent = "💖";

      const playNextNote = () => {
        if (!this.isPlaying) return;
        
        const now = this.ctx.currentTime;
        const freq = this.melody[this.noteIndex % this.melody.length];
        
        // Add random slight octave chime sparkle occasionally
        if (this.noteIndex % 4 === 0) {
          this.playTone(freq * 2, now + 0.05, 1.2);
        }
        
        this.playTone(freq, now, 0.9);

        this.noteIndex = (this.noteIndex + 1) % this.melody.length;
        this.timer = setTimeout(playNextNote, 380);
      };

      playNextNote();
    }

    stopPlayback() {
      this.isPlaying = false;
      if (this.timer) clearTimeout(this.timer);
      if (this.wave) this.wave.classList.remove('playing');
      if (this.statusText) this.statusText.textContent = "Play Melody";
      if (this.musicIcon) this.musicIcon.textContent = "🎵";
    }

    toggle() {
      if (this.isPlaying) {
        this.stopPlayback();
      } else {
        this.startPlayback();
      }
    }

    // Play a single celebratory chime chord
    playCelebrationChime() {
      this.initContext();
      const now = this.ctx.currentTime;
      const chimeNotes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      chimeNotes.forEach((f, idx) => {
        this.playTone(f, now + idx * 0.08, 1.8);
      });
    }
  }

  const audioEngine = new RomanticAudioPlayer();


  // =========================================================================
  // 3. AMBIENT PARTICLES (CANVAS HEARTS & STARS)
  // =========================================================================
  class AmbientParticles {
    constructor() {
      this.canvas = document.getElementById('ambient-canvas');
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.particles = [];
      this.maxParticles = window.innerWidth < 768 ? 25 : 50;

      this.resize();
      window.addEventListener('resize', () => this.resize());
      this.initParticles();
      this.animate();
    }

    resize() {
      this.width = this.canvas.width = window.innerWidth;
      this.height = this.canvas.height = window.innerHeight;
    }

    initParticles() {
      this.particles = [];
      for (let i = 0; i < this.maxParticles; i++) {
        this.particles.push(this.createParticle(true));
      }
    }

    createParticle(randomY = false) {
      const isHeart = Math.random() > 0.45;
      return {
        x: Math.random() * this.width,
        y: randomY ? Math.random() * this.height : this.height + 20,
        size: isHeart ? (Math.random() * 14 + 10) : (Math.random() * 4 + 2),
        speedY: Math.random() * 0.8 + 0.35,
        speedX: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.55 + 0.2,
        isHeart: isHeart,
        color: Math.random() > 0.5 ? 'rgba(244, 132, 152,' : 'rgba(229, 107, 129,',
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: Math.random() * 0.03 + 0.01
      };
    }

    drawHeart(x, y, size, opacity, color) {
      this.ctx.save();
      this.ctx.translate(x, y);
      this.ctx.beginPath();
      const topCurveHeight = size * 0.3;
      this.ctx.moveTo(0, topCurveHeight);
      
      // Top left curve
      this.ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, topCurveHeight);
      // Bottom left curve
      this.ctx.bezierCurveTo(-size / 2, (size + topCurveHeight) / 2, 0, size, 0, size * 1.25);
      // Bottom right curve
      this.ctx.bezierCurveTo(0, size, size / 2, (size + topCurveHeight) / 2, size / 2, topCurveHeight);
      // Top right curve
      this.ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, topCurveHeight);

      this.ctx.fillStyle = `${color} ${opacity})`;
      this.ctx.shadowColor = 'rgba(244, 132, 152, 0.4)';
      this.ctx.shadowBlur = 8;
      this.ctx.fill();
      this.ctx.restore();
    }

    drawStar(x, y, size, opacity) {
      this.ctx.save();
      this.ctx.beginPath();
      this.ctx.arc(x, y, size, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(255, 235, 240, ${opacity})`;
      this.ctx.shadowColor = 'rgba(255, 200, 220, 0.8)';
      this.ctx.shadowBlur = 10;
      this.ctx.fill();
      this.ctx.restore();
    }

    animate() {
      this.ctx.clearRect(0, 0, this.width, this.height);

      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        p.y -= p.speedY;
        p.wobble += p.wobbleSpeed;
        p.x += Math.sin(p.wobble) * 0.5 + p.speedX;

        if (p.isHeart) {
          this.drawHeart(p.x, p.y, p.size, p.opacity, p.color);
        } else {
          this.drawStar(p.x, p.y, p.size, p.opacity);
        }

        if (p.y < -30 || p.x < -30 || p.x > this.width + 30) {
          this.particles[i] = this.createParticle(false);
        }
      }

      requestAnimationFrame(() => this.animate());
    }
  }

  new AmbientParticles();


  // =========================================================================
  // 4. CONFETTI CELEBRATION ENGINE
  // =========================================================================
  class ConfettiCannon {
    constructor() {
      this.canvas = document.getElementById('confetti-canvas');
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.pieces = [];
      this.isAnimating = false;
      this.colors = [
        '#F48498', '#E56B81', '#8A122E', '#D4AF37', '#FFF0F5', '#FF7597'
      ];

      this.resize();
      window.addEventListener('resize', () => this.resize());
    }

    resize() {
      this.width = this.canvas.width = window.innerWidth;
      this.height = this.canvas.height = window.innerHeight;
    }

    burst(x = this.width / 2, y = this.height * 0.4, count = 90) {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 12 + 4;
        this.pieces.push({
          x: x,
          y: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 4,
          size: Math.random() * 9 + 6,
          color: this.colors[Math.floor(Math.random() * this.colors.length)],
          rotation: Math.random() * 360,
          rotationSpeed: (Math.random() - 0.5) * 10,
          shape: Math.random() > 0.4 ? 'heart' : 'ribbon',
          opacity: 1,
          gravity: 0.25,
          drag: 0.96
        });
      }

      if (!this.isAnimating) {
        this.isAnimating = true;
        this.render();
      }
    }

    render() {
      this.ctx.clearRect(0, 0, this.width, this.height);

      for (let i = this.pieces.length - 1; i >= 0; i--) {
        const p = this.pieces[i];
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.opacity -= 0.007;

        this.ctx.save();
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate((p.rotation * Math.PI) / 180);
        this.ctx.globalAlpha = Math.max(p.opacity, 0);

        if (p.shape === 'heart') {
          this.ctx.fillStyle = p.color;
          this.ctx.beginPath();
          const s = p.size * 0.6;
          this.ctx.moveTo(0, s * 0.3);
          this.ctx.bezierCurveTo(0, 0, -s / 2, 0, -s / 2, s * 0.3);
          this.ctx.bezierCurveTo(-s / 2, (s + s * 0.3) / 2, 0, s, 0, s * 1.2);
          this.ctx.bezierCurveTo(0, s, s / 2, (s + s * 0.3) / 2, s / 2, s * 0.3);
          this.ctx.bezierCurveTo(s / 2, 0, 0, 0, 0, s * 0.3);
          this.ctx.fill();
        } else {
          this.ctx.fillStyle = p.color;
          this.ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        }

        this.ctx.restore();

        if (p.opacity <= 0 || p.y > this.height + 20) {
          this.pieces.splice(i, 1);
        }
      }

      if (this.pieces.length > 0) {
        requestAnimationFrame(() => this.render());
      } else {
        this.isAnimating = false;
        this.ctx.clearRect(0, 0, this.width, this.height);
      }
    }
  }

  const confetti = new ConfettiCannon();


  // =========================================================================
  // 5. MOMENT 1: WELCOME & NAVIGATION
  // =========================================================================
  const btnStartJourney = document.getElementById('btn-start-journey');
  const scrollIndicator = document.querySelector('.scroll-down-indicator');

  function scrollToSection(id) {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }

  if (btnStartJourney) {
    btnStartJourney.addEventListener('click', () => {
      // Auto-start music if not playing yet
      if (!audioEngine.isPlaying) {
        audioEngine.startPlayback();
      }
      scrollToSection('moment-2');
      // Trigger envelope flap hint
      setTimeout(() => {
        openEnvelope();
      }, 700);
    });
  }

  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
      scrollToSection('moment-2');
    });
  }

  // Story Navigation Dots
  const navDots = document.querySelectorAll('.nav-dot');
  const sections = document.querySelectorAll('.story-moment');

  navDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const targetId = dot.getAttribute('data-target');
      scrollToSection(targetId);
    });
  });

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + window.innerHeight / 3;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navDots.forEach(d => {
          d.classList.toggle('active', d.getAttribute('data-target') === id);
        });
      }
    });
  });


  // =========================================================================
  // 6. MOMENT 2: ANIMATED ENVELOPE & LETTER
  // =========================================================================
  const envelopeWrapper = document.getElementById('envelope-wrapper');
  const waxSeal = document.getElementById('wax-seal');
  const letterSheet = document.getElementById('letter-sheet');
  const btnCloseLetter = document.getElementById('btn-close-letter');
  const btnToMemories = document.getElementById('btn-to-memories');

  function openEnvelope() {
    if (!envelopeWrapper) return;
    envelopeWrapper.classList.add('open');
    confetti.burst(window.innerWidth / 2, window.innerHeight * 0.4, 40);

    setTimeout(() => {
      if (letterSheet) {
        letterSheet.classList.add('active');
        letterSheet.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 700);
  }

  function closeEnvelope() {
    if (letterSheet) letterSheet.classList.remove('active');
    if (envelopeWrapper) envelopeWrapper.classList.remove('open');
  }

  if (waxSeal) {
    waxSeal.addEventListener('click', openEnvelope);
  }

  if (envelopeWrapper) {
    envelopeWrapper.addEventListener('click', (e) => {
      if (!envelopeWrapper.classList.contains('open')) {
        openEnvelope();
      }
    });
  }

  if (btnCloseLetter) {
    btnCloseLetter.addEventListener('click', (e) => {
      e.stopPropagation();
      closeEnvelope();
    });
  }

  if (btnToMemories) {
    btnToMemories.addEventListener('click', () => {
      scrollToSection('moment-3');
    });
  }


  // =========================================================================
  // 7. MOMENT 3: PHOTO GALLERY LIGHTBOX
  // =========================================================================
  const polaroidCards = document.querySelectorAll('.polaroid-card');
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxTag = document.getElementById('lightbox-tag');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');

  let currentLightboxIndex = 0;

  function showLightboxCard(idx) {
    if (idx < 0) idx = polaroidCards.length - 1;
    if (idx >= polaroidCards.length) idx = 0;
    currentLightboxIndex = idx;

    const card = polaroidCards[idx];
    if (!card) return;

    const img = card.querySelector('.polaroid-img');
    const title = card.querySelector('.caption-title').textContent;
    const date = card.querySelector('.caption-date').textContent;
    const caption = card.getAttribute('data-caption') || title;
    const tag = card.getAttribute('data-tag') || `Memory ${idx + 1}`;

    if (lightbox && lightboxImg) {
      lightboxImg.src = img.src;
      lightboxImg.style.objectPosition = img.style.objectPosition || 'center center';
      lightboxTitle.textContent = title;
      lightboxDesc.textContent = caption;
      lightboxTag.textContent = `${tag} • ${date}`;
      const lightboxCounter = document.getElementById('lightbox-counter');
      if (lightboxCounter) {
        lightboxCounter.textContent = `${idx + 1} of ${polaroidCards.length}`;
      }
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  polaroidCards.forEach((card, idx) => {
    card.addEventListener('click', () => {
      showLightboxCard(idx);
    });
  });

  function closeLightbox() {
    if (lightbox) {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);

  // Keyboard navigation for lightbox & story moments
  const sectionIds = ['moment-1', 'moment-2', 'moment-3', 'moment-4', 'moment-cake', 'moment-5'];
  window.addEventListener('keydown', (e) => {
    if (lightbox && lightbox.classList.contains('active')) {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        showLightboxCard(currentLightboxIndex + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        showLightboxCard(currentLightboxIndex - 1);
      }
      return;
    }

    // Story navigation via keyboard when lightbox is closed
    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      const scrollPos = window.scrollY + 200;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop > scrollPos) {
          e.preventDefault();
          scrollToSection(id);
          break;
        }
      }
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      const scrollPos = window.scrollY - 200;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop < scrollPos) {
          e.preventDefault();
          scrollToSection(id);
          break;
        }
      }
    }
  });


  // =========================================================================
  // 8. MOMENT 4: REASONS WHY I LOVE YOU (TAPPABLE HEARTS)
  // =========================================================================
  const heartsWall = document.getElementById('hearts-wall');
  const foundCountEl = document.getElementById('reasons-found-count');
  const progressFillEl = document.getElementById('reasons-progress-fill');
  const revealAllBtn = document.getElementById('reveal-all-btn');

  const reasonModal = document.getElementById('reason-modal');
  const reasonModalBackdrop = document.getElementById('reason-modal-backdrop');
  const reasonModalClose = document.getElementById('reason-modal-close');
  const modalNumberEl = document.getElementById('modal-reason-number');
  const modalTitleEl = document.getElementById('modal-reason-title');
  const modalTextEl = document.getElementById('modal-reason-text');
  const modalNextBtn = document.getElementById('modal-next-heart');

  let currentReasonIndex = 0;
  const discoveredReasons = new Set();

  function renderHeartsWall() {
    if (!heartsWall) return;
    heartsWall.innerHTML = '';

    reasonsData.forEach((item, index) => {
      const btn = document.createElement('button');
      btn.className = 'interactive-heart-btn';
      btn.setAttribute('data-id', item.id);
      btn.setAttribute('aria-label', `Reason ${item.id}: ${item.title}`);

      btn.innerHTML = `
        <svg class="heart-btn-icon" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
        <span class="heart-btn-number">#${item.id}</span>
        <span class="heart-btn-hint">Tap me</span>
      `;

      btn.addEventListener('click', (e) => {
        openReasonModal(index);
        burstMiniHearts(e.clientX, e.clientY);
      });

      heartsWall.appendChild(btn);
    });
  }

  function openReasonModal(index) {
    currentReasonIndex = index;
    const item = reasonsData[index];
    if (!item) return;

    discoveredReasons.add(item.id);
    updateReasonsProgress();

    // Mark button on wall as revealed
    const btns = heartsWall.querySelectorAll('.interactive-heart-btn');
    if (btns[index]) {
      btns[index].classList.add('revealed');
    }

    if (modalNumberEl) modalNumberEl.textContent = `Reason #${item.id} of ${reasonsData.length}`;
    if (modalTitleEl) modalTitleEl.textContent = item.title;
    if (modalTextEl) modalTextEl.textContent = item.text;

    if (reasonModal) {
      reasonModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeReasonModal() {
    if (reasonModal) {
      reasonModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  function updateReasonsProgress() {
    const count = discoveredReasons.size;
    if (foundCountEl) foundCountEl.textContent = count;
    if (progressFillEl) {
      const pct = (count / reasonsData.length) * 100;
      progressFillEl.style.width = `${pct}%`;
    }
    if (count === reasonsData.length) {
      confetti.burst(window.innerWidth / 2, window.innerHeight * 0.5, 60);
    }
  }

  function burstMiniHearts(x, y) {
    confetti.burst(x, y, 20);
  }

  if (reasonModalClose) reasonModalClose.addEventListener('click', closeReasonModal);
  if (reasonModalBackdrop) reasonModalBackdrop.addEventListener('click', closeReasonModal);

  if (modalNextBtn) {
    modalNextBtn.addEventListener('click', () => {
      const nextIndex = (currentReasonIndex + 1) % reasonsData.length;
      openReasonModal(nextIndex);
    });
  }

  if (revealAllBtn) {
    revealAllBtn.addEventListener('click', () => {
      reasonsData.forEach(item => discoveredReasons.add(item.id));
      const btns = heartsWall.querySelectorAll('.interactive-heart-btn');
      btns.forEach(b => b.classList.add('revealed'));
      updateReasonsProgress();
      confetti.burst(window.innerWidth / 2, window.innerHeight * 0.5, 80);
    });
  }

  renderHeartsWall();


  // =========================================================================
  // 9. MOMENT 4.5: BIRTHDAY CAKE & MAKE A WISH
  // =========================================================================
  const interactiveCake = document.getElementById('interactive-cake');
  const btnBlowCandles = document.getElementById('btn-blow-candles');
  const flames = document.querySelectorAll('.candle-flame');
  const candles = document.querySelectorAll('.candle');
  const wishInstruction = document.getElementById('wish-instruction');
  const wishSuccessBox = document.getElementById('wish-success-box');
  const btnToFinale = document.getElementById('btn-to-finale');

  let candlesBlownOut = false;

  function blowOutCandles() {
    if (candlesBlownOut) return;
    candlesBlownOut = true;

    // Extinguish flames with slight stagger
    flames.forEach((flame, idx) => {
      setTimeout(() => {
        flame.classList.remove('active');
      }, idx * 120);
    });

    // Trigger smoke animation
    candles.forEach((candle, idx) => {
      setTimeout(() => {
        candle.classList.add('blown');
      }, idx * 120);
    });

    // Audio chime & confetti
    audioEngine.playCelebrationChime();
    confetti.burst(window.innerWidth / 2, window.innerHeight * 0.45, 100);

    // Update instruction and button text
    if (wishInstruction) {
      wishInstruction.innerHTML = `<span>✨ Whoosh! Your sweet wish is floating to the stars! ✨</span>`;
    }

    if (btnBlowCandles) {
      btnBlowCandles.disabled = true;
      btnBlowCandles.style.opacity = '0.6';
      btnBlowCandles.innerHTML = `<span>Candles Extinguished 🕯️</span>`;
    }

    setTimeout(() => {
      if (wishSuccessBox) {
        wishSuccessBox.classList.add('active');
        wishSuccessBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 800);
  }

  if (interactiveCake) {
    interactiveCake.addEventListener('click', blowOutCandles);
  }

  if (btnBlowCandles) {
    btnBlowCandles.addEventListener('click', blowOutCandles);
  }

  if (btnToFinale) {
    btnToFinale.addEventListener('click', () => {
      scrollToSection('moment-5');
    });
  }


  // =========================================================================
  // 10. MOMENT 5: GRAND FINALE - 22ND BIRTHDAY CELEBRATION
  // =========================================================================
  const btnShowerLove = document.getElementById('btn-shower-love');
  const btnReplayJourney = document.getElementById('btn-replay-journey');

  if (btnShowerLove) {
    btnShowerLove.addEventListener('click', () => {
      audioEngine.playCelebrationChime();
      // Grand celebratory multi-wave confetti & heart cannons
      confetti.burst(window.innerWidth * 0.25, window.innerHeight * 0.45, 90);
      setTimeout(() => {
        confetti.burst(window.innerWidth * 0.75, window.innerHeight * 0.45, 90);
      }, 200);
      setTimeout(() => {
        confetti.burst(window.innerWidth * 0.5, window.innerHeight * 0.35, 130);
      }, 450);
      setTimeout(() => {
        confetti.burst(window.innerWidth * 0.5, window.innerHeight * 0.6, 90);
      }, 700);
    });
  }

  if (btnReplayJourney) {
    btnReplayJourney.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  // =========================================================================
  // 11. QUICK CUSTOMIZER DRAWER (LOCALSTORAGE PERSISTENCE)
  // =========================================================================
  const btnOpenEditor = document.getElementById('btn-open-editor');
  const customizerDrawer = document.getElementById('customizer-drawer');
  const drawerClose = document.getElementById('drawer-close');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const btnSaveCustomizations = document.getElementById('btn-save-customizations');

  const editBfName = document.getElementById('edit-bf-name');
  const editYourName = document.getElementById('edit-your-name');
  const editBirthdayWish = document.getElementById('edit-birthday-wish');
  const editLetterText = document.getElementById('edit-letter-text');

  // Load Saved Customizations
  function loadCustomizations() {
    const saved = localStorage.getItem('romantic_birthday_customizations');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data.bfName) applyBfName(data.bfName);
        if (data.yourName) applyYourName(data.yourName);
        if (data.birthdayWish) applyBirthdayWish(data.birthdayWish);
      } catch (e) {
        console.error('Error loading customization data:', e);
      }
    }
  }

  function applyBfName(name) {
    const scriptHighlight = document.querySelector('.welcome-title .script-highlight');
    if (scriptHighlight) scriptHighlight.textContent = name;
    if (editBfName) editBfName.value = name;
  }

  function applyYourName(name) {
    const scriptSign = document.querySelector('.letter-signature .script-sign');
    if (scriptSign) scriptSign.textContent = name;
    if (editYourName) editYourName.value = name;
  }

  function applyBirthdayWish(wish) {
    const wishCardText = document.querySelector('.wish-card-text');
    if (wish && wishCardText) {
      wishCardText.textContent = wish;
      if (editBirthdayWish) editBirthdayWish.value = wish;
    }
  }

  function applyLetterText(text) {
    const letterParagraphs = document.querySelectorAll('.letter-content .letter-paragraph');
    if (text && letterParagraphs.length > 0) {
      letterParagraphs[0].textContent = text;
      if (editLetterText) editLetterText.value = text;
    }
  }

  function openCustomizer() {
    if (customizerDrawer) {
      customizerDrawer.classList.add('active');
    }
  }

  function closeCustomizer() {
    if (customizerDrawer) {
      customizerDrawer.classList.remove('active');
    }
  }

  if (btnOpenEditor) btnOpenEditor.addEventListener('click', openCustomizer);
  if (drawerClose) drawerClose.addEventListener('click', closeCustomizer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeCustomizer);

  if (btnSaveCustomizations) {
    btnSaveCustomizations.addEventListener('click', () => {
      const data = {
        bfName: editBfName.value.trim() || 'My Love',
        yourName: editYourName.value.trim() || 'Your Favorite Person ❤️',
        birthdayWish: editBirthdayWish ? editBirthdayWish.value.trim() : '',
        letterText: editLetterText.value.trim()
      };

      localStorage.setItem('romantic_birthday_customizations', JSON.stringify(data));
      applyBfName(data.bfName);
      applyYourName(data.yourName);
      if (data.birthdayWish) applyBirthdayWish(data.birthdayWish);
      if (data.letterText) applyLetterText(data.letterText);

      closeCustomizer();
      confetti.burst(window.innerWidth / 2, window.innerHeight * 0.5, 50);
    });
  }

  loadCustomizations();

});
