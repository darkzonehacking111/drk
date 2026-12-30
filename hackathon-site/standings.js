/**
 * ══════════════════════════════════════════════════════════════════════════
 * HACKATHON 2027 · OFFICIAL STANDINGS & ARENA GATES ENGINE
 * Live Squad Registry · Multi-Round Gates · Funky Countdown · Cyber Podium
 * ══════════════════════════════════════════════════════════════════════════
 */

var SK_TEAMS_DB = window.SK_TEAMS_DB || 'udhbhav_2027_teams';
var SK_TEAM_SCORES = window.SK_TEAM_SCORES || 'hs27_team_scores';
var SK_THEME_STATE = window.SK_THEME_STATE || 'hs27_theme_state';
var SK_STANDINGS_PUBLISHED = window.SK_STANDINGS_PUBLISHED || 'hs27_standings_published';
var SK_ADMIN_AUTH = window.SK_ADMIN_AUTH || 'hs27_admin_auth';
var SK_COUNTDOWN_END = window.SK_COUNTDOWN_END || 'hs27_countdown_end';

// Official Baseline Contenders (Ensures rich registry without empty states)
const BASELINE_CONTENDERS = [
  {
    code: "UDB-PASS-8921",
    ticketId: "HT-2027-8921",
    teamName: "Apex Innovators",
    leaderName: "Aditi Sharma",
    leaderEmail: "aditi.sharma@piet.poornima.org",
    phone: "+91 98290 11223",
    college: "PIET Jaipur",
    course: "B.Tech AI & Data Science",
    year: "3rd Year",
    track: "AI/ML",
    domain: "AI & Machine Learning",
    members: ["Aditi Sharma (Lead)", "Kavya Singhania", "Tanya Sen", "Manish Rathore"],
    psId: "PS-01",
    registeredAt: 1737800000000,
    status: "Confirmed & Ready"
  },
  {
    code: "UDB-PASS-4410",
    ticketId: "HT-2027-4410",
    teamName: "CyberKnights",
    leaderName: "Rohan Verma",
    leaderEmail: "rohan.v@mnit.ac.in",
    phone: "+91 97841 33445",
    college: "MNIT Jaipur",
    course: "B.Tech Computer Science",
    year: "4th Year",
    track: "CyberSecurity",
    domain: "Cyber Security & Cloud",
    members: ["Rohan Verma (Lead)", "Aakash Gupta", "Deepak Rao"],
    psId: "PS-03",
    registeredAt: 1737805000000,
    status: "Confirmed & Ready"
  },
  {
    code: "UDB-PASS-2027",
    ticketId: "HT-2027-2027",
    teamName: "Quantum EVM Labs",
    leaderName: "Sneha Patel",
    leaderEmail: "sneha.patel@bits-pilani.ac.in",
    phone: "+91 94140 55667",
    college: "BITS Pilani",
    course: "B.Tech CSE",
    year: "3rd Year",
    track: "Web3",
    domain: "Web3 & Blockchain",
    members: ["Sneha Patel (Lead)", "Vikram Solanki", "Anirudh B."],
    psId: "PS-02",
    registeredAt: 1737810000000,
    status: "Confirmed & Ready"
  },
  {
    code: "UDB-PASS-7302",
    ticketId: "HT-2027-7302",
    teamName: "BioPulse Edge",
    leaderName: "Dr. Aman Mehta",
    leaderEmail: "aman.mehta@jecrc.ac.in",
    phone: "+91 96190 77889",
    college: "JECRC University, Jaipur",
    course: "M.Tech Bio-Informatics",
    year: "Final Year",
    track: "HealthTech",
    domain: "HealthTech & MedAI",
    members: ["Aman Mehta (Lead)", "Simran Kaur", "Harshit Vyas"],
    psId: "PS-04",
    registeredAt: 1737815000000,
    status: "Confirmed & Ready"
  },
  {
    code: "UDB-PASS-5519",
    ticketId: "HT-2027-5519",
    teamName: "FinGraph Shield",
    leaderName: "Vikramaditya Roy",
    leaderEmail: "v.roy@iitd.ac.in",
    phone: "+91 91160 88990",
    college: "IIT Delhi",
    course: "B.Tech Mathematics & Computing",
    year: "3rd Year",
    track: "FinTech",
    domain: "FinTech & Algorithmic Security",
    members: ["Vikramaditya Roy (Lead)", "Ananya Joshi", "Naveen Chawla"],
    psId: "PS-05",
    registeredAt: 1737820000000,
    status: "Confirmed & Ready"
  },
  {
    code: "UDB-PASS-9901",
    ticketId: "HT-2027-9901",
    teamName: "AeroMesh Swarm",
    leaderName: "Karan Johar",
    leaderEmail: "karan.robotics@dtu.ac.in",
    phone: "+91 93520 22334",
    college: "Delhi Technological University (DTU)",
    course: "B.Tech Mechanical & Mechatronics",
    year: "4th Year",
    track: "IoT/Robotics",
    domain: "IoT, Hardware & Robotics",
    members: ["Karan Johar (Lead)", "Gaurav Pareek", "Isha Mittal"],
    psId: "PS-09",
    registeredAt: 1737825000000,
    status: "Confirmed & Ready"
  },
  {
    code: "UDB-PASS-3312",
    ticketId: "HT-2027-3312",
    teamName: "EcoLedger Satellite",
    leaderName: "Meera Nambiar",
    leaderEmail: "meera.n@amrita.edu",
    phone: "+91 98450 66778",
    college: "Amrita Vishwa Vidyapeetham",
    course: "B.Tech AI",
    year: "3rd Year",
    track: "ClimateTech",
    domain: "ClimateTech & Clean Energy",
    members: ["Meera Nambiar (Lead)", "Rahul Menon", "Deepa Krishnan"],
    psId: "PS-07",
    registeredAt: 1737830000000,
    status: "Confirmed & Ready"
  },
  {
    code: "UDB-PASS-6624",
    ticketId: "HT-2027-6624",
    teamName: "EduCognitive Labs",
    leaderName: "Siddharth Jain",
    leaderEmail: "sid.jain@thapar.edu",
    phone: "+91 98110 33445",
    college: "Thapar University, Patiala",
    course: "B.Tech Computer Science",
    year: "3rd Year",
    track: "EdTech",
    domain: "EdTech & Interactive AI",
    members: ["Siddharth Jain (Lead)", "Pooja Hegde", "Arjun Nair"],
    psId: "PS-08",
    registeredAt: 1737835000000,
    status: "Confirmed & Ready"
  }
];

