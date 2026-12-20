type Context = CanvasRenderingContext2D;

function oval(ctx: Context, x: number, y: number, w: number, h: number, color: string | CanvasGradient) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
  ctx.fill();
}

function shape(ctx: Context, d: string, color: string | CanvasGradient) {
  ctx.fillStyle = color;
  ctx.fill(new Path2D(d));
}

function shade(ctx: Context, light: string, dark: string) {
  const gradient = ctx.createLinearGradient(-20, -40, 16, 0);
  gradient.addColorStop(0, light);
  gradient.addColorStop(1, dark);
  return gradient;
}

// Local origin is at the feet. The stride follows distance, not frame rate.
export function developer(ctx: Context, stride: number, time: number, task?: string, colleague = false) {
  const walking = !task;
  const seated = ["desk", "security", "lounge", "support", "release", "library"].includes(task ?? "");
  const typing = seated && task !== "library" && task !== "lounge";
  const swing = walking ? Math.sin(stride) : 0;
  const breath = Math.sin(time * 3);
  const skin = colleague ? "#dc956a" : "#f6b17d";
  const cuff = colleague ? "#49bda8" : "#637aff";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  function limb(points: number[], width: number, color: string | CanvasGradient) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(points[0], points[1]);
    for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
    ctx.stroke();
  }

  oval(ctx, 0, 0, 35, 12, "#1a0d2044");
  oval(ctx, 0, 0, 24, 7, "#1a0d2044");
  for (const side of [-1, 1]) {
    const x = side * (swing * 21 - 7) + (seated ? 34 : 0);
    const y = -9 - Math.max(0, side * swing) * 10 + side * 3;
    limb([0, -46, seated ? x : x * .55 + 4, seated ? -40 : -27, x, y], 16, side < 0 ? "#13152a" : "#282b47");
    limb([x - 4, y + 4, x + 10, y + 4], 10, "#c6cae2");
    limb([x - 4, y, x + 8, y], 11, "#f9f5eb");
  }

  ctx.translate(0, -72 - (walking ? Math.abs(Math.cos(stride)) * 5 : breath * 1.4));
  const sip = task === "coffee" ? Math.max(0, Math.sin(time * 2)) : 0;
  const talking = task === "meeting" || task === "lounge";
  const tapping = task === "lab" || task === "server";
  const reading = task === "library";
  const reach = typing ? 42 : reading || task === "coffee" ? 35 : talking || tapping ? 48 : -swing * 23;
  const lift = typing ? -12 + Math.sin(time * 16) * 3
    : talking ? -18 + Math.sin(time * 4) * 13
    : tapping ? -6 - Math.sin(time * 4) * 9
    : reading ? 0 : task === "coffee" ? -4 - sip * 21 : 23 - Math.abs(swing) * 5;

  if (typing || reading) {
    limb([8, -6, 25, 2, reach + 6, lift - 9], 15, "#293998");
    oval(ctx, reach + 9, lift - 9, 8, 7, skin);
  }
  shape(ctx, "M-24 23 Q-27 -21 -12 -27 L12 -27 Q23 -26 24 19 Q20 35 -19 30Z", colleague ? shade(ctx, "#9ff0d5", "#147871") : shade(ctx, "#95abff", "#3446c6"));
  shape(ctx, "M-24 -24 Q-13 -33 15 -25 L19 -14 Q-5 10 -26 -9Z", cuff);
  limb([-21, -17, -8, -11, 10, -21], 4, colleague ? "#99e8cb" : "#8ba3ff");

  ctx.save();
  ctx.translate(0, -47 + breath * 1.3);
  ctx.rotate(sip * -.13 + (reading || typing ? .13 : 0));
  oval(ctx, 2, 0, 32, 31, "#c87b60");
  oval(ctx, 6, -2, 30, 31, skin);
  oval(ctx, 34, 5, 5, 4, skin);
  const hair = colleague ? shade(ctx, "#753f38", "#351f2e") : shade(ctx, "#49405c", "#161426");
  if (colleague) oval(ctx, -28, -29, 18, 18, hair);
  shape(ctx, "M-31 12 Q-44 -8 -31 -25 L-37 -25 Q-26 -42 -9 -38 L-12 -44 Q-3 -41 4 -38 Q33 -40 38 -22 Q42 -10 31 -10 L24 -14 Q21 -8 10 -9 L6 9 L0 10 L-7 22 Q-22 31 -31 12", hair);
  shape(ctx, "M-29 -20 Q-21 -36 3 -32 Q-19 -27 -29 -20", "#796681");
  if (!typing) {
    oval(ctx, 0, 6, 8, 9, skin);
    if (!colleague) {
      limb([6, 0, 18, 2], 3, "#242135");
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#201e35";
      ctx.beginPath();
      ctx.roundRect(17, -4, 20, 16, 6);
      ctx.stroke();
    }
    oval(ctx, 28, 3, 2.7, time % 3.6 < .14 ? .6 : 4, "#1b1727");
    limb([24, 18, 29, 17], 2, "#9c5441");
  } else {
    oval(ctx, -4, -4, 34, 34, hair);
    oval(ctx, 24, 9, 6, 8, skin);
    limb([24, 3, 35, 1], 3, "#242135");
  }
  ctx.restore();

  if (reading) {
    ctx.save();
    ctx.translate(38, lift);
    shape(ctx, "M-15 -18 L8 -11 L26 -21 L26 7 L8 17 L-13 10Z", "#11766f");
    shape(ctx, "M-16 -18 L8 -13 L25 -22 L25 -17 L8 -9 L-16 -14Z", "#ffefc3");
    limb([8, -10, 8, 14], 2, "#7bdbbd");
    ctx.restore();
  }
  limb([-10, -4, -8 + reach * .43, 14 + lift * .32, reach - 6, lift], 18, colleague ? "#257b6d" : "#3f54cf");
  limb([-7, -7, -4 + reach * .43, 10 + lift * .32, reach - 6, lift - 2], 13, cuff);
  oval(ctx, reach, lift, 8, 8, skin);
  if (task === "coffee") {
    ctx.save();
    ctx.translate(reach + 10, lift);
    ctx.rotate(-sip * .45);
    limb([-9, -6, -18, -5, -18, 3, -9, 4], 4, "#fff6ea");
    shape(ctx, "M-12 -10 H12 L10 7 Q0 14 -10 7Z", "#fff6ea");
    oval(ctx, 0, -10, 12, 4, "#ffead2");
    oval(ctx, 0, -10, 10, 3, "#653729");
    for (let i = 0; i < 3; i++) {
      const phase = (time * .8 + i / 3) % 1;
      ctx.globalAlpha = (1 - phase) * .7;
      const x = 4 * Math.sin(phase * 9);
      const y = -16 - phase * 29;
      limb([x, y, x + 2, y - 6, x - 1, y - 11], 3, "white");
    }
    ctx.restore();
  }
}
