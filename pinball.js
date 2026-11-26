'use strict';

const LETTER_POOL = 'abcdefghijklmnopqrstuvwxyzæøå'.split('');
const GRAVITY = 0.22;
const MAX_SPEED = 15;

class PinballLettersGame {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.audio = document.getElementById('audioPlayer');
        this.lettersTopEl = document.getElementById('lettersTop');

        this.leftDown = false;
        this.rightDown = false;
        this.running = true;

        this.ball = { x: 0, y: 0, vx: 0, vy: 0, r: 11 };

        this.letterTargets = [];
        this.lastHitAudioAt = new Map();
        this.wallFlash = new Map();

        this.resize();
        this.setupInput();
        this.randomizeLetters();
        this.autoLaunchBall();

        window.addEventListener('resize', () => {
            this.resize();
            this.randomizeLetterPositions();
            this.resetBallPosition();
        });

        requestAnimationFrame(() => this.loop());
    }

    /* ── Table layout ── */
    resize() {
        const w = window.innerWidth;
        const h = this.canvas.getBoundingClientRect().height;
        this.canvas.width = Math.max(300, Math.floor(w));
        this.canvas.height = Math.max(340, Math.floor(h));
        this.W = this.canvas.width;
        this.H = this.canvas.height;

        const fieldLeft = 18;
        const fieldRight = this.W - 18;
        const fieldTop = 58;
        const cornerCut = Math.min(46, this.W * 0.12);
        const flipperPivotY = this.H - 56;
        const flipperLen = Math.min(95, this.W * 0.24);

        this.leftFlipper = {
            pivotX: this.W * 0.34,
            pivotY: flipperPivotY,
            length: flipperLen,
            restAngle: -0.28,
            activeAngle: -1.02,
            angle: -0.28,
        };

        this.rightFlipper = {
            pivotX: this.W * 0.66,
            pivotY: flipperPivotY,
            length: flipperLen,
            restAngle: Math.PI + 0.28,
            activeAngle: Math.PI + 1.02,
            angle: Math.PI + 0.28,
        };

        this.fieldLeft = fieldLeft;
        this.fieldRight = fieldRight;
        this.fieldTop = fieldTop;

        const outlaneTopY = flipperPivotY - 110;
        const leftOutTipX = this.leftFlipper.pivotX - 16;
        const rightOutTipX = this.rightFlipper.pivotX + 16;

        // Right-side plunger lane: ball slides up here and enters the field through a top gap
        const laneWidth = Math.min(46, this.W * 0.12);
        const laneInnerX = fieldRight - laneWidth;
        const laneTopOpenY = fieldTop + cornerCut + 26;
        this.laneInnerX = laneInnerX;
        this.laneTopOpenY = laneTopOpenY;

        // Static (non-kicking) border walls: cut corners + straight sides
        this.walls = [
            { x1: fieldLeft, y1: fieldTop + cornerCut, x2: fieldLeft, y2: outlaneTopY },
            { x1: fieldLeft, y1: fieldTop + cornerCut, x2: fieldLeft + cornerCut, y2: fieldTop },
            { x1: fieldLeft + cornerCut, y1: fieldTop, x2: fieldRight - cornerCut, y2: fieldTop },
            { x1: fieldRight - cornerCut, y1: fieldTop, x2: fieldRight, y2: fieldTop + cornerCut },
            { x1: fieldRight, y1: fieldTop + cornerCut, x2: fieldRight, y2: this.H - 6 },
            { x1: laneInnerX, y1: laneTopOpenY, x2: laneInnerX, y2: this.H - 6 },
        ];

        // Angled outlane funnels above each flipper — also act as slingshot kickers
        this.slingshots = [
            { x1: fieldLeft, y1: outlaneTopY, x2: leftOutTipX, y2: flipperPivotY - 8 },
            { x1: laneInnerX, y1: outlaneTopY, x2: rightOutTipX, y2: flipperPivotY - 8 },
        ];

        // Scattered pegs for extra unpredictable bounces
        this.pegs = [
            { x: this.W * 0.46, y: this.H * 0.58, r: 8 },
            { x: this.W * 0.26, y: this.H * 0.66, r: 7 },
            { x: this.W * 0.62, y: this.H * 0.66, r: 7 },
        ];

        this.bumpers = [
            { x: this.W * 0.20, y: this.H * 0.43, r: 23 },
            { x: this.W * 0.44, y: this.H * 0.35, r: 25 },
            { x: this.W * 0.68, y: this.H * 0.43, r: 23 },
        ];
    }

    setupInput() {
        const leftBtn = document.getElementById('btnLeft');
        const rightBtn = document.getElementById('btnRight');

        const setDown = (which, state, btn, e) => {
            if (e && e.cancelable) e.preventDefault();
            if (which === 'left') this.leftDown = state;
            if (which === 'right') this.rightDown = state;
            btn.classList.toggle('pressed', state);
        };

        const bindButton = (btn, which) => {
            btn.addEventListener('touchstart', (e) => setDown(which, true, btn, e), { passive: false });
            btn.addEventListener('touchend', (e) => setDown(which, false, btn, e), { passive: false });
            btn.addEventListener('touchcancel', (e) => setDown(which, false, btn, e), { passive: false });
            btn.addEventListener('mousedown', (e) => setDown(which, true, btn, e));
            btn.addEventListener('mouseup', (e) => setDown(which, false, btn, e));
            btn.addEventListener('mouseleave', (e) => setDown(which, false, btn, e));
        };

        bindButton(leftBtn, 'left');
        bindButton(rightBtn, 'right');

        document.addEventListener('keydown', (e) => {
            if (e.code === 'ArrowLeft' || e.code === 'ShiftLeft') {
                e.preventDefault();
                this.leftDown = true;
                leftBtn.classList.add('pressed');
            }
            if (e.code === 'ArrowRight' || e.code === 'ShiftRight') {
                e.preventDefault();
                this.rightDown = true;
                rightBtn.classList.add('pressed');
            }
        });

        document.addEventListener('keyup', (e) => {
            if (e.code === 'ArrowLeft' || e.code === 'ShiftLeft') {
                e.preventDefault();
                this.leftDown = false;
                leftBtn.classList.remove('pressed');
            }
            if (e.code === 'ArrowRight' || e.code === 'ShiftRight') {
                e.preventDefault();
                this.rightDown = false;
                rightBtn.classList.remove('pressed');
            }
        });
    }

    randomizeLetters() {
        const chars = [...LETTER_POOL].sort(() => Math.random() - 0.5).slice(0, 3);
        this.letterTargets = chars.map((char, i) => ({ char, x: 0, y: 0, r: 27, idx: i, hit: false }));
        this.randomizeLetterPositions();
        this.won = false;
        this.lettersTopEl.innerHTML = chars
            .map((c, i) => `<span class="top-letter" data-idx="${i}">${c}</span>`)
            .join(' ');
    }

    randomizeLetterPositions() {
        const centerX = (this.fieldLeft + this.laneInnerX) / 2;
        const spacing = Math.min(78, (this.laneInnerX - this.fieldLeft) / 4);
        this.letterTargets.forEach((t, i) => {
            t.x = centerX + (i - 1) * spacing + (Math.random() * 16 - 8);
            t.y = this.H * 0.5 + (Math.random() * 30 - 15);
        });
    }

    resetBallPosition() {
        this.ball.x = this.laneInnerX + (this.fieldRight - this.laneInnerX) / 2;
        this.ball.y = this.H - 40;
        this.ball.vx = 0;
        this.ball.vy = 0;
    }

    autoLaunchBall() {
        this.resetBallPosition();
        this.ball.vx = -0.4 - Math.random() * 0.4;
        this.ball.vy = -10.2 - Math.random() * 1.2;
    }

    loop() {
        this.update();
        this.draw();
        if (this.running) requestAnimationFrame(() => this.loop());
    }

    update() {
        this.updateFlippers();
        this.updateBallPhysics();
        this.hitLetters();
        this.checkWin();

        if (!this.won && this.ball.y - this.ball.r > this.H + 12) {
            this.randomizeLetters();
            this.autoLaunchBall();
        }
    }

    updateFlippers() {
        const speed = 0.28;
        const leftTarget = this.leftDown ? this.leftFlipper.activeAngle : this.leftFlipper.restAngle;
        const rightTarget = this.rightDown ? this.rightFlipper.activeAngle : this.rightFlipper.restAngle;
        this.leftFlipper.angle += (leftTarget - this.leftFlipper.angle) * speed;
        this.rightFlipper.angle += (rightTarget - this.rightFlipper.angle) * speed;
    }

    updateBallPhysics() {
        const b = this.ball;

        // Plunger lane keeps boosting the ball upward so it always clears the whole lane
        const inLane = b.x > this.laneInnerX && b.y > this.laneTopOpenY;
        b.vy += inLane ? GRAVITY - 0.85 : GRAVITY;
        b.vx = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, b.vx));
        b.vy = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, b.vy));

        b.x += b.vx;
        b.y += b.vy;

        for (const seg of this.walls) this.collideSegment(seg, { restitution: 0.9 });
        for (const seg of this.slingshots) this.collideSegment(seg, { restitution: 0.9, kick: 3.4 });

        this.collideFlipper(this.leftFlipper, this.leftDown);
        this.collideFlipper(this.rightFlipper, this.rightDown);

        for (const peg of this.pegs) this.collideCircle(peg, 0.85);
        for (const bump of this.bumpers) this.collideCircle(bump, 1.35, true);
    }

    /* ── Generic collisions ── */
    collideSegment(seg, opts) {
        const cp = this.closestPointOnSegment(this.ball.x, this.ball.y, seg.x1, seg.y1, seg.x2, seg.y2);
        const dx = this.ball.x - cp.x;
        const dy = this.ball.y - cp.y;
        const dist = Math.hypot(dx, dy);
        if (dist >= this.ball.r + 4 || dist < 0.0001) return;

        const nx = dx / dist;
        const ny = dy / dist;
        const overlap = this.ball.r + 4 - dist;
        this.ball.x += nx * overlap;
        this.ball.y += ny * overlap;

        const dot = this.ball.vx * nx + this.ball.vy * ny;
        if (dot < 0) {
            this.ball.vx -= (1 + (opts.restitution || 1)) * dot * nx;
            this.ball.vy -= (1 + (opts.restitution || 1)) * dot * ny;
        }

        if (opts.kick) {
            this.ball.vx += nx * opts.kick;
            this.ball.vy += ny * opts.kick;
            this.flashWall(seg);
        }
    }

    collideCircle(obj, restitution, isBumper) {
        const dx = this.ball.x - obj.x;
        const dy = this.ball.y - obj.y;
        const dist = Math.hypot(dx, dy);
        const minDist = this.ball.r + obj.r;
        if (dist >= minDist || dist < 0.0001) return;

        const nx = dx / dist;
        const ny = dy / dist;
        const overlap = minDist - dist;
        this.ball.x += nx * overlap;
        this.ball.y += ny * overlap;

        const dot = this.ball.vx * nx + this.ball.vy * ny;
        if (dot < 0) {
            this.ball.vx -= (1 + restitution) * dot * nx;
            this.ball.vy -= (1 + restitution) * dot * ny;
        }
        this.ball.vx += nx * 0.6;
        this.ball.vy += ny * 0.6;

        if (isBumper) this.flashWall(obj);
    }

    collideFlipper(flipper, pressed) {
        const p1 = { x: flipper.pivotX, y: flipper.pivotY };
        const p2 = {
            x: flipper.pivotX + Math.cos(flipper.angle) * flipper.length,
            y: flipper.pivotY + Math.sin(flipper.angle) * flipper.length,
        };

        const cp = this.closestPointOnSegment(this.ball.x, this.ball.y, p1.x, p1.y, p2.x, p2.y);
        const dx = this.ball.x - cp.x;
        const dy = this.ball.y - cp.y;
        const dist = Math.hypot(dx, dy);
        if (dist >= this.ball.r + 6 || dist < 0.0001) return;

        const nx = dx / dist;
        const ny = dy / dist;
        const overlap = this.ball.r + 6 - dist;
        this.ball.x += nx * overlap;
        this.ball.y += ny * overlap;

        const dot = this.ball.vx * nx + this.ball.vy * ny;
        if (dot < 0) {
            this.ball.vx -= 2 * dot * nx;
            this.ball.vy -= 2 * dot * ny;
        }

        this.ball.vx *= 0.96;
        this.ball.vy *= 0.96;

        if (pressed) {
            this.ball.vx += nx * 2.2;
            this.ball.vy += ny * 2.8;
            this.ball.vy -= 0.9;
        }
    }

    flashWall(obj) {
        this.wallFlash.set(obj, performance.now());
    }

    hitLetters() {
        const now = performance.now();
        for (const t of this.letterTargets) {
            const dx = this.ball.x - t.x;
            const dy = this.ball.y - t.y;
            const dist = Math.hypot(dx, dy);
            const minDist = this.ball.r + t.r;

            if (dist >= minDist || dist < 0.0001) continue;

            const nx = dx / dist;
            const ny = dy / dist;
            const overlap = minDist - dist;
            this.ball.x += nx * overlap;
            this.ball.y += ny * overlap;

            const dot = this.ball.vx * nx + this.ball.vy * ny;
            if (dot < 0) {
                this.ball.vx -= 2 * dot * nx;
                this.ball.vy -= 2 * dot * ny;
            }
            this.ball.vx += nx * 0.6;
            this.ball.vy += ny * 0.6;

            if (!t.hit) {
                t.hit = true;
                const span = this.lettersTopEl.querySelector(`[data-idx="${t.idx}"]`);
                if (span) span.classList.add('hit');
            }

            const lastAt = this.lastHitAudioAt.get(t.idx) || 0;
            if (now - lastAt > 260) {
                this.lastHitAudioAt.set(t.idx, now);
                this.playAudio(t.char);
            }
        }
    }

    checkWin() {
        if (this.won) {
            if (performance.now() - this.wonAt > 1800) {
                this.randomizeLetters();
                this.autoLaunchBall();
            }
            return;
        }
        if (this.letterTargets.length && this.letterTargets.every(t => t.hit)) {
            this.won = true;
            this.wonAt = performance.now();
        }
    }

    draw() {
        const ctx = this.ctx;
        ctx.clearRect(0, 0, this.W, this.H);

        this.drawBackground();
        this.drawWalls();
        this.drawLetterTargets();
        this.drawPegs();
        this.drawBumpers();
        this.drawFlipper(this.leftFlipper, true);
        this.drawFlipper(this.rightFlipper, false);
        this.drawDrainGap();
        this.drawBall();
        if (this.won) this.drawWin();
    }

    drawBackground() {
        const g = this.ctx.createLinearGradient(0, 0, 0, this.H);
        g.addColorStop(0, '#103a66');
        g.addColorStop(0.6, '#1c5b93');
        g.addColorStop(1, '#0f2c4b');
        this.ctx.fillStyle = g;
        this.ctx.fillRect(0, 0, this.W, this.H);
    }

    drawWalls() {
        const ctx = this.ctx;
        ctx.strokeStyle = '#89d0ff';
        ctx.lineWidth = 8;
        ctx.lineCap = 'round';
        for (const seg of this.walls) {
            ctx.beginPath();
            ctx.moveTo(seg.x1, seg.y1);
            ctx.lineTo(seg.x2, seg.y2);
            ctx.stroke();
        }

        const now = performance.now();
        for (const seg of this.slingshots) {
            const flashAt = this.wallFlash.get(seg) || 0;
            const lit = now - flashAt < 140;
            ctx.strokeStyle = lit ? '#fff2a0' : '#ffb84d';
            ctx.lineWidth = lit ? 10 : 8;
            ctx.beginPath();
            ctx.moveTo(seg.x1, seg.y1);
            ctx.lineTo(seg.x2, seg.y2);
            ctx.stroke();
        }
    }

    drawPegs() {
        const ctx = this.ctx;
        for (const peg of this.pegs) {
            ctx.beginPath();
            ctx.arc(peg.x, peg.y, peg.r, 0, Math.PI * 2);
            ctx.fillStyle = '#d9e8ff';
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#7bb6ff';
            ctx.stroke();
        }
    }

    drawLetterTargets() {
        const ctx = this.ctx;
        for (const t of this.letterTargets) {
            ctx.beginPath();
            ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
            ctx.fillStyle = t.hit ? '#4cff72' : '#ffffff';
            ctx.fill();
            ctx.lineWidth = 3;
            ctx.strokeStyle = t.hit ? '#1a9e42' : '#7bc7ff';
            ctx.stroke();

            ctx.fillStyle = t.hit ? '#0d3d1c' : '#18365f';
            ctx.font = 'bold 30px "Arial Rounded MT Bold", Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(t.char, t.x, t.y + 1);
        }
    }

    drawWin() {
        const ctx = this.ctx;
        ctx.fillStyle = 'rgba(0,0,0,0.5)';
        ctx.fillRect(0, 0, this.W, this.H);

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 40px Arial';
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 5;
        ctx.strokeText('🎉 Tillykke! 🎉', this.W / 2, this.H / 2 - 20);
        ctx.fillStyle = '#ffe15c';
        ctx.fillText('🎉 Tillykke! 🎉', this.W / 2, this.H / 2 - 20);

        ctx.font = 'bold 20px Arial';
        ctx.fillStyle = '#fff';
        ctx.fillText('Alle 3 bogstaver ramt!', this.W / 2, this.H / 2 + 20);
    }

    drawBumpers() {
        const ctx = this.ctx;
        const now = performance.now();
        for (const b of this.bumpers) {
            const flashAt = this.wallFlash.get(b) || 0;
            const lit = now - flashAt < 140;
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
            ctx.fillStyle = lit ? '#ffb0b0' : '#ff6767';
            ctx.fill();
            ctx.lineWidth = 4;
            ctx.strokeStyle = '#ffd7d7';
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(b.x, b.y, b.r * 0.4, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.fill();
        }
    }

    drawFlipper(flipper, isLeft) {
        const ctx = this.ctx;
        const p1x = flipper.pivotX;
        const p1y = flipper.pivotY;
        const p2x = p1x + Math.cos(flipper.angle) * flipper.length;
        const p2y = p1y + Math.sin(flipper.angle) * flipper.length;

        ctx.lineCap = 'round';
        ctx.strokeStyle = '#ffe15c';
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.moveTo(p1x, p1y);
        ctx.lineTo(p2x, p2y);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(p1x, p1y, 11, 0, Math.PI * 2);
        ctx.fillStyle = isLeft ? '#66d4ff' : '#9eff8f';
        ctx.fill();
    }

    drawDrainGap() {
        const ctx = this.ctx;
        const gapW = this.W * 0.2;
        const gapX = (this.W - gapW) / 2;
        const y = this.H - 6;

        ctx.fillStyle = '#021727';
        ctx.fillRect(gapX, y - 8, gapW, 14);
    }

    drawBall() {
        const ctx = this.ctx;
        const b = this.ball;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#99ddff';
        ctx.stroke();
    }

    closestPointOnSegment(px, py, x1, y1, x2, y2) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        const lenSq = dx * dx + dy * dy;
        if (lenSq === 0) return { x: x1, y: y1 };
        const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
        return { x: x1 + t * dx, y: y1 + t * dy };
    }

    playAudio(char) {
        this.audio.src = `audio-alphabet/${char}.ogg`;
        this.audio.play().catch(() => {});
    }
}

window.addEventListener('load', () => new PinballLettersGame());