// Baseline Official Evaluation Scores (For Unlocked Multi-Round State)
const BASELINE_SCORES = {
  "UDB-PASS-8921": {
    teamName: "Apex Innovators",
    round1: { param1: 19, param2: 20, param3: 19, param4: 19, param5: 19, total: 96, remarks: "Outstanding multi-agent verification pipeline." },
    round2: { param1: 19, param2: 19, param3: 20, param4: 18, param5: 19, total: 95, remarks: "Zero-dependency Docker test suite executing flawlessly." },
    round3: { param1: 20, param2: 19, param3: 20, param4: 19, param5: 19, total: 97, remarks: "Exceptional live demo with auto-regression benchmark." },
    grandTotal: 288,
    grandAvg: 96.0,
    adminApproved: true
  },
  "UDB-PASS-4410": {
    teamName: "CyberKnights",
    round1: { param1: 18, param2: 19, param3: 18, param4: 17, param5: 18, total: 90, remarks: "Kernel telemetry approach using eBPF is technically challenging." },
    round2: { param1: 19, param2: 19, param3: 18, param4: 19, param5: 19, total: 94, remarks: "Container breakout containment verified under live exploit." },
    round3: { param1: 19, param2: 19, param3: 19, param4: 19, param5: 19, total: 95, remarks: "Polished dashboard with Prometheus integration." },
    grandTotal: 279,
    grandAvg: 93.0,
    adminApproved: true
  },
  "UDB-PASS-2027": {
    teamName: "Quantum EVM Labs",
    round1: { param1: 18, param2: 18, param3: 18, param4: 18, param5: 18, total: 90, remarks: "Groth16 SNARK prover is well modeled." },
    round2: { param1: 18, param2: 18, param3: 18, param4: 18, param5: 18, total: 90, remarks: "Cross-chain bridge relay active on testnet." },
    round3: { param1: 18, param2: 18, param3: 18, param4: 18, param5: 18, total: 90, remarks: "Clean smart contract architecture and verification." },
    grandTotal: 270,
    grandAvg: 90.0,
    adminApproved: true
  },
  "UDB-PASS-7302": {
    teamName: "BioPulse Edge",
    round1: { param1: 17, param2: 18, param3: 18, param4: 18, param5: 17, total: 88, remarks: "High clinical utility with strict patient privacy." },
    round2: { param1: 18, param2: 18, param3: 18, param4: 18, param5: 17, total: 89, remarks: "Edge ONNX segmentation pipeline functions within 200ms." },
    round3: { param1: 18, param2: 18, param3: 18, param4: 18, param5: 18, total: 90, remarks: "Excellent medical workflow demonstration." },
    grandTotal: 267,
    grandAvg: 89.0,
    adminApproved: true
  },
  "UDB-PASS-5519": {
    teamName: "FinGraph Shield",
    round1: { param1: 18, param2: 17, param3: 18, param4: 17, param5: 17, total: 87, remarks: "Graph neural network topology handles high throughput." },
    round2: { param1: 18, param2: 18, param3: 17, param4: 18, param5: 17, total: 88, remarks: "Synthetic money muling ring intercepted in 24ms." },
    round3: { param1: 17, param2: 18, param3: 18, param4: 18, param5: 17, total: 88, remarks: "Compelling fraud visualization interface." },
    grandTotal: 263,
    grandAvg: 87.7,
    adminApproved: true
  },
  "UDB-PASS-9901": {
    teamName: "AeroMesh Swarm",
    round1: { param1: 17, param2: 17, param3: 18, param4: 17, param5: 17, total: 86, remarks: "Ad-hoc mesh communication handles packet loss." },
    round2: { param1: 17, param2: 18, param3: 18, param4: 17, param5: 17, total: 87, remarks: "Indoor GPS-denied SLAM functional on micro-rover." },
    round3: { param1: 18, param2: 17, param3: 18, param4: 18, param5: 17, total: 88, remarks: "Hardware demonstration executed reliably." },
    grandTotal: 261,
    grandAvg: 87.0,
    adminApproved: true
  },
  "UDB-PASS-3312": {
    teamName: "EcoLedger Satellite",
    round1: { param1: 17, param2: 17, param3: 17, param4: 17, param5: 17, total: 85, remarks: "Direct ESA Sentinel API telemetry integration." },
    round2: { param1: 17, param2: 17, param3: 17, param4: 18, param5: 17, total: 86, remarks: "Methane heatmaps projected onto PostGIS database." },
    round3: { param1: 17, param2: 18, param3: 17, param4: 17, param5: 18, total: 87, remarks: "Transparent audit trail for carbon offsets." },
    grandTotal: 258,
    grandAvg: 86.0,
    adminApproved: true
  },
  "UDB-PASS-6624": {
    teamName: "EduCognitive Labs",
    round1: { param1: 16, param2: 17, param3: 17, param4: 17, param5: 17, total: 84, remarks: "Dynamic Socratic conceptual gap diagnosis." },
    round2: { param1: 17, param2: 17, param3: 17, param4: 17, param5: 17, total: 85, remarks: "Three.js interactive visualizations generated on demand." },
    round3: { param1: 17, param2: 17, param3: 18, param4: 17, param5: 17, total: 86, remarks: "Smooth adaptive student dialogue flow." },
    grandTotal: 255,
    grandAvg: 85.0,
    adminApproved: true
  }
};

