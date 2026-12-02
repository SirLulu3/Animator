// Pointer events for drawing mode. The overlay element is #sketch-surface.
// Coordinates are the animator's world: a 1000-wide box centred on the origin,
// y growing downward. kind is 0 on press, 1 on drag, 2 on release.

let callback = null;
let drawing = false;
let listening = false;

export function watchSketch(onEvent) {
  callback = onEvent;
  if (listening) return;
  listening = true;
  window.addEventListener("pointerdown", onDown);
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);
}

function onDown(event) {
  const el = document.getElementById("sketch-surface");
  if (!el || !insideSurface(el, event)) return;
  if (
    event.target.closest &&
    event.target.closest(".sketch-switches, .depth-control, .sketch-clear")
  ) {
    return;
  }
  event.preventDefault();
  try {
    el.setPointerCapture(event.pointerId);
  } catch {
    // The stroke still follows the pointer through the window listeners.
  }
  drawing = true;
  send(0, event);
}

function onMove(event) {
  if (!drawing) return;
  send(1, event);
}

function onUp(event) {
  if (!drawing) return;
  drawing = false;
  send(2, event);
}

function send(kind, event) {
  const point = world(event);
  if (!point || !callback) return;
  callback(kind, point[0], point[1]);
}

export function renderInk(polylines, attempt = 0) {
  const canvas = document.getElementById("sketch-ink");
  if (!canvas || canvas.clientWidth <= 0 || canvas.clientHeight <= 0) {
    if (attempt < 8) requestAnimationFrame(() => renderInk(polylines, attempt + 1));
    return;
  }
  const dpr = window.devicePixelRatio || 1;
  const w = Math.round(canvas.clientWidth * dpr);
  const h = Math.round(canvas.clientHeight * dpr);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const ctx = canvas.getContext("2d");
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "#0a0a14";
  ctx.fillRect(0, 0, w, h);
  ctx.setTransform(w / 1000, 0, 0, h / 1000, w / 2, h / 2);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#fff4a3";
  for (const line of polylines) {
    const pts = [];
    for (const point of line) pts.push(point);
    if (pts.length < 2) continue;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    if (pts.length === 2) {
      ctx.lineTo(pts[1][0], pts[1][1]);
    } else {
      for (let i = 1; i < pts.length - 1; i++) {
        const mx = (pts[i][0] + pts[i + 1][0]) / 2;
        const my = (pts[i][1] + pts[i + 1][1]) / 2;
        ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
      }
      const last = pts[pts.length - 1];
      ctx.lineTo(last[0], last[1]);
    }
    ctx.stroke();
  }
}

function world(event) {
  const el = document.getElementById("sketch-surface");
  if (!el) return null;
  const rect = el.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return null;
  return [
    ((event.clientX - rect.left) / rect.width) * 1000 - 500,
    ((event.clientY - rect.top) / rect.height) * 1000 - 500,
  ];
}

function insideSurface(el, event) {
  const rect = el.getBoundingClientRect();
  return (
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom
  );
}
