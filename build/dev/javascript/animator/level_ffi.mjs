// Physics and drawing for levels mode. The canvas frame loop calls tick and
// draw; Gleam calls configureLevel / hideLevel when the level, code, or
// playback changes. Lines the user drew are solid. The arena floor and walls
// are always solid, so the ball stays on screen.

const GRAVITY = 1700;
const BALL_DRAW_R = 18;
const STAR_R = 16;
const COLLECT_R = 36;
const ARENA = [
  { x1: -500, y1: 490, x2: 500, y2: 490, pad: 0 },
  { x1: -490, y1: -500, x2: -490, y2: 500, pad: 0 },
  { x1: 490, y1: -500, x2: 490, y2: 500, pad: 0 },
  { x1: -500, y1: -490, x2: 500, y2: -490, pad: 0 },
];

let state = null;

export function hideLevel() {
  if (state) state.active = false;
}

export function configureLevel(
  active,
  playing,
  speed,
  run,
  ballX,
  ballY,
  ballR,
  stars,
  solids,
  onProgress,
) {
  const reset = !state || state.run !== run;
  const previous = state;
  state = {
    active,
    playing,
    speed,
    run,
    ballR,
    stars: reset ? freshStars(stars) : previous.stars,
    solids: solidsToArray(solids),
    onProgress,
    ball: reset
      ? { x: ballX, y: ballY, vx: 0, vy: 0 }
      : previous.ball,
    sentSettle: reset ? false : previous.sentSettle,
    lastGot: reset ? 0 : previous.lastGot,
    moved: reset ? false : previous.moved,
    restTime: reset ? 0 : previous.restTime,
    clearTime: reset ? 0 : previous.clearTime,
  };
}

export function tickLevel(dt) {
  if (!state || !state.active || !state.playing) return;
  const frameDt = Math.min(Math.max(dt, 0), 0.05);
  const scaled = frameDt * Math.abs(state.speed);
  if (scaled <= 0) return;
  const sub = 4;
  const stepDt = scaled / sub;
  for (let i = 0; i < sub; i++) step(state, stepDt);
  noteRest(state, scaled, frameDt);
  report(state);
}

export function drawLevel(ctx) {
  if (!state || !state.active) return;
  ctx.save();
  ctx.strokeStyle = "rgba(212, 197, 160, 0.28)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-490, 490);
  ctx.lineTo(490, 490);
  ctx.moveTo(-490, -490);
  ctx.lineTo(-490, 490);
  ctx.moveTo(490, -490);
  ctx.lineTo(490, 490);
  ctx.stroke();

  for (const star of state.stars) drawStar(ctx, star);
  drawBall(ctx, state.ball, state.ballR);
  ctx.restore();
}

function freshStars(stars) {
  const out = [];
  for (const star of stars) out.push({ x: star.x, y: star.y, got: false });
  return out;
}

function solidsToArray(solids) {
  const out = [];
  for (const solid of solids) {
    out.push({
      x1: solid.x1,
      y1: solid.y1,
      x2: solid.x2,
      y2: solid.y2,
      pad: solid.pad,
    });
  }
  return out;
}

function step(state, dt) {
  const ball = state.ball;
  ball.vy += GRAVITY * dt;
  ball.x += ball.vx * dt;
  ball.y += ball.vy * dt;
  const surfaces = ARENA.concat(state.solids);
  for (let pass = 0; pass < 3; pass++) {
    for (const surface of surfaces) collide(ball, surface, state.ballR, dt);
  }
  const speed = Math.hypot(ball.vx, ball.vy);
  if (speed > 2200) {
    ball.vx *= 2200 / speed;
    ball.vy *= 2200 / speed;
  }
  for (const star of state.stars) {
    if (star.got) continue;
    if (Math.hypot(ball.x - star.x, ball.y - star.y) <= COLLECT_R + state.ballR * 0.25) {
      star.got = true;
    }
  }
}

function collide(ball, surface, ballR, dt) {
  const radius = ballR + surface.pad;
  const dx = surface.x2 - surface.x1;
  const dy = surface.y2 - surface.y1;
  const len2 = dx * dx + dy * dy;
  let t = 0;
  if (len2 > 1e-6) {
    t = ((ball.x - surface.x1) * dx + (ball.y - surface.y1) * dy) / len2;
    if (t < 0) t = 0;
    else if (t > 1) t = 1;
  }
  const cx = surface.x1 + dx * t;
  const cy = surface.y1 + dy * t;
  let nx = ball.x - cx;
  let ny = ball.y - cy;
  let dist = Math.hypot(nx, ny);
  if (dist >= radius) return;
  if (dist < 1e-4) {
    const len = Math.hypot(dx, dy) || 1;
    nx = -dy / len;
    ny = dx / len;
    if (nx * ball.vx + ny * ball.vy > 0) {
      nx = -nx;
      ny = -ny;
    }
    dist = 0;
  } else {
    nx /= dist;
    ny /= dist;
  }
  ball.x += nx * (radius - dist);
  ball.y += ny * (radius - dist);
  const vn = ball.vx * nx + ball.vy * ny;
  if (vn >= 0) return;
  const tx = -ny;
  const ty = nx;
  const vt = ball.vx * tx + ball.vy * ty;
  const bounce = vn < -120 ? -0.42 * vn : 0;
  const rolled = vt * Math.exp(-0.55 * dt);
  ball.vx = nx * bounce + tx * rolled;
  ball.vy = ny * bounce + ty * rolled;
}

// The run ends when the ball sits still, or one second after every star is collected.
function noteRest(state, dt, frameDt) {
  let got = 0;
  for (const star of state.stars) if (star.got) got += 1;
  if (state.stars.length > 0 && got === state.stars.length) {
    state.clearTime += frameDt;
    if (state.clearTime >= 1) {
      state.ball.vx = 0;
      state.ball.vy = 0;
      state.moved = true;
      state.resting = true;
      return;
    }
  }
  const speed = Math.hypot(state.ball.vx, state.ball.vy);
  if (speed > 35) state.moved = true;
  if (state.moved && speed < 18) state.restTime += dt;
  else state.restTime = 0;
  if (state.moved && state.restTime > 0.4) {
    state.ball.vx = 0;
    state.ball.vy = 0;
    state.resting = true;
  } else {
    state.resting = false;
  }
}

function report(state) {
  let got = 0;
  for (const star of state.stars) if (star.got) got += 1;
  const justSettled = state.resting && !state.sentSettle;
  if (got === state.lastGot && !justSettled) return;
  state.lastGot = got;
  if (justSettled) state.sentSettle = true;
  if (state.onProgress) state.onProgress(got, justSettled);
}

function drawBall(ctx, ball, r) {
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, r || BALL_DRAW_R, 0, Math.PI * 2);
  ctx.fillStyle = "#f7f8ff";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#2456a8";
  ctx.stroke();
}

function drawStar(ctx, star) {
  const r = STAR_R;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const ang = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.42;
    const px = star.x + Math.cos(ang) * rad;
    const py = star.y + Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = star.got ? "rgba(180, 180, 190, 0.35)" : "#ffe56a";
  ctx.strokeStyle = star.got ? "rgba(200, 200, 210, 0.45)" : "#e0b000";
  ctx.lineWidth = 2;
  ctx.fill();
  ctx.stroke();
}