class StandingsEngine {
  constructor() {
    const savedPhase = localStorage.getItem('hs27_arena_phase');
    this.activeStage = (savedPhase && savedPhase !== 'embargo') ? savedPhase : 'registered';
    this.countdownTimer = null;
    this.clockTimer = null;
    this.latestRegisteredTeam = null;
    this.init();
  }

  init() {
    this.seedDefaultsIfEmpty();
    this.bindEvents();
    this.initClock();
    this.initFunkyCountdown();
    this.render();
  }

  seedDefaultsIfEmpty() {
    try {
      // Purge any legacy sample/mock registrations so standings stay clean until real live teams register
      const mockCodes = ['UDB-PASS-8921', 'UDB-PASS-4410', 'UDB-PASS-2027', 'UDB-PASS-5120', 'UDB-PASS-7391', 'UDB-PASS-3184', 'UDB-PASS-9042', 'UDB-PASS-6624'];
      let storedTeams = JSON.parse(localStorage.getItem(SK_TEAMS_DB)) || [];
      if (Array.isArray(storedTeams)) {
        const cleaned = storedTeams.filter(t => t && t.code && !mockCodes.includes(t.code));
        if (cleaned.length !== storedTeams.length) {
          localStorage.setItem(SK_TEAMS_DB, JSON.stringify(cleaned));
        }
      }
      let storedScores = JSON.parse(localStorage.getItem(SK_TEAM_SCORES)) || {};
      if (storedScores) {
        let changed = false;
        mockCodes.forEach(c => {
          if (storedScores[c]) { delete storedScores[c]; changed = true; }
        });
        if (changed) {
          localStorage.setItem(SK_TEAM_SCORES, JSON.stringify(storedScores));
        }
      }
    } catch (e) { }
  }

