import { useCallback, useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, Trophy, Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../utils/sound';

type GameState = 'IDLE' | 'PLAYING' | 'GAME_OVER';
type PulseKind = 'orb' | 'block' | 'overdrive';

interface FallingPulse {
  x: number;
  y: number;
  vy: number;
  size: number;
  kind: PulseKind;
  rotation: number;
  rotSpeed: number;
  color: string;
  trail: Array<{ x: number; y: number }>;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
  color: string;
}

interface ShockRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number;
  maxLife: number;
  color: string;
}

interface FloatingLabel {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

const BEST_SCORE_KEY = 'tadeolescano_pulse_best_score';
const MAX_LIVES = 3;

function readBestScore(): number {
  try {
    const raw = window.localStorage.getItem(BEST_SCORE_KEY);
    const parsed = raw ? parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function saveBestScore(score: number) {
  try {
    window.localStorage.setItem(BEST_SCORE_KEY, String(score));
  } catch {
    // Ignore storage errors in private contexts
  }
}

export function PulseCatchGame() {
  const cardRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [gameState, setGameState] = useState<GameState>('IDLE');
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState<number>(() => readBestScore());
  const [lives, setLives] = useState(MAX_LIVES);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [muted, setMuted] = useState(false);

  // Mutable simulation state inside ref for 60fps loop without React re-render overhead
  const simRef = useRef({
    state: 'IDLE' as GameState,
    width: 600,
    height: 340,
    paddleX: 300,
    targetPaddleX: 300,
    paddleWidth: 104,
    paddleHeight: 11,
    paddleGlow: 0,
    score: 0,
    bestScore: readBestScore(),
    lives: MAX_LIVES,
    combo: 0,
    maxCombo: 0,
    elapsed: 0,
    spawnTimer: 0.4,
    missFlash: 0,
    scorePop: 0,
    keys: { left: false, right: false },
    pointerActive: false,
    pulses: [] as FallingPulse[],
    particles: [] as BurstParticle[],
    rings: [] as ShockRing[],
    labels: [] as FloatingLabel[],
  });

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next);
  };

  const startGame = useCallback(() => {
    const sim = simRef.current;
    sim.state = 'PLAYING';
    sim.score = 0;
    sim.lives = MAX_LIVES;
    sim.combo = 0;
    sim.maxCombo = 0;
    sim.elapsed = 0;
    sim.spawnTimer = 0.25;
    sim.missFlash = 0;
    sim.scorePop = 0;
    sim.paddleGlow = 0.4;
    sim.pulses = [];
    sim.particles = [];
    sim.rings = [];
    sim.labels = [];
    sim.paddleX = sim.width / 2;
    sim.targetPaddleX = sim.width / 2;

    setScore(0);
    setLives(MAX_LIVES);
    setCombo(0);
    setMaxCombo(0);
    setIsNewRecord(false);
    setGameState('PLAYING');
    soundEngine.playStart();
  }, []);

  // Keyboard controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const sim = simRef.current;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        sim.keys.left = true;
        sim.pointerActive = false;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        sim.keys.right = true;
        sim.pointerActive = false;
      } else if ((e.key === ' ' || e.key === 'Enter') && sim.state !== 'PLAYING') {
        // Avoid triggering when user has focus on an external link or button
        const activeTag = document.activeElement?.tagName.toLowerCase();
        if (activeTag !== 'a' && activeTag !== 'button') {
          e.preventDefault();
          startGame();
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      const sim = simRef.current;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        sim.keys.left = false;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        sim.keys.right = false;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [startGame]);

  // Canvas resize & 60fps requestAnimationFrame loop
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(280, Math.floor(rect.width));
      const height = Math.max(260, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const sim = simRef.current;
      const ratio = sim.width > 0 ? sim.paddleX / sim.width : 0.5;
      sim.width = width;
      sim.height = height;
      sim.paddleWidth = width < 420 ? 84 : 108;
      sim.paddleX = Math.max(
        sim.paddleWidth / 2,
        Math.min(width - sim.paddleWidth / 2, ratio * width)
      );
      sim.targetPaddleX = sim.paddleX;
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(container);

    const spawnPulse = () => {
      const sim = simRef.current;
      const margin = 28;
      const x = margin + Math.random() * Math.max(20, sim.width - margin * 2);

      // Progressive speed scaling
      const speedFactor = 1 + Math.min(sim.score * 0.016 + sim.elapsed * 0.012, 1.9);
      const roll = Math.random();

      let kind: PulseKind = 'orb';
      let size = 11;
      let color = '#38BDF8';
      let baseSpeed = 165;

      if (roll > 0.91 && sim.score >= 5) {
        kind = 'overdrive';
        size = 10;
        color = '#F8FAFC';
        baseSpeed = 235;
      } else if (roll > 0.62) {
        kind = 'block';
        size = 12;
        color = '#818CF8';
        baseSpeed = 192;
      }

      sim.pulses.push({
        x,
        y: -20,
        vy: (baseSpeed + Math.random() * 42) * speedFactor,
        size,
        kind,
        rotation: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 3.4,
        color,
        trail: [],
      });
    };

    const emitExplosion = (x: number, y: number, color: string, count: number) => {
      const sim = simRef.current;
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI * Math.random() - (Math.random() - 0.5) * 0.5;
        const speed = 75 + Math.random() * 210;
        sim.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 25,
          radius: 1.4 + Math.random() * 2.6,
          life: 0,
          maxLife: 0.38 + Math.random() * 0.34,
          color,
        });
      }

