import { developer } from "./developer";
import { stops, type Point } from "./stops";

// The main aisle wraps around the bookcase and the two ends of the coding desk.
// Each workstation connects to one point along this path.
const aisle: Point[] = [
  [209, 516], [365, 453], [415, 482], [457, 583], [592, 666], [733, 724],
  [948, 615], [1024, 572], [1000, 522], [1115, 511], [1185, 441],
];

type Context = CanvasRenderingContext2D;

// Redraw furniture in front of seated characters for correct depth ordering.
const foreground: Record<string, Path2D> = {};
const silhouettes: Record<string, string> = {
  monitor: "M237 490L388 446L388 521L239 568Z",
  charts: "M1210 438L1343 485V551L1210 498Z",
  table: "M470 307L568 280L583 296V368H467Z",
  armchair: "M737 778L797 771L802 844H781L773 783L736 789Z M740 787L751 757L782 731L801 740L794 768Z",
  meeting: "M387 314L424 327L431 371L408 387L381 367Z M352 202L361 202L362 432L353 431Z",
  desk: "M771 564L807 575L822 532Q823 526 834 523L875 511Q886 510 882 530L875 590Q868 609 828 614L795 608L770 594Z M813 610H831V662H813Z",
  security: "M314 577L339 584L350 546L390 530Q399 530 393 553L388 595L362 611L326 603Z M344 607H357V643H344Z",
  lounge: "M458 749L484 766L476 812L451 818Z M557 788L614 749L677 784L672 830H557Z",
  lab: "M851 748L1073 660L1150 641V851H851Z M940 744L923 698L947 689L960 719L974 719L956 681L982 673L994 700L1006 696L993 665L1016 658L1030 686Z",
  release: "M995 377L1029 389L1039 417L1064 417L1064 429L1030 439L1002 427Z M1022 433H1036V468H1022Z",
  support: "M1173 526L1206 537L1227 577L1258 571L1252 595L1216 611L1181 596Z M1204 605H1219V650H1204Z",
  library: "M1408 416L1440 399L1432 446L1409 455Z",
};

function equipment(ctx: Context, time: number, task: string | undefined, elapsed: number) {
  // Independently blinking server LEDs.
  for (let i = 0; i < 24; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    ctx.fillStyle = Math.sin(i * 41 + time * 6) > .3 ? "#9fffee" : "#267df0";
    ctx.fillRect(1015 + col * 52, 188 + row * 17 + col * 16, 8, 3);
  }

  const progress = Math.min(1, elapsed / 3);
  ctx.save();
  if (task === "desk") {
    ctx.transform(1, -.191, .03, 1, 659, 438);
    ctx.fillStyle = "#112039";
    ctx.fillRect(0, 0, 92, 71);
    for (let row = 0; row < 10; row++) {
      const typed = Math.max(0, Math.min(1, elapsed * 2.6 - row));
      const offset = (row % 3) * 6;
      ctx.fillStyle = ["#ff8cea", "#63e1ff", "#e2f784"][row % 3];
      ctx.fillRect(9 + offset, 4 + row * 6, (45 + (row * 17) % 23) * typed, 3);
    }
    if (Math.sin(time * 8) > 0) ctx.fillRect(9, 64, 4, 5);
  } else if (task === "lab") {
    for (let i = 0; i < 4; i++) {
      const [x, y] = [[941, 716], [975, 700], [1011, 685], [1087, 658]][i];
      ctx.fillStyle = elapsed > i * .7 ? "#11c99b" : "#354cda";
      ctx.beginPath();
      ctx.arc(x, y, 11, 0, 2 * Math.PI);
      ctx.fill();
      if (elapsed > i * .7) {
        ctx.strokeStyle = "white";
        ctx.lineWidth = 3;
        ctx.stroke(new Path2D("M" + (x - 6) + " " + y + "l4 4 8 -10"));
      }
    }
  } else if (task === "security") {
    ctx.fillStyle = "#6affde";
    ctx.fillRect(294, 483 + Math.sin(time * 3) * 20 + 20, 43, 3);
  } else if (task === "support") {
    ctx.transform(1, .37, .02, 1, 1219, 459);
    ctx.fillStyle = "#132645";
    ctx.fillRect(0, 0, 66, 41);
    ctx.fillStyle = progress === 1 ? "#55ffd2" : "#ffb17e";
    for (let i = 0; i < 13; i++) {
      ctx.fillRect(i * 5, 40, 3, -(12 + 8 * Math.sin(4 * time + i)) * (1.8 - progress));
    }
  } else if (task === "release") {
    ctx.transform(1, .26, -.13, 1, 1028, 350);
    ctx.fillStyle = "#132645";
    ctx.fillRect(0, 0, 34, 19);
    ctx.fillStyle = "#6affde";
    ctx.fillRect(2, 8, 30 * progress, 4);
  } else if (task === "server") {
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = progress * 3 >= i + 1 ? "#48ffc2" : "#348fff";
      ctx.fillRect(1009 + i * 52, 297 + i * 16, 30, 4);
    }
  } else if (task === "meeting") {
    ctx.transform(1, -.28, 0, 1, 372, 231);
    for (let i = 0; i < Math.min(5, Math.floor(elapsed * 1.5)); i++) {
      ctx.fillStyle = ["#fac05b", "#95bdfc", "#fb949e"][i % 3];
      ctx.fillRect(i * 13, (i % 2) * 18, 11, 14);
    }
  }
  ctx.restore();
}