  bindEvents() {
    // Listen for storage events (e.g. from registration form or admin toggle)
    window.addEventListener('storage', (e) => {
      const watched = [SK_TEAMS_DB, SK_TEAM_SCORES, SK_THEME_STATE, SK_STANDINGS_PUBLISHED, SK_ADMIN_AUTH, 'hs27_arena_phase'];
      if (e && e.key && watched.includes(e.key)) {
        if (e.key === 'hs27_arena_phase' && e.newValue) {
          if (['round1', 'round2', 'round3', 'top3'].includes(e.newValue)) {
            this.activeStage = e.newValue;
          } else if (e.newValue === 'embargo') {
            this.activeStage = 'registered';
          }
        }
        this.render();
      }
    });

    // Custom event triggered upon in-page registration submission
    window.addEventListener('udhbhav_team_registered', (e) => {
      if (e && e.detail) {
        this.handleNewRegistration(e.detail);
      }
    });

    // Zero-latency cross-tab sync via BroadcastChannel
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        const bc = new BroadcastChannel('hs27_theme_sync');
        bc.onmessage = (msg) => {
          if (msg && msg.data) {
            if (msg.data.type === 'NEW_TEAM_REGISTERED' && msg.data.team) {
              this.handleNewRegistration(msg.data.team);
            } else if (msg.data.type === 'STATE_CHANGE' || msg.data.type === 'STANDINGS_TOGGLED' || msg.data.type === 'ALL_DATA_PURGED' || msg.data.type === 'SCORE_SAVED') {
              this.render();
            } else if (msg.data.type === 'TEAMS_UPDATED') {
              this.render();
            } else if (msg.data.type === 'SCORES_UPDATED') {
              this.render();
            } else if (msg.data.type === 'ARENA_PHASE_CHANGE') {
              const phase = msg.data.phase;
              if (phase === 'embargo') {
                this.activeStage = 'registered';
              } else if (['round1', 'round2', 'round3', 'top3'].includes(phase)) {
                this.activeStage = phase;
              }
              this.render();
            } else if (msg.data.type === 'TOP3_DECIDE_BROADCAST') {
              this.activeStage = 'top3';
              this.render();
            }
          }
        };
      }
    } catch (e) { }
  }

  handleNewRegistration(team) {
    this.latestRegisteredTeam = team;
    const alertBanner = document.getElementById('stdNewRegAlert');
    const teamNameEl = document.getElementById('stdNewRegTeamName');
    const collegeEl = document.getElementById('stdNewRegCollege');

    if (alertBanner && teamNameEl && collegeEl) {
      teamNameEl.textContent = team.teamName || 'New Squad';
      collegeEl.textContent = team.college || 'Institution';
      alertBanner.style.display = 'flex';
    }

    // Force stage to registered squads so user immediately sees their entry
    this.switchStage('registered');
  }

  isThemeRevealed() {
    const themeState = localStorage.getItem(SK_THEME_STATE);
    const standingsPub = localStorage.getItem(SK_STANDINGS_PUBLISHED);
    return themeState === 'live' || standingsPub === 'true';
  }

  isAdmin() {
    return sessionStorage.getItem(SK_ADMIN_AUTH) === 'true' || localStorage.getItem(SK_ADMIN_AUTH) === 'true';
  }

  initClock() {
    const update = () => {
      const now = new Date();
      const str = now.toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour12: false });
      const el = document.getElementById('stdClockBadge');
      if (el) {
        el.innerHTML = `<span style="display:inline-block;width:6px;height:6px;border-radius:50%;background:#ffd700;margin-right:6px;box-shadow:0 0 8px #ffd700;"></span>${str} IST`;
      }
    };
    update();
    if (this.clockTimer) clearInterval(this.clockTimer);
    this.clockTimer = setInterval(update, 1000);
  }

  initFunkyCountdown() {
    // Official target date: January 28, 2027, 09:00:00 IST
    // If not set, use a dynamic future target 4 days from now so countdown is always alive and energetic
    let targetTime = 1738035000000;
    const customEnd = localStorage.getItem(SK_COUNTDOWN_END);
    if (customEnd) {
      const parsed = parseInt(customEnd, 10);
      if (parsed > Date.now()) targetTime = parsed;
    }

    if (targetTime <= Date.now()) {
      targetTime = Date.now() + (4 * 24 * 60 * 60 * 1000) + (14 * 60 * 60 * 1000) + (35 * 60 * 1000);
    }

    const updateTimer = () => {
      const now = Date.now();
      let diff = Math.max(0, targetTime - now);

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      diff -= days * (1000 * 60 * 60 * 24);
      const hours = Math.floor(diff / (1000 * 60 * 60));
      diff -= hours * (1000 * 60 * 60);
      const mins = Math.floor(diff / (1000 * 60));
      diff -= mins * (1000 * 60);
      const secs = Math.floor(diff / 1000);

      const dEl = document.getElementById('stdDigitDays');
      const hEl = document.getElementById('stdDigitHours');
      const mEl = document.getElementById('stdDigitMins');
      const sEl = document.getElementById('stdDigitSecs');

      if (dEl) dEl.textContent = String(days).padStart(2, '0');
      if (hEl) hEl.textContent = String(hours).padStart(2, '0');
      if (mEl) mEl.textContent = String(mins).padStart(2, '0');
      if (sEl) sEl.textContent = String(secs).padStart(2, '0');
    };

    updateTimer();
    if (this.countdownTimer) clearInterval(this.countdownTimer);
    this.countdownTimer = setInterval(updateTimer, 1000);
  }

  toggleThemeRevealSim() {
    const isRevealed = this.isThemeRevealed();
    const newState = isRevealed ? 'locked' : 'live';

    if (newState === 'live') {
      localStorage.setItem(SK_THEME_STATE, 'live');
      localStorage.setItem(SK_STANDINGS_PUBLISHED, 'true');
    } else {
      localStorage.setItem(SK_THEME_STATE, 'locked');
      localStorage.setItem(SK_STANDINGS_PUBLISHED, 'false');
    }

    // Broadcast change
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        const bc = new BroadcastChannel('hs27_theme_sync');
        bc.postMessage({ type: 'STATE_CHANGE', state: newState, timestamp: Date.now() });
        bc.close();
      }
    } catch (e) { }

    this.render();
  }

  switchStage(stage) {
    this.activeStage = stage;
    this.render();
  }

  getRegisteredTeams() {
    let teams = [];
    try {
      teams = JSON.parse(localStorage.getItem(SK_TEAMS_DB)) || [];
    } catch (e) { }
    const mockCodes = ['UDB-PASS-8921', 'UDB-PASS-4410', 'UDB-PASS-2027', 'UDB-PASS-5120', 'UDB-PASS-7391', 'UDB-PASS-3184', 'UDB-PASS-9042', 'UDB-PASS-6624'];
    return Array.isArray(teams) ? teams.filter(t => t && t.code && !mockCodes.includes(t.code)) : [];
  }

  getRankedTeams() {
    const teams = this.getRegisteredTeams();
    if (teams.length === 0) return [];
    let scores = {};
    try {
      scores = JSON.parse(localStorage.getItem(SK_TEAM_SCORES)) || {};
    } catch (e) { }

    return teams.map(t => {
      const s = scores[t.code] || {};
      const r1 = s.round1?.total !== undefined ? s.round1.total : 0;
      const r2 = s.round2?.total !== undefined ? s.round2.total : 0;
      const r3 = s.round3?.total !== undefined ? s.round3.total : 0;
      const grandTotal = s.grandTotal !== undefined ? s.grandTotal : (r1 + r2 + r3);
      const grandAvg = s.grandAvg !== undefined ? s.grandAvg : parseFloat(((r1 + r2 + r3) / 3).toFixed(1));

      return {
        ...t,
        ...s,
        r1, r2, r3, grandTotal, grandAvg,
        displayScore: grandTotal,
        adminApproved: s.adminApproved !== undefined ? s.adminApproved : false
      };
    }).sort((a, b) => b.displayScore - a.displayScore);
  }

  render() {
    const isRevealed = this.isThemeRevealed();
    const registeredTeams = this.getRegisteredTeams();
    const totalSquads = registeredTeams.length;

    // 1. Update HUD Metrics
    const squadsCountEl = document.getElementById('stdMetricSquadsCount');
    if (squadsCountEl) squadsCountEl.textContent = `${totalSquads} / 200`;

    const themeStateEl = document.getElementById('stdMetricThemeState');
    if (themeStateEl) {
      themeStateEl.textContent = isRevealed ? 'LIVE // UNLOCKED' : 'LOCKED // EMBARGO';
      themeStateEl.style.color = isRevealed ? 'var(--std-green)' : '#f87171';
    }

    const stateLabelEl = document.getElementById('stdThemeStateLabel');
    if (stateLabelEl) {
      stateLabelEl.textContent = isRevealed ? 'LIVE (ARENA UNLOCKED)' : 'LOCKED (THEME EMBARGO)';
      stateLabelEl.className = `std-state-badge ${isRevealed ? 'live' : 'locked'}`;
    }

    const toggleBtnEl = document.getElementById('stdToggleThemeBtn');
    if (toggleBtnEl) {
      toggleBtnEl.innerHTML = isRevealed
        ? '<span>🔒 LOCK ARENA (TEST EMBARGO)</span>'
        : '<span>⚡ UNLOCK ARENA (TEST REVEAL)</span>';
    }

    const phaseEl = document.getElementById('stdMetricActivePhase');
    if (phaseEl) {
      if (this.activeStage === 'registered') phaseEl.textContent = 'CONFIRMED DIRECTORY';
      else if (this.activeStage === 'round1') phaseEl.textContent = 'ROUND 1: IDEATION';
      else if (this.activeStage === 'round2') phaseEl.textContent = 'ROUND 2: PROTOTYPE';
      else if (this.activeStage === 'round3') phaseEl.textContent = 'ROUND 3: FINALE DEMO';
      else if (this.activeStage === 'top3') phaseEl.textContent = 'TOP 3 SCREEN DECIDE';
    }

    // 2. Update Stage Nav Buttons & Lock Statuses
    document.querySelectorAll('.std-stage-btn').forEach(btn => {
      const stage = btn.getAttribute('data-stage');
      btn.classList.toggle('active', stage === this.activeStage);
    });

    const setStageLockUI = (iconId, statusId, isLocked, unlockedLabel = 'ACTIVE') => {
      const icon = document.getElementById(iconId);
      const status = document.getElementById(statusId);
      if (icon) icon.textContent = isLocked ? '🔒' : '🔓';
      if (status) {
        status.textContent = isLocked ? 'LOCKED' : unlockedLabel;
        status.className = `std-stage-status ${isLocked ? 'locked' : 'open'}`;
      }
    };

    setStageLockUI('stdStageIconR1', 'stdStageStatusR1', !isRevealed, 'ROUND 1 ACTIVE');
    setStageLockUI('stdStageIconR2', 'stdStageStatusR2', !isRevealed, 'ROUND 2 ACTIVE');
    setStageLockUI('stdStageIconR3', 'stdStageStatusR3', !isRevealed, 'ROUND 3 ACTIVE');

    const top3Icon = document.getElementById('stdStageIconTop3');
    const top3Status = document.getElementById('stdStageStatusTop3');
    if (top3Icon) top3Icon.textContent = isRevealed ? '🏆' : '🔒';
    if (top3Status) {
      top3Status.textContent = isRevealed ? 'PODIUM LIVE' : 'LOCKED';
      top3Status.className = `std-stage-status ${isRevealed ? 'champion' : 'locked'}`;
    }

    // 3. Render Appropriate View Pane
    const viewRegistered = document.getElementById('stdViewRegistered');
    const viewLocked = document.getElementById('stdViewLocked');
    const viewRound = document.getElementById('stdViewRoundLeaderboard');
    const viewTop3 = document.getElementById('stdViewTop3Podium');

    // Hide all first
    if (viewRegistered) viewRegistered.style.display = 'none';
    if (viewLocked) viewLocked.style.display = 'none';
    if (viewRound) viewRound.style.display = 'none';
    if (viewTop3) viewTop3.style.display = 'none';

    if (this.activeStage === 'registered') {
      if (viewRegistered) viewRegistered.style.display = 'block';
      this.renderRegisteredTable();
    } else if (!isRevealed) {
      // Locked Screen with Funky Counter
      if (viewLocked) {
        viewLocked.style.display = 'block';
        this.renderLockedCard();
      }
    } else {
      // Theme is revealed: show live stages!
      if (this.activeStage === 'top3') {
        if (viewTop3) viewTop3.style.display = 'block';
        this.renderTop3Podium();
      } else {
        if (viewRound) viewRound.style.display = 'block';
        this.renderRoundTable();
      }
    }
  }

  renderLockedCard() {
    const roundTag = document.getElementById('stdLockedRoundTag');
    const title = document.getElementById('stdLockedTitle');
    const desc = document.getElementById('stdLockedDesc');

    const stageMap = {
      round1: {
        tag: "ROUND 1: IDEATION LOCKED",
        title: "ROUND 1 EMBARGO // AWAITING THEME REVEAL",
        desc: "Round 1 (Ideation & Feasibility • 100 PTS) scoring protocol and problem statement allocations unlock immediately once the 10 Official Tracks are unveiled."
      },
      round2: {
        tag: "ROUND 2: PROTOTYPE LOCKED",
        title: "ROUND 2 EMBARGO // SPRINT GATE LOCKED",
        desc: "Round 2 (Architecture & Prototype · 100 PTS) technical audits and code repository evaluations unlock following the live theme sprint announcement."
      },
      round3: {
        tag: "ROUND 3: FINALE DEMO LOCKED",
        title: "ROUND 3 EMBARGO // FINALE ARENA LOCKED",
        desc: "Round 3 (Finale Production & Pitch · 100 PTS) stage demonstrations and grand jury scoring unlock once all prototype audits conclude."
      },
      top3: {
        tag: "TOP 3 SCREEN DECIDE // SEALED",
        title: "THE DECIDING PODIUM IS SEALED",
        desc: "The ₹1,00,000 Championship Podium remains encrypted under Directorate embargo. Scores and finalists will be revealed live as the hackathon unfolds."
      }
    };

    const info = stageMap[this.activeStage] || stageMap.round1;
    if (roundTag) roundTag.textContent = info.tag;
    if (title) title.textContent = info.title;
    if (desc) desc.textContent = info.desc;
  }

  renderRegisteredTable() {
    const tbody = document.getElementById('stdRegisteredTableBody');
    if (!tbody) return;

    const search = (document.getElementById('stdRegSearchInput')?.value || '').toLowerCase().trim();
    const trackFilter = document.getElementById('stdRegTrackFilter')?.value || 'all';

    let teams = this.getRegisteredTeams();

    // Roster count badge
    const badge = document.getElementById('stdRosterCounterBadge');
    if (badge) badge.textContent = `${teams.length} SQUADS`;

    const filtered = teams.filter(t => {
      const matchSearch = !search ||
        (t.teamName && t.teamName.toLowerCase().includes(search)) ||
        (t.code && t.code.toLowerCase().includes(search)) ||
        (t.leaderName && t.leaderName.toLowerCase().includes(search)) ||
        (t.college && t.college.toLowerCase().includes(search));
      const teamTrack = t.track || t.domain || 'Open Innovation';
      const matchTrack = trackFilter === 'all' || teamTrack.toLowerCase().includes(trackFilter.toLowerCase());
      return matchSearch && matchTrack;
    });

    if (teams.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align:center;padding:75px 24px;">
            <div style="display:inline-flex;align-items:center;justify-content:center;width:68px;height:68px;border-radius:18px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);margin-bottom:18px;font-size:2rem;box-shadow:inset 0 2px 10px rgba(0,0,0,0.5);">
              📋
            </div>
            <div style="font-family:var(--std-font-head);font-size:1.3rem;font-weight:900;color:#fff;letter-spacing:1px;text-transform:uppercase;">
              NO SQUADS REGISTERED YET
            </div>
            <div style="font-size:0.9rem;color:var(--std-text-muted);max-width:460px;margin:10px auto 22px;line-height:1.6;">
              Official registrations are live. As squads register through the portal, confirmed teams will appear here in real time.
            </div>
            <a href="#ticket" class="std-btn-action" style="display:inline-flex;align-items:center;gap:8px;padding:12px 26px;border-radius:10px;background:linear-gradient(135deg,var(--std-orange),#d93800);color:#fff;text-decoration:none;font-weight:800;font-size:0.88rem;letter-spacing:0.5px;box-shadow:0 8px 25px rgba(255,77,0,0.38);transition:all 0.2s;">
              <span>⚡ REGISTER YOUR SQUAD NOW</span>
              <span>&rarr;</span>
            </a>
          </td>
        </tr>
      `;
      return;
    }

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:48px 20px;color:var(--std-text-muted);">No registered squads match your search filter.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map((t, idx) => {
      const isNew = this.latestRegisteredTeam && (this.latestRegisteredTeam.code === t.code || this.latestRegisteredTeam.teamName === t.teamName);
      const trackName = t.track || t.domain || 'Open Innovation';
      const memberList = Array.isArray(t.members) && t.members.length > 0
        ? t.members.join(', ')
        : `${t.leaderName || 'Lead'} + ${t.m2Name || 'Member 2'}${t.m3Name ? ', ' + t.m3Name : ''}${t.m4Name ? ', ' + t.m4Name : ''}`;

      const dateStr = t.registeredAt ? new Date(t.registeredAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : 'Verified Entry';

      return `
        <tr class="${isNew ? 'highlight-new' : ''}">
          <td>
            <span class="std-rank-num" style="font-size:0.95rem;color:var(--std-text-muted);">#${String(idx + 1).padStart(2, '0')}</span>
          </td>
          <td>
            <div style="font-weight:800;color:#fff;font-size:1.02rem;display:flex;align-items:center;gap:8px;">
              <span>${this.escapeHtml(t.teamName)}</span>
              ${isNew ? '<span style="background:#10b981;color:#07090e;font-size:0.62rem;font-weight:900;padding:2px 6px;border-radius:4px;font-family:var(--std-font-mono);">NEW</span>' : ''}
            </div>
            <div style="font-family:var(--std-font-mono);font-size:0.75rem;color:var(--std-orange);margin-top:2px;">
              ${t.code || 'UDB-2027'}
            </div>
          </td>
          <td>
            <div style="font-size:0.9rem;color:#fff;font-weight:600;">${this.escapeHtml(t.leaderName || 'Squad Lead')}</div>
            <div style="font-size:0.76rem;color:var(--std-text-muted);">${this.escapeHtml(t.college || 'PIET Jaipur')}</div>
          </td>
          <td>
            <span style="background:rgba(59,130,246,0.14);color:#60a5fa;border:1px solid rgba(59,130,246,0.3);padding:3px 9px;border-radius:6px;font-family:var(--std-font-mono);font-size:0.72rem;font-weight:700;">
              ${this.escapeHtml(trackName)}
            </span>
          </td>
          <td>
            <div style="font-size:0.78rem;color:var(--std-text-sub);max-width:220px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${this.escapeHtml(memberList)}">
              ${this.escapeHtml(memberList)}
            </div>
          </td>
          <td>
            <span style="background:rgba(16,185,129,0.14);color:#34d399;border:1px solid rgba(16,185,129,0.35);padding:4px 10px;border-radius:9999px;font-family:var(--std-font-mono);font-size:0.72rem;font-weight:800;">
              ✓ CONFIRMED
            </span>
          </td>
          <td>
            <div style="font-family:var(--std-font-mono);font-size:0.75rem;color:var(--std-text-muted);">
              ${dateStr}
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  renderRoundTable() {
    const tbody = document.getElementById('stdRoundTableBody');
    if (!tbody) return;

    const roundStage = this.activeStage; // 'round1' | 'round2' | 'round3'
    const titleEl = document.getElementById('stdRoundLeaderboardTitle');
    const subEl = document.getElementById('stdRoundLeaderboardSub');

    const headers = {
      round1: { title: "ROUND 1: IDEATION & FEASIBILITY LEADERBOARD", sub: "Evaluation of problem clarity, novelty, and technical approach (Max 100 PTS)." },
      round2: { title: "ROUND 2: ARCHITECTURE & PROTOTYPE LEADERBOARD", sub: "Evaluation of working code, API integration, and architectural robustness (Max 100 PTS)." },
      round3: { title: "ROUND 3: FINALE DEMO & POLISH LEADERBOARD", sub: "Evaluation of live product demonstration, business viability, and pitch (Max 100 PTS)." }
    };

    const header = headers[roundStage] || headers.round1;
    if (titleEl) titleEl.textContent = header.title;
    if (subEl) subEl.textContent = header.sub;

    const search = (document.getElementById('stdRoundSearchInput')?.value || '').toLowerCase().trim();
    const trackFilter = document.getElementById('stdRoundTrackFilter')?.value || 'all';

    const ranked = this.getRankedTeams().map(t => {
      let score = 0;
      let remarks = "Under evaluation";
      let breakdown = "";
      if (roundStage === 'round1') {
        score = t.r1 || 0;
        remarks = t.round1?.remarks || "Ideation verified";
        breakdown = t.round1 ? `P1:${t.round1.param1} P2:${t.round1.param2} P3:${t.round1.param3}` : "--";
      } else if (roundStage === 'round2') {
        score = t.r2 || 0;
        remarks = t.round2?.remarks || "Prototype verified";
        breakdown = t.round2 ? `P1:${t.round2.param1} P2:${t.round2.param2} P3:${t.round2.param3}` : "--";
      } else if (roundStage === 'round3') {
        score = t.r3 || 0;
        remarks = t.round3?.remarks || "Finale audited";
        breakdown = t.round3 ? `P1:${t.round3.param1} P2:${t.round3.param2} P3:${t.round3.param3}` : "--";
      }
      return { ...t, currentRoundScore: score, currentRemarks: remarks, breakdown };
    }).sort((a, b) => b.currentRoundScore - a.currentRoundScore);

    const filtered = ranked.filter(t => {
      const matchSearch = !search ||
        (t.teamName && t.teamName.toLowerCase().includes(search)) ||
        (t.code && t.code.toLowerCase().includes(search)) ||
        (t.leaderName && t.leaderName.toLowerCase().includes(search));
      const track = t.track || t.domain || 'Open Innovation';
      const matchTrack = trackFilter === 'all' || track.toLowerCase().includes(trackFilter.toLowerCase());
      return matchSearch && matchTrack;
    });

    if (ranked.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:60px 20px;color:var(--std-text-muted);"><div style="font-size:1.5rem;margin-bottom:8px;">⏳</div><div style="font-weight:700;color:#fff;margin-bottom:4px;">Awaiting Live Squad Registrations & Scoring</div><div style="font-size:0.85rem;">Teams will be scored and ranked here once registered squads undergo mentor evaluation.</div></td></tr>`;
      return;
    }

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:48px 20px;color:var(--std-text-muted);">No teams match the filter.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map((t, idx) => {
      let rankBadge = `#${idx + 1}`;
      if (idx === 0) rankBadge = '🥇 #1';
      else if (idx === 1) rankBadge = '🥈 #2';
      else if (idx === 2) rankBadge = '🥉 #3';

      return `
        <tr>
          <td>
            <span class="std-rank-num">${rankBadge}</span>
          </td>
          <td>
            <div style="font-weight:800;color:#fff;font-size:1.02rem;">${this.escapeHtml(t.teamName)}</div>
            <div style="font-family:var(--std-font-mono);font-size:0.75rem;color:var(--std-orange);">${t.code}</div>
          </td>
          <td>
            <div style="font-size:0.9rem;color:#fff;font-weight:600;">${this.escapeHtml(t.leaderName)}</div>
            <div style="font-size:0.76rem;color:var(--std-text-muted);">${this.escapeHtml(t.college)}</div>
          </td>
          <td>
            <span style="background:rgba(59,130,246,0.14);color:#60a5fa;border:1px solid rgba(59,130,246,0.3);padding:3px 9px;border-radius:6px;font-family:var(--std-font-mono);font-size:0.72rem;font-weight:700;">
              ${this.escapeHtml(t.track || t.domain || 'Track')}
            </span>
          </td>
          <td>
            <span class="std-score-cell">${t.currentRoundScore}</span>
            <span style="font-size:0.75rem;color:var(--std-text-muted);">/ 100</span>
          </td>
          <td>
            <div style="font-size:0.78rem;color:var(--std-text-sub);">${this.escapeHtml(t.currentRemarks)}</div>
          </td>
          <td>
            <span style="background:rgba(16,185,129,0.14);color:#34d399;border:1px solid rgba(16,185,129,0.35);padding:4px 10px;border-radius:9999px;font-family:var(--std-font-mono);font-size:0.72rem;font-weight:800;">
              AUDITED
             </span>
          </td>
        </tr>
      `;
    }).join('');
  }

  renderTop3Podium() {
    const ranked = this.getRankedTeams();

    const p1 = ranked[0] || null;
    const p2 = ranked[1] || null;
    const p3 = ranked[2] || null;

    // Update 1st Place (Gold)
    const t1 = document.getElementById('podiumTeam1');
    const l1 = document.getElementById('podiumLead1');
    const c1 = document.getElementById('podiumCollege1');
    const s1 = document.getElementById('podiumScore1');
    if (t1) t1.textContent = p1 ? p1.teamName : 'Awaiting Finalist';
    if (l1) l1.textContent = p1 ? `${p1.leaderName} (${p1.track || 'Track'})` : 'Leader: ---';
    if (c1) c1.textContent = p1 ? (p1.college || 'Institution') : 'Institution: ---';
    if (s1) s1.textContent = p1 ? `${p1.grandAvg} / 100 PTS` : '-- / 100 PTS';

    // Update 2nd Place (Silver)
    const t2 = document.getElementById('podiumTeam2');
    const l2 = document.getElementById('podiumLead2');
    const c2 = document.getElementById('podiumCollege2');
    const s2 = document.getElementById('podiumScore2');
    if (t2) t2.textContent = p2 ? p2.teamName : 'Awaiting Finalist';
    if (l2) l2.textContent = p2 ? `${p2.leaderName} (${p2.track || 'Track'})` : 'Leader: ---';
    if (c2) c2.textContent = p2 ? (p2.college || 'Institution') : 'Institution: ---';
    if (s2) s2.textContent = p2 ? `${p2.grandAvg} / 100 PTS` : '-- / 100 PTS';

    // Update 3rd Place (Bronze)
    const t3 = document.getElementById('podiumTeam3');
    const l3 = document.getElementById('podiumLead3');
    const c3 = document.getElementById('podiumCollege3');
    const s3 = document.getElementById('podiumScore3');
    if (t3) t3.textContent = p3 ? p3.teamName : 'Awaiting Finalist';
    if (l3) l3.textContent = p3 ? `${p3.leaderName} (${p3.track || 'Track'})` : 'Leader: ---';
    if (c3) c3.textContent = p3 ? (p3.college || 'Institution') : 'Institution: ---';
    if (s3) s3.textContent = p3 ? `${p3.grandAvg} / 100 PTS` : '-- / 100 PTS';

    // Render Cumulative Table
    const tbody = document.getElementById('stdCumulativeTableBody');
    if (tbody) {
      if (ranked.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:50px 20px;color:var(--std-text-muted);">Grand championship scores will be tabulated live as official rounds conclude.</td></tr>`;
      } else {
        tbody.innerHTML = ranked.map((t, idx) => {
          let rankBadge = `#${idx + 1}`;
          if (idx === 0) rankBadge = '🥇 #1';
          else if (idx === 1) rankBadge = '🥈 #2';
          else if (idx === 2) rankBadge = '🥉 #3';

          return `
            <tr>
              <td>
                <span class="std-rank-num">${rankBadge}</span>
              </td>
              <td>
                <div style="font-weight:800;color:#fff;font-size:1.02rem;">${this.escapeHtml(t.teamName)}</div>
                <div style="font-family:var(--std-font-mono);font-size:0.75rem;color:var(--std-orange);">${t.code}</div>
              </td>
              <td>
                <div style="font-size:0.9rem;color:#fff;font-weight:600;">${this.escapeHtml(t.leaderName)}</div>
                <div style="font-size:0.76rem;color:var(--std-text-muted);">${this.escapeHtml(t.college)}</div>
              </td>
              <td>
                <span style="background:rgba(59,130,246,0.14);color:#60a5fa;border:1px solid rgba(59,130,246,0.3);padding:3px 9px;border-radius:6px;font-family:var(--std-font-mono);font-size:0.72rem;font-weight:700;">
                  ${this.escapeHtml(t.track || t.domain || 'Track')}
                </span>
              </td>
              <td>
                <div style="font-family:var(--std-font-mono);font-size:0.75rem;display:flex;gap:6px;flex-wrap:wrap;">
                  <span style="background:rgba(16,185,129,0.12);color:#10b981;border:1px solid rgba(16,185,129,0.3);padding:2px 7px;border-radius:4px;">R1: ${t.r1}</span>
                  <span style="background:rgba(56,189,248,0.12);color:#38bdf8;border:1px solid rgba(56,189,248,0.3);padding:2px 7px;border-radius:4px;">R2: ${t.r2}</span>
                  <span style="background:rgba(167,139,250,0.12);color:#a78bfa;border:1px solid rgba(167,139,250,0.3);padding:2px 7px;border-radius:4px;">R3: ${t.r3}</span>
                </div>
              </td>
              <td>
                <span class="std-score-cell">${t.grandTotal}</span>
                <span style="font-size:0.75rem;color:var(--std-text-muted);">/ 300 (${t.grandAvg} AVG)</span>
              </td>
              <td>
                ${idx < 3 ? '<span style="background:rgba(255,215,0,0.18);color:#ffd700;border:1px solid #ffd700;padding:4px 10px;border-radius:9999px;font-family:var(--std-font-mono);font-size:0.72rem;font-weight:800;">PODIUM WINNER</span>' : '<span style="color:var(--std-text-muted);font-family:var(--std-font-mono);font-size:0.72rem;">FINALIST</span>'}
              </td>
            </tr>
          `;
        }).join('');
      }
    }
  }

  escapeHtml(str) {
    if (!str) return '';
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
    return String(str).replace(/[&<>"']/g, function(c) { return map[c]; });
  }
}

let standingsEngine = null;

function initStandingsExperience() {
  if (!standingsEngine) {
    standingsEngine = new StandingsEngine();
    window.standingsEngine = standingsEngine;
  } else {
    standingsEngine.render();
  }
}

window.initStandingsExperience = initStandingsExperience;

document.addEventListener('DOMContentLoaded', () => {
  initStandingsExperience();
});