      sim.rings.push({
        x,
        y,
        radius: 6,
        maxRadius: 46,
        life: 0,
        maxLife: 0.36,
        color,
      });
    };

    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const sim = simRef.current;
      const { width, height } = sim;
      const paddleY = height - 26;

      // Update paddle position
      if (sim.state === 'PLAYING') {
        sim.elapsed += dt;

        const keySpeed = Math.max(460, width * 0.92);
        if (sim.keys.left) {
          sim.targetPaddleX -= keySpeed * dt;
        }
        if (sim.keys.right) {
          sim.targetPaddleX += keySpeed * dt;
        }

        const halfW = sim.paddleWidth / 2 + 8;
        sim.targetPaddleX = Math.max(halfW, Math.min(width - halfW, sim.targetPaddleX));

        const followSpeed = sim.pointerActive ? 0.36 : 0.28;
        sim.paddleX += (sim.targetPaddleX - sim.paddleX) * Math.min(1, followSpeed * (dt * 60));

        // Spawn falling pulses progressively faster
        sim.spawnTimer -= dt;
        if (sim.spawnTimer <= 0) {
          spawnPulse();
          const minInterval = 0.32;
          const baseInterval = Math.max(minInterval, 0.96 - sim.score * 0.011 - sim.elapsed * 0.005);
          sim.spawnTimer = baseInterval * (0.78 + Math.random() * 0.44);
        }
      } else {
        // Gentle idle oscillation for visual polish
        sim.paddleX = width / 2 + Math.sin(now * 0.0014) * Math.min(60, width * 0.12);
      }

      // Decay flashes
      sim.paddleGlow = Math.max(0, sim.paddleGlow - dt * 2.8);
      sim.missFlash = Math.max(0, sim.missFlash - dt * 2.4);
      sim.scorePop = Math.max(0, sim.scorePop - dt * 3.2);

      // Update falling pulses
      if (sim.state === 'PLAYING') {
        for (let i = sim.pulses.length - 1; i >= 0; i--) {
          const p = sim.pulses[i];
          p.trail.push({ x: p.x, y: p.y });
          if (p.trail.length > 7) p.trail.shift();

          p.y += p.vy * dt;
          p.rotation += p.rotSpeed * dt;

          // Paddle collision window
          const halfPaddle = sim.paddleWidth / 2 + p.size * 0.65;
          const hitY = p.y + p.size >= paddleY - sim.paddleHeight / 2 && p.y - p.size <= paddleY + sim.paddleHeight;
          const hitX = Math.abs(p.x - sim.paddleX) <= halfPaddle;

          if (hitY && hitX) {
            sim.pulses.splice(i, 1);
            sim.combo += 1;
            if (sim.combo > sim.maxCombo) {
              sim.maxCombo = sim.combo;
              setMaxCombo(sim.maxCombo);
            }

            const multiplier = sim.combo >= 12 ? 4 : sim.combo >= 7 ? 3 : sim.combo >= 3 ? 2 : 1;
            const basePoints = p.kind === 'overdrive' ? 5 : p.kind === 'block' ? 2 : 1;
            const gained = basePoints * multiplier;
            sim.score += gained;
            sim.paddleGlow = 1;
            sim.scorePop = 1;

            // Restore 1 life on overdrive catch if damaged
            if (p.kind === 'overdrive' && sim.lives < MAX_LIVES) {
              sim.lives += 1;
              setLives(sim.lives);
            }

            if (sim.score > sim.bestScore) {
              sim.bestScore = sim.score;
              saveBestScore(sim.bestScore);
              setBestScore(sim.bestScore);
              setIsNewRecord(true);
            }

            setScore(sim.score);
            setCombo(sim.combo);

            emitExplosion(
              p.x,
              paddleY - 4,
              p.kind === 'overdrive' ? '#38BDF8' : p.color,
              p.kind === 'overdrive' ? 24 : 16
            );

            sim.labels.push({
              x: p.x,
              y: paddleY - 18,
              text: multiplier > 1 ? `+${gained} · x${multiplier}` : `+${gained}`,
              color: p.kind === 'overdrive' ? '#F8FAFC' : p.color,
              life: 0,
              maxLife: 0.72,
            });

            soundEngine.playCatch(sim.combo, p.kind === 'overdrive');
            continue;
          }

          // Missed pulse
          if (p.y - p.size > height + 10) {
            sim.pulses.splice(i, 1);
            sim.combo = 0;
            sim.lives -= 1;
            sim.missFlash = 1;
            setCombo(0);
            setLives(Math.max(0, sim.lives));

            if (sim.lives <= 0) {
              sim.state = 'GAME_OVER';
              setGameState('GAME_OVER');
              soundEngine.playGameOver();
            } else {
              soundEngine.playMiss();
            }
          }
        }
      }

      // Update burst particles
      for (let i = sim.particles.length - 1; i >= 0; i--) {
        const pt = sim.particles[i];
        pt.life += dt;
        if (pt.life >= pt.maxLife) {
          sim.particles.splice(i, 1);
          continue;
        }
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vy += 320 * dt; // subtle gravity
        pt.vx *= 0.98;
      }

      // Update shockwave rings
      for (let i = sim.rings.length - 1; i >= 0; i--) {
        const r = sim.rings[i];
        r.life += dt;
        if (r.life >= r.maxLife) {
          sim.rings.splice(i, 1);
          continue;
        }
        const t = r.life / r.maxLife;
        r.radius = 6 + (r.maxRadius - 6) * (1 - Math.pow(1 - t, 3));
      }

      // Update floating score labels
      for (let i = sim.labels.length - 1; i >= 0; i--) {
        const lb = sim.labels[i];
        lb.life += dt;
        if (lb.life >= lb.maxLife) {
          sim.labels.splice(i, 1);
          continue;
        }
        lb.y -= 36 * dt;
      }

      // ---------------- RENDER CANVAS ----------------
      ctx.clearRect(0, 0, width, height);

      // Subtle internal arena grid lines
      ctx.save();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.045)';
      ctx.lineWidth = 1;
      const step = 40;
      for (let gx = step; gx < width; gx += step) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = step; gy < height; gy += step) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }
      ctx.restore();

      // Miss feedback bottom vignette
      if (sim.missFlash > 0) {
        const grad = ctx.createLinearGradient(0, height - 90, 0, height);
        grad.addColorStop(0, 'rgba(244, 63, 94, 0)');
        grad.addColorStop(1, `rgba(244, 63, 94, ${(sim.missFlash * 0.25).toFixed(3)})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, height - 90, width, 90);
      }

      // Minimalist integrated background score counter inside canvas
      if (sim.state === 'PLAYING') {
        ctx.save();
        const fontSize = Math.round(Math.min(width * 0.24, 112));
        const scale = 1 + sim.scorePop * 0.06;
        ctx.translate(width / 2, height * 0.47);
        ctx.scale(scale, scale);
        ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = `rgba(226, 232, 240, ${(0.055 + sim.scorePop * 0.045).toFixed(3)})`;
        ctx.fillText(String(sim.score), 0, 0);

        if (sim.combo >= 2) {
          ctx.font = '500 13px "Plus Jakarta Sans", sans-serif';
          ctx.fillStyle = sim.combo >= 7 ? 'rgba(129, 140, 248, 0.55)' : 'rgba(56, 189, 248, 0.5)';
          ctx.fillText(`Racha · ${sim.combo}`, 0, fontSize * 0.52);
        }
        ctx.restore();
      }

      // Draw shockwave rings
      for (const r of sim.rings) {
        const alpha = (1 - r.life / r.maxLife) * 0.55;
        ctx.save();
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = r.color === '#818CF8'
          ? `rgba(129, 140, 248, ${alpha.toFixed(3)})`
          : `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();
      }

      // Draw falling energy pulses
      for (const p of sim.pulses) {
        // Motion trail
        for (let t = 0; t < p.trail.length; t++) {
          const tp = p.trail[t];
          const progress = (t + 1) / p.trail.length;
          ctx.beginPath();
          ctx.arc(tp.x, tp.y, p.size * 0.45 * progress, 0, Math.PI * 2);
          ctx.fillStyle =
            p.kind === 'block'
              ? `rgba(129, 140, 248, ${(progress * 0.22).toFixed(3)})`
              : `rgba(56, 189, 248, ${(progress * 0.24).toFixed(3)})`;
          ctx.fill();
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.shadowColor = p.kind === 'block' ? '#818CF8' : '#38BDF8';
        ctx.shadowBlur = p.kind === 'overdrive' ? 20 : 14;

        if (p.kind === 'block') {
          ctx.rotate(p.rotation);
          const s = p.size * 1.48;
          const r = 4;
          ctx.beginPath();
          ctx.roundRect(-s / 2, -s / 2, s, s, r);
          ctx.fillStyle = 'rgba(129, 140, 248, 0.25)';
          ctx.fill();
          ctx.lineWidth = 1.8;
          ctx.strokeStyle = '#818CF8';
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, 0, 2.8, 0, Math.PI * 2);
          ctx.fillStyle = '#E0E7FF';
          ctx.fill();
        } else if (p.kind === 'overdrive') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = '#38BDF8';
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.48, 0, Math.PI * 2);
          ctx.fillStyle = '#F8FAFC';
          ctx.fill();
        } else {
          const orbGrad = ctx.createRadialGradient(0, 0, 1, 0, 0, p.size);
          orbGrad.addColorStop(0, '#E0F2FE');
          orbGrad.addColorStop(0.5, '#38BDF8');
          orbGrad.addColorStop(1, 'rgba(56, 189, 248, 0.15)');
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fillStyle = orbGrad;
          ctx.fill();
        }
        ctx.restore();
      }

      // Draw burst particles
      for (const pt of sim.particles) {
        const alpha = Math.max(0, 1 - pt.life / pt.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
        ctx.fillStyle = pt.color;
        ctx.fill();
        ctx.restore();
      }

      // Draw luminous horizontal paddle
      ctx.save();
      const px = sim.paddleX - sim.paddleWidth / 2;
      const py = paddleY - sim.paddleHeight / 2;

      const glowAlpha = 0.28 + sim.paddleGlow * 0.45;
      const underGlow = ctx.createRadialGradient(
        sim.paddleX,
        paddleY,
        4,
        sim.paddleX,
        paddleY,
        sim.paddleWidth * 0.7
      );
      underGlow.addColorStop(0, `rgba(56, 189, 248, ${glowAlpha.toFixed(3)})`);
      underGlow.addColorStop(0.6, `rgba(129, 140, 248, ${(glowAlpha * 0.4).toFixed(3)})`);
      underGlow.addColorStop(1, 'rgba(11, 15, 25, 0)');
      ctx.fillStyle = underGlow;
      ctx.fillRect(px - 24, py - 18, sim.paddleWidth + 48, sim.paddleHeight + 36);

      const barGrad = ctx.createLinearGradient(px, 0, px + sim.paddleWidth, 0);
      barGrad.addColorStop(0, '#38BDF8');
      barGrad.addColorStop(0.5, '#E0F2FE');
      barGrad.addColorStop(1, '#818CF8');

      ctx.shadowColor = '#38BDF8';
      ctx.shadowBlur = 14 + sim.paddleGlow * 14;
      ctx.beginPath();
      ctx.roundRect(px, py, sim.paddleWidth, sim.paddleHeight, sim.paddleHeight / 2);
      ctx.fillStyle = barGrad;
      ctx.fill();
      ctx.restore();

      // Draw floating catch score labels
      for (const lb of sim.labels) {
        const alpha = Math.max(0, 1 - lb.life / lb.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = '600 12px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = lb.color;
        ctx.fillText(lb.text, lb.x, lb.y);
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const updatePointerTarget = (clientX: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const sim = simRef.current;
    sim.pointerActive = true;
    sim.targetPaddleX = x;
  };

  return (
    <section
      aria-label="Minijuego Atrapa el pulso"
      className="animate-stagger-4 w-full max-w-[660px] mx-auto"
    >
      <div
        ref={cardRef}
        onPointerMove={handleCardPointerMove}
        className="glass-glow-card rounded-2xl p-3 sm:p-4 shadow-[0_24px_70px_-15px_rgba(2,6,23,0.85)] transition-transform duration-300"
      >
        {/* Minimalist HUD bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-1.5 pb-3">
          <div className="flex items-center gap-3 min-w-0">
            <h2 className="text-sm font-semibold tracking-tight text-slate-100 whitespace-nowrap">
              Atrapa el pulso
            </h2>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <div className="flex items-center gap-1.5 text-xs text-slate-400 tabular-nums whitespace-nowrap">
              <Trophy className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              <span>Récord: {bestScore}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* Energy shields / lives */}
            <div
              className="flex items-center gap-1.5 text-xs text-slate-400"
              aria-label={`Vidas restantes: ${lives} de ${MAX_LIVES}`}
            >
              <span className="hidden sm:inline text-slate-400 mr-0.5">Vidas</span>
              <div className="flex items-center gap-1">
                {Array.from({ length: MAX_LIVES }, (_, idx) => {
                  const active = idx < lives;
                  return (
                    <span
                      key={idx}
                      className={`h-2 w-4 rounded-full transition-all duration-200 ${
                        active
                          ? 'bg-gradient-to-r from-[#38BDF8] to-[#818CF8] shadow-[0_0_8px_rgba(56,189,248,0.55)]'
                          : 'bg-slate-700/60'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {combo >= 2 && gameState === 'PLAYING' && (
              <span className="text-xs font-mono font-medium text-[#38BDF8] tabular-nums whitespace-nowrap">
                Racha x{combo >= 12 ? 4 : combo >= 7 ? 3 : combo >= 3 ? 2 : 1}
              </span>
            )}

            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Activar sonido del juego' : 'Silenciar sonido del juego'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/60 bg-slate-900/60 text-slate-300 transition-colors hover:border-[#38BDF8]/50 hover:text-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Canvas Arena (inner radius = 16px - 12px/16px => rounded-xl) */}
        <div
          ref={containerRef}
          className="relative h-[300px] sm:h-[340px] w-full overflow-hidden rounded-xl border border-slate-800/80 bg-[#080C15]/85"
        >
          <canvas
            ref={canvasRef}
            onPointerMove={(e) => updatePointerTarget(e.clientX)}
            onPointerDown={(e) => updatePointerTarget(e.clientX)}
            onTouchStart={(e) => {
              if (e.touches[0]) updatePointerTarget(e.touches[0].clientX);
            }}
            onTouchMove={(e) => {
              if (e.touches[0]) updatePointerTarget(e.touches[0].clientX);
            }}
            className="block h-full w-full touch-none cursor-crosshair select-none"
          />

          {/* Start Overlay */}
          {gameState === 'IDLE' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0B0F19]/65 backdrop-blur-sm px-6 text-center transition-opacity duration-200">
              <div className="max-w-xs space-y-4">
                <div className="space-y-1.5">
                  <h3 className="text-lg font-semibold tracking-tight text-slate-100">
                    Atrapa el pulso
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-300/90">
                    Desliza la barra luminosa para interceptar los pulsos de energía antes de que caigan.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={startGame}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#818CF8] px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(56,189,248,0.35)] transition-all duration-200 hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19] whitespace-nowrap"
                >
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  Comenzar partida
                </button>

                <p className="text-[12px] text-slate-400">
                  Ratón, arrastre táctil o flechas ← →
                </p>
              </div>
            </div>
          )}

          {/* Game Over Overlay */}
          {gameState === 'GAME_OVER' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0B0F19]/78 backdrop-blur-md px-6 text-center transition-opacity duration-200">
              <div className="max-w-xs space-y-4">
                <div className="space-y-1">
                  {isNewRecord ? (
                    <p className="text-xs font-medium text-[#38BDF8]">
                      Nuevo récord personal
                    </p>
                  ) : (
                    <p className="text-xs font-medium text-slate-400">
                      Partida finalizada
                    </p>
                  )}
                  <div className="font-mono text-4xl font-semibold tracking-tight text-slate-50 tabular-nums">
                    {score}
                  </div>
                  <div className="flex items-center justify-center gap-2 text-xs text-slate-400 tabular-nums">
                    <span>Récord: {bestScore}</span>
                    <span aria-hidden="true">·</span>
                    <span>Mejor racha: {maxCombo}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={startGame}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#818CF8] px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(56,189,248,0.35)] transition-all duration-200 hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19] whitespace-nowrap"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Jugar de nuevo
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