export function createSimulation(canvas: HTMLCanvasElement, background: HTMLImageElement) {
  const ctx = canvas.getContext("2d")!;
  let target = stops[0];
  let [x, y] = target.seat;
  let facing = target.facing;
  let node = target.aisle;
  let distance = 0;
  let clock = 0;
  let elapsed = 0;
  let arrived = true;
  let headingToSeat = false;

  function occlude(key: string) {
    if (!silhouettes[key] || !background.naturalWidth) return;
    ctx.save();
    foreground[key] ??= new Path2D(silhouettes[key]);
    ctx.clip(foreground[key]);
    ctx.drawImage(background, 0, 0);
    ctx.restore();
  }

  function coworker(left: number, top: number, size: number, talking: boolean) {
    ctx.save();
    ctx.translate(left, top);
    ctx.scale(-size, size);
    developer(ctx, 0, clock + 1.4, talking ? "lounge" : "library", true);
    ctx.restore();
  }

  function move(delta: number) {
    let remaining = delta * 340;
    while (remaining > 0 && !arrived) {
      const [tx, ty] = headingToSeat ? target.seat : aisle[node];
      const length = Math.hypot(tx - x, ty - y);
      if (tx !== x) facing = tx > x ? 1 : -1;
      distance += Math.min(length, remaining);
      if (length <= remaining) {
        x = tx;
        y = ty;
        remaining -= length;
        if (headingToSeat) arrived = true;
        else if (node === target.aisle) headingToSeat = true;
        else node += Math.sign(target.aisle - node);
      } else {
        x += (tx - x) * remaining / length;
        y += (ty - y) * remaining / length;
        break;
      }
    }
  }

  return function frame(index: number, delta: number, instant: boolean) {
    if (stops[index] !== target) {
      target = stops[index];
      headingToSeat = false;
      arrived = false;
      elapsed = 0;
    }
    if (instant) {
      [x, y] = target.seat;
      node = target.aisle;
      arrived = true;
      elapsed = 5;
    }
    clock += delta;
    move(delta);
    if (arrived) {
      facing = target.facing;
      elapsed += delta;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const task = arrived ? target.task : undefined;
    if (index >= 1 && index <= 6) {
      coworker(553, 335, .76, task === "meeting");
      occlude("table");
      coworker(741, 820, .95, task === "lounge");
      occlude("armchair");
    }
    if (task !== "lab") equipment(ctx, clock, task, elapsed);
    ctx.save();
    ctx.translate(x, y);
    const scale = .81 + (y - 340) / 1800;
    ctx.scale(scale * facing, scale);
    developer(ctx, distance / 23, clock, task);
    ctx.restore();

    if (task) occlude(task);
    else {
      // Keep the developer behind the equipment while crossing the rear aisle.
      if (x > 240 && x < 423 && y < 535) occlude("monitor");
      if (x > 920 && y > 600) occlude("lab");
      if (x > 1100 && y < 520) occlude("charts");
    }
    if (task === "lab") equipment(ctx, clock, task, elapsed);
  };
}
