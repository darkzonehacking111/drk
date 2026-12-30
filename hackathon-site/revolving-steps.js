/**
 * UDHBHAV 2027 — 3D Revolving Staircase Kinetic Arena
 * 4-Step Staircase Recreation: Each step rotates vertically around X with staggered kinetic rhythm
 * Displays: Step 1: "UDHBHAV", Step 2: "27", Step 3: "28-29", Step 4: "JAN"
 */

(function () {
  'use strict';

  const RV_MODES = {
    udhbhav: {
      bg: '#D80000',
      title: 'UDHBHAV 2027',
      date: 'OFFICIAL DATES: 28–29 JANUARY 2027 • AUDITORIUM 1, PIET JAIPUR',
      textColor: '#D80000',
      tiers: ['UDHBHAV', '27', '28-29', 'JAN']
    },
    sprint: {
      bg: '#1D4ED8',
      title: '36-HOUR NON-STOP SPRINT',
      date: 'SPRINT TIMELINE: 28 JAN 10:00 AM – 29 JAN 04:00 PM IST',
      textColor: '#1D4ED8',
      tiers: ['36-HOUR', 'NON-STOP', 'HACKATHON', 'SPRINT']
    },
    prizes: {
      bg: '#D97706',
      title: '₹1,00,000+ PRIZE POOL',
      date: 'VALEDICTORY GALA: 29 JANUARY 2027 • 05:30 PM IST',
      textColor: '#D97706',
      tiers: ['CASH POOL', '₹1,00,000', 'BOUNTIES', 'INCUBATION']
    },
    tracks: {
      bg: '#059669',
      title: '10 PROBLEM DOMAINS',
      date: 'PROBLEM EMBARGO LIFTS: 28 JANUARY 2027 • 09:00 AM IST',
      textColor: '#059669',
      tiers: ['AI & ML', 'WEB3 DEFI', 'ROBOTICS', 'OPEN INNO']
    },
    finale: {
      bg: '#7C3AED',
      title: 'NATIONAL CHAMPIONSHIP',
      date: 'AUDITORIUM GRAND FINALE: 29 JANUARY 2027 • LIVE STAGE',
      textColor: '#7C3AED',
      tiers: ['IDEATE', 'PROTOTYPE', 'DEMO DAY', 'PODIUM']
    }
  };

  class RevolvingStepsEngine {
    constructor() {
      this.currentModeKey = 'udhbhav';
      this.spinSpeed = 0.016;
      this.isSpinning = true;
      this.speedMultiplier = 1;
      this.spinDirection = 1;
      this.stepMeshes = [];
      this.isInitialized = false;

      this.init();
    }

    init() {
      this.container = document.getElementById('rvStageContainer');
      this.canvas = document.getElementById('rvThreeCanvas');
      this.section = document.getElementById('revolvingStepsSection');

      if (!this.container || !this.canvas) {
        return;
      }

      if (typeof THREE === 'undefined') {
        console.warn('Three.js not loaded. Skipping 3D Revolving Steps.');
        return;
      }

      try {
        this.setupThree();
        this.setupMaterials();
        this.buildSteps(this.currentModeKey);
        this.setupInteraction();
        this.setupResize();
        this.animate();
        this.isInitialized = true;
      } catch (err) {
        console.warn('RevolvingStepsEngine WebGL init note:', err);
      }
    }

    setupThree() {
      const w = this.container.clientWidth || window.innerWidth || 800;
      const h = this.container.clientHeight || 520;

      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'default'
      });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.setSize(w, h, false);

      this.scene = new THREE.Scene();

      this.camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 100);
      this.updateCameraFov(w, h);

      // Lights for rich 3D shading
      const ambient = new THREE.AmbientLight(0xffffff, 0.95);
      this.scene.add(ambient);

      const dirLight = new THREE.DirectionalLight(0xffffff, 0.9);
      dirLight.position.set(6, 12, 8);
      this.scene.add(dirLight);

      const fillLight = new THREE.DirectionalLight(0xffffff, 0.45);
      fillLight.position.set(-6, -4, 4);
      this.scene.add(fillLight);

      const rimLight = new THREE.PointLight(0xd80000, 1.8, 30);
      rimLight.position.set(0, 0, -5);
      this.scene.add(rimLight);
      this.rimLight = rimLight;

      this.stepsGroup = new THREE.Group();
      // High-angle isometric tilt matching reference video
      this.stepsGroup.rotation.x = -0.16;
      this.stepsGroup.rotation.y = 0.22;
      this.scene.add(this.stepsGroup);
    }

    updateCameraFov(w, h) {
      if (!this.camera || !this.renderer) return;
      const width = w || (this.container ? this.container.clientWidth : 800);
      const height = h || (this.container ? this.container.clientHeight : 520);
      const aspect = width / height;

      this.camera.aspect = aspect;

      if (width < 768) {
        const factor = Math.max(1, 768 / width);
        this.camera.position.set(0, 3.2 * Math.min(factor, 1.3), 11.5 * Math.min(factor, 1.8));
      } else {
        this.camera.position.set(0, 3.2, 11.5);
      }
      this.camera.lookAt(0, -0.15, 0);
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(width, height, false);
    }

    setupMaterials() {
      this.sideMat = new THREE.MeshStandardMaterial({
        color: 0x080808,
        roughness: 0.35,
        metalness: 0.2
      });

      // 4-Step Staircase Tier Configuration with descending Y and stepped forward Z
      this.tierConfig = [
        { w: 4.2, h: 0.85, d: 1.15, y: 1.35, z: -1.2 }, // Step 1 (top): "UDHBHAV"
        { w: 5.4, h: 0.85, d: 1.15, y: 0.45, z: -0.4 }, // Step 2: "27"
        { w: 6.6, h: 0.85, d: 1.15, y: -0.45, z: 0.4 }, // Step 3: "28-29"
        { w: 7.8, h: 0.85, d: 1.15, y: -1.35, z: 1.2 }  // Step 4 (bottom): "JAN"
      ];
    }

    createStepTexture(text, textColor, bgColor = '#080808', flip = false) {
      const cv = document.createElement('canvas');
      cv.width = 1024;
      cv.height = 256;
      const ctx = cv.getContext('2d');

      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, cv.width, cv.height);

      ctx.save();
      if (flip) {
        ctx.translate(cv.width / 2, cv.height / 2);
        ctx.rotate(Math.PI);
        ctx.translate(-cv.width / 2, -cv.height / 2);
      }

      ctx.fillStyle = textColor;
      // Responsive font sizing depending on word length
      let fontSize = 165;
      if (text.length > 5) fontSize = 145;
      if (text.length <= 3) fontSize = 185;

      ctx.font = '900 ' + fontSize + 'px "Anton", "Arial Black", "Impact", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, cv.width / 2, cv.height / 2);

      // Clean border accent matching the reference video block bevels
      ctx.strokeStyle = textColor;
      ctx.lineWidth = 10;
      ctx.strokeRect(6, 6, cv.width - 12, cv.height - 12);

      ctx.restore();

      const tex = new THREE.CanvasTexture(cv);
      tex.needsUpdate = true;
      return tex;
    }

    buildSteps(modeKey) {
      const mode = RV_MODES[modeKey] || RV_MODES.udhbhav;

      // Remove existing meshes
      this.stepMeshes.forEach(mesh => this.stepsGroup.remove(mesh));
      this.stepMeshes = [];

      if (this.rimLight) {
        this.rimLight.color.set(mode.textColor);
      }

      this.tierConfig.forEach((cfg, idx) => {
        const text = mode.tiers[idx] || '';

        // Textures for rotating faces
        const texFront = this.createStepTexture(text, mode.textColor, '#080808', false);
        const texBack  = this.createStepTexture(text, mode.textColor, '#080808', true);
        const texTop   = this.createStepTexture(text, mode.textColor, '#080808', false);
        const texBot   = this.createStepTexture(text, mode.textColor, '#080808', true);

        const frontMat = new THREE.MeshStandardMaterial({ map: texFront, roughness: 0.25, metalness: 0.1 });
        const backMat  = new THREE.MeshStandardMaterial({ map: texBack, roughness: 0.25, metalness: 0.1 });
        const topMat   = new THREE.MeshStandardMaterial({ map: texTop, roughness: 0.25, metalness: 0.1 });
        const botMat   = new THREE.MeshStandardMaterial({ map: texBot, roughness: 0.25, metalness: 0.1 });

        // Order: +X (right), -X (left), +Y (top), -Y (bottom), +Z (front), -Z (back)
        const materials = [
          this.sideMat, // Right
          this.sideMat, // Left
          topMat,       // Top
          botMat,       // Bottom
          frontMat,     // Front
          backMat       // Back
        ];

        const geo = new THREE.BoxGeometry(cfg.w, cfg.h, cfg.d);
        const mesh = new THREE.Mesh(geo, materials);
        mesh.position.set(0, cfg.y, cfg.z);

        // Staggered starting rotation offset for cascading kinetic wave
        mesh.rotation.x = idx * 0.4;

        this.stepsGroup.add(mesh);
        this.stepMeshes.push(mesh);
      });
    }

    switchMode(modeKey) {
      if (!RV_MODES[modeKey]) return;
      this.currentModeKey = modeKey;
      const mode = RV_MODES[modeKey];

      // Update Section Background
      if (this.section) {
        this.section.style.background = mode.bg;
      }

      const titleEl = document.getElementById('rvMainTitle');
      if (titleEl) titleEl.textContent = mode.title;

      const dateEl = document.getElementById('rvDateText');
      if (dateEl) dateEl.textContent = mode.date;

      document.querySelectorAll('.rv-mode-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-mode') === modeKey);
      });

      this.buildSteps(modeKey);
      try { if (typeof playCyberSound === 'function') playCyberSound('click'); } catch (e) {}
    }

    setupInteraction() {
      let isDragging = false;
      let prevMouseX = 0;
      let prevMouseY = 0;

      const onStart = (x, y) => {
        isDragging = true;
        prevMouseX = x;
        prevMouseY = y;
      };

      const onMove = (x, y) => {
        if (!isDragging) return;
        const dx = x - prevMouseX;
        const dy = y - prevMouseY;
        // User drag adjusts the viewing perspective in 3D
        this.stepsGroup.rotation.y += dx * 0.008;
        this.stepsGroup.rotation.x = Math.max(-0.6, Math.min(0.25, this.stepsGroup.rotation.x + dy * 0.005));
        prevMouseX = x;
        prevMouseY = y;
      };

      const onEnd = () => {
        isDragging = false;
      };

      this.container.addEventListener('mousedown', (e) => onStart(e.clientX, e.clientY));
      window.addEventListener('mouseup', onEnd);
      window.addEventListener('mousemove', (e) => onMove(e.clientX, e.clientY));

      this.container.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) onStart(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      window.addEventListener('touchend', onEnd);
      window.addEventListener('touchmove', (e) => {
        if (isDragging && e.touches.length === 1) onMove(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });

      this.isDragging = () => isDragging;
    }

    toggleSpin() {
      this.isSpinning = !this.isSpinning;
      const btn = document.getElementById('rvBtnPlayPause');
      if (btn) {
        btn.innerHTML = this.isSpinning ? '&#9208; PAUSE' : '&#9654; PLAY';
      }
      try { if (typeof playCyberSound === 'function') playCyberSound('click'); } catch (e) {}
    }

    boostSpin() {
      if (this.speedMultiplier === 1) this.speedMultiplier = 2;
      else if (this.speedMultiplier === 2) this.speedMultiplier = 3;
      else this.speedMultiplier = 1;

      const btn = document.getElementById('rvBtnSpeed');
      if (btn) {
        btn.innerHTML = '&#9889; ' + this.speedMultiplier + 'X SPEED';
      }
      try { if (typeof playCyberSound === 'function') playCyberSound('click'); } catch (e) {}
    }

    reverseSpin() {
      this.spinDirection *= -1;
      try { if (typeof playCyberSound === 'function') playCyberSound('click'); } catch (e) {}
    }

    resetAngle() {
      this.stepsGroup.rotation.x = -0.16;
      this.stepsGroup.rotation.y = 0.22;
      this.spinDirection = 1;
      this.speedMultiplier = 1;
      this.isSpinning = true;

      this.stepMeshes.forEach((mesh, idx) => {
        mesh.rotation.x = idx * 0.4;
      });

      const pBtn = document.getElementById('rvBtnPlayPause');
      if (pBtn) pBtn.innerHTML = '&#9208; PAUSE';

      const sBtn = document.getElementById('rvBtnSpeed');
      if (sBtn) sBtn.innerHTML = '&#9889; 1X SPEED';

      try { if (typeof playCyberSound === 'function') playCyberSound('click'); } catch (e) {}
    }

    setupResize() {
      window.addEventListener('resize', () => {
        if (!this.container) return;
        this.updateCameraFov();
      });
      window.addEventListener('orientationchange', () => {
        setTimeout(() => this.updateCameraFov(), 200);
      });
    }

    animate() {
      requestAnimationFrame(() => this.animate());

      // Each individual step rotates vertically around X with kinetic rhythm
      if (this.isSpinning && !this.isDragging()) {
        const baseSpeed = this.spinSpeed * this.speedMultiplier * this.spinDirection;
        this.stepMeshes.forEach((mesh) => {
          mesh.rotation.x += baseSpeed;
        });
      }

      if (this.renderer && this.scene && this.camera) {
        this.renderer.render(this.scene, this.camera);
      }
    }
  }

  // Global instance and exports
  window.revolvingStepsEngine = null;

  window.initRevolvingSteps = function () {
    if (!window.revolvingStepsEngine) {
      window.revolvingStepsEngine = new RevolvingStepsEngine();
    }
  };

  window.switchRvMode = function (modeKey) {
    if (window.revolvingStepsEngine) {
      window.revolvingStepsEngine.switchMode(modeKey);
    }
  };

  window.toggleRvSpin = function () {
    if (window.revolvingStepsEngine) {
      window.revolvingStepsEngine.toggleSpin();
    }
  };

  window.boostRvSpin = function () {
    if (window.revolvingStepsEngine) {
      window.revolvingStepsEngine.boostSpin();
    }
  };

  window.reverseRvSpin = function () {
    if (window.revolvingStepsEngine) {
      window.revolvingStepsEngine.reverseSpin();
    }
  };

  window.resetRvAngle = function () {
    if (window.revolvingStepsEngine) {
      window.revolvingStepsEngine.resetAngle();
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.initRevolvingSteps);
  } else {
    window.initRevolvingSteps();
  }
})();
