// The three kampung scenes, drawn procedurally on canvas — no images, no
// network. Each scene is a static backdrop plus a list of differences; every
// difference knows how to draw itself in its base form and in its changed
// form, so the two panels are the same picture except for exactly the
// differences. A difference's draw must paint only inside its own circle:
// the "missing" variants paint nothing at all, and the backdrop behind them
// is already there.
//
// Coordinates are panel-local: a panel is 600x520.

import { PANEL } from './config.js';

const W = PANEL.width;
const H = PANEL.height;

// ------------------------------------------------------------ small helpers

function circle(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function poly(ctx, points) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

function rect(ctx, x, y, w, h) {
  ctx.fillRect(x, y, w, h);
}

function sky(ctx, top, mid, low, horizonY) {
  const g = ctx.createLinearGradient(0, 0, 0, horizonY);
  g.addColorStop(0, top);
  g.addColorStop(0.6, mid);
  g.addColorStop(1, low);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, horizonY);
}

function cloud(ctx, x, y, s, color) {
  ctx.fillStyle = color;
  ellipse(ctx, x, y, 46 * s, 15 * s);
  ellipse(ctx, x + 30 * s, y + 5 * s, 34 * s, 12 * s);
  ellipse(ctx, x - 32 * s, y + 6 * s, 30 * s, 11 * s);
}

function bird(ctx, x, y, s) {
  ctx.strokeStyle = '#2e2138';
  ctx.lineWidth = 2.5 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 11 * s, y);
  ctx.quadraticCurveTo(x - 4 * s, y - 8 * s, x, y);
  ctx.quadraticCurveTo(x + 4 * s, y - 8 * s, x + 11 * s, y);
  ctx.stroke();
}

function flower(ctx, x, y, petal) {
  ctx.fillStyle = petal;
  for (let i = 0; i < 5; i += 1) {
    const a = (i / 5) * Math.PI * 2;
    circle(ctx, x + Math.cos(a) * 5, y + Math.sin(a) * 5, 4.5);
  }
  ctx.fillStyle = '#ffd94d';
  circle(ctx, x, y, 3.5);
}

function grassTuft(ctx, x, y, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x - 5, y - 12);
  ctx.moveTo(x + 3, y);
  ctx.lineTo(x + 3, y - 14);
  ctx.moveTo(x + 6, y);
  ctx.lineTo(x + 11, y - 11);
  ctx.stroke();
}

// ============================================================ level 1: sawah

function sawahStatic(ctx) {
  sky(ctx, '#5b3f7e', '#c65f6e', '#f08a4b', 300);
  // Sun glow (the disc itself is a difference).
  const glow = ctx.createRadialGradient(90, 80, 6, 90, 80, 90);
  glow.addColorStop(0, 'rgba(255, 214, 130, 0.85)');
  glow.addColorStop(1, 'rgba(255, 214, 130, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 220, 190);
  cloud(ctx, 430, 55, 0.9, 'rgba(253, 246, 227, 0.75)');
  cloud(ctx, 470, 120, 0.7, 'rgba(253, 246, 227, 0.6)');
  bird(ctx, 250, 55, 1);
  bird(ctx, 360, 95, 0.8);
  // Distant hills.
  ctx.fillStyle = '#5d4a7a';
  ctx.beginPath();
  ctx.moveTo(0, 300);
  ctx.quadraticCurveTo(150, 225, 320, 292);
  ctx.quadraticCurveTo(460, 240, 600, 296);
  ctx.lineTo(600, 300);
  ctx.lineTo(0, 300);
  ctx.fill();
  // Rice terraces.
  const bands = ['#6fa05a', '#5d8f4c', '#7fae62', '#547f43'];
  for (let i = 0; i < 4; i += 1) {
    ctx.fillStyle = bands[i];
    const y = 300 + i * 55;
    ctx.fillRect(0, y, W, 55);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.fillRect(0, y, W, 3);
  }
  // Terrace water glints.
  ctx.fillStyle = 'rgba(255, 226, 160, 0.5)';
  for (const [x, y, w] of [[60, 322, 90], [300, 378, 110], [120, 432, 130], [420, 486, 90]]) {
    ctx.fillRect(x, y, w, 4);
  }
  // Path through the field.
  ctx.fillStyle = '#c9a06b';
  poly(ctx, [[270, 520], [320, 520], [300, 380], [285, 380]]);
  // Tree at the left.
  ctx.fillStyle = '#5d3d22';
  ctx.fillRect(78, 300, 16, 110);
  ctx.fillStyle = '#3f7a4a';
  circle(ctx, 86, 285, 52);
  circle(ctx, 48, 305, 36);
  circle(ctx, 124, 308, 34);
  ctx.fillStyle = '#356b40';
  circle(ctx, 100, 265, 30);
  // Joglo house, right side: walls, door, windows, steps. The roof is a
  // difference (its colour changes), so it is not drawn here.
  ctx.fillStyle = '#8a5a34';
  ctx.fillRect(392, 250, 168, 130);
  ctx.fillStyle = '#6e4525';
  ctx.fillRect(392, 250, 168, 10);
  ctx.fillStyle = '#4a2c14';
  ctx.fillRect(462, 300, 40, 80);
  ctx.fillStyle = '#e8b64a';
  ctx.fillRect(466, 306, 32, 5);
  ctx.fillStyle = '#ffd94d';
  ctx.fillRect(408, 272, 26, 30);
  ctx.fillRect(530, 272, 26, 30);
  ctx.strokeStyle = '#4a2c14';
  ctx.lineWidth = 3;
  ctx.strokeRect(408, 272, 26, 30);
  ctx.strokeRect(530, 272, 26, 30);
  ctx.fillStyle = '#9c6f42';
  ctx.fillRect(452, 380, 60, 12);
  ctx.fillRect(444, 392, 76, 12);
  // Lampion string across the top.
  ctx.strokeStyle = '#2e2138';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(40, 48);
  ctx.quadraticCurveTo(300, 78, 560, 48);
  ctx.stroke();
  ctx.strokeStyle = '#2e2138';
  ctx.beginPath();
  ctx.moveTo(250, 62);
  ctx.lineTo(250, 78);
  ctx.moveTo(330, 64);
  ctx.lineTo(330, 80);
  ctx.stroke();
  ctx.fillStyle = '#e5534b';
  ellipse(ctx, 250, 92, 12, 15);
  ellipse(ctx, 330, 94, 12, 15);
  ctx.fillStyle = '#ffd94d';
  ctx.fillRect(246, 76, 8, 4);
  ctx.fillRect(326, 78, 8, 4);
  // Grass and flowers along the bottom (the red/yellow cluster is a diff).
  for (const [x, y] of [[30, 505], [90, 495], [200, 508], [350, 500], [430, 510], [570, 498]]) {
    grassTuft(ctx, x, y, '#3f7a4a');
  }
  flower(ctx, 60, 480, '#e5534b');
  flower(ctx, 250, 470, '#e5534b');
  flower(ctx, 380, 478, '#e5534b');
}

const SAWAH_DIFFS = [
  {
    id: 'matahari', name: 'Matahari jadi bulan', x: 90, y: 80, r: 34,
    draw(ctx, alt) {
      if (!alt) {
        ctx.fillStyle = '#ffe9a8';
        circle(ctx, 90, 80, 30);
        ctx.fillStyle = '#ffcf5e';
        circle(ctx, 90, 80, 24);
      } else {
        ctx.fillStyle = '#f4ead2';
        circle(ctx, 90, 80, 26);
        ctx.fillStyle = '#d9cba6';
        circle(ctx, 82, 74, 5);
        circle(ctx, 98, 88, 4);
        circle(ctx, 92, 66, 3);
      }
    },
  },
  {
    id: 'burung', name: 'Burung hilang', x: 300, y: 70, r: 26,
    draw(ctx, alt) {
      if (!alt) bird(ctx, 300, 70, 1.1);
    },
  },
  {
    id: 'lampion', name: 'Lampion hilang', x: 150, y: 120, r: 24,
    draw(ctx, alt) {
      if (!alt) {
        ctx.strokeStyle = '#2e2138';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(150, 56);
        ctx.lineTo(150, 100);
        ctx.stroke();
        ctx.fillStyle = '#e5534b';
        ellipse(ctx, 150, 116, 13, 16);
        ctx.fillStyle = '#ffd94d';
        ctx.fillRect(146, 98, 8, 4);
      }
    },
  },
  {
    id: 'atap', name: 'Warna atap joglo', x: 476, y: 205, r: 42,
    draw(ctx, alt) {
      ctx.fillStyle = alt ? '#3d7a4a' : '#a03d2d';
      poly(ctx, [[380, 258], [572, 258], [540, 196], [412, 196]]);
      ctx.fillStyle = alt ? '#2f5f39' : '#7e2f22';
      poly(ctx, [[412, 196], [540, 196], [520, 172], [432, 172]]);
      ctx.fillStyle = '#e8b64a';
      circle(ctx, 476, 168, 6);
    },
  },
  {
    id: 'bunga', name: 'Warna bunga', x: 520, y: 460, r: 28,
    draw(ctx, alt) {
      flower(ctx, 500, 458, alt ? '#ffd94d' : '#e5534b');
      flower(ctx, 528, 470, alt ? '#ffd94d' : '#e5534b');
      flower(ctx, 548, 452, alt ? '#ffd94d' : '#e5534b');
    },
  },
];

// ============================================================ level 2: pasar

function pasarStatic(ctx) {
  sky(ctx, '#6b4a7e', '#d4695e', '#f2a05a', 260);
  cloud(ctx, 140, 60, 0.9, 'rgba(253, 246, 227, 0.7)');
  cloud(ctx, 460, 90, 0.7, 'rgba(253, 246, 227, 0.55)');
  ctx.fillStyle = '#7a5a8a';
  ctx.beginPath();
  ctx.moveTo(0, 260);
  ctx.quadraticCurveTo(200, 210, 400, 255);
  ctx.quadraticCurveTo(520, 225, 600, 258);
  ctx.lineTo(600, 260);
  ctx.lineTo(0, 260);
  ctx.fill();
  // Ground.
  ctx.fillStyle = '#b98d5e';
  ctx.fillRect(0, 380, W, 140);
  ctx.fillStyle = '#a87a4e';
  ctx.fillRect(0, 380, W, 6);
  // Three stalls with striped awnings.
  const stalls = [
    { x: 40, color: '#e5534b' },
    { x: 230, color: '#3f7a9e' },
    { x: 420, color: '#7a9e3f' },
  ];
  for (const s of stalls) {
    ctx.fillStyle = '#6e4525';
    ctx.fillRect(s.x, 250, 130, 130);
    ctx.fillStyle = '#8a5a34';
    ctx.fillRect(s.x, 250, 130, 8);
    for (let i = 0; i < 5; i += 1) {
      ctx.fillStyle = i % 2 === 0 ? s.color : '#fdf6e3';
      ctx.fillRect(s.x + i * 26, 210, 26, 40);
    }
    ctx.fillStyle = '#4a2c14';
    ctx.fillRect(s.x - 4, 248, 4, 132);
    ctx.fillRect(s.x + 130, 248, 4, 132);
  }
  // Goods on the middle stall: fruit piles.
  ctx.fillStyle = '#e8b64a';
  circle(ctx, 260, 240, 9);
  circle(ctx, 278, 242, 9);
  circle(ctx, 269, 230, 9);
  ctx.fillStyle = '#7bc96f';
  circle(ctx, 310, 240, 9);
  circle(ctx, 328, 242, 9);
  circle(ctx, 319, 230, 9);
  ctx.fillStyle = '#e5534b';
  circle(ctx, 350, 240, 9);
  circle(ctx, 368, 242, 9);
  // String lights.
  ctx.strokeStyle = '#2e2138';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(20, 40);
  ctx.quadraticCurveTo(300, 70, 580, 40);
  ctx.stroke();
  for (const [x, y, c] of [[120, 52, '#ffd94d'], [300, 58, '#e5534b'], [480, 52, '#7bc96f']]) {
    ctx.fillStyle = c;
    circle(ctx, x, y, 7);
  }
  // Vendor behind the left stall (body + head; the hat is a difference).
  ctx.fillStyle = '#3f7a9e';
  poly(ctx, [[150, 380], [210, 380], [200, 310], [160, 310]]);
  ctx.fillStyle = '#e8c39a';
  circle(ctx, 180, 292, 17);
  ctx.fillStyle = '#2e2138';
  circle(ctx, 173, 290, 2.5);
  circle(ctx, 187, 290, 2.5);
  ctx.strokeStyle = '#2e2138';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(180, 298, 6, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  // Vendor behind the right stall.
  ctx.fillStyle = '#9e6a3f';
  poly(ctx, [[460, 380], [520, 380], [510, 312], [470, 312]]);
  ctx.fillStyle = '#d9a878';
  circle(ctx, 490, 294, 16);
  ctx.fillStyle = '#2e2138';
  ctx.fillRect(474, 276, 32, 8);
  // Cart at the right, on the ground (its wheel is a difference).
  ctx.fillStyle = '#8a5a34';
  ctx.fillRect(420, 340, 120, 14);
  ctx.fillStyle = '#6e4525';
  ctx.fillRect(420, 354, 8, 40);
  ctx.fillStyle = '#e8b64a';
  circle(ctx, 450, 332, 8);
  circle(ctx, 470, 330, 8);
  circle(ctx, 460, 320, 8);
  // Baskets and sacks on the ground.
  ctx.fillStyle = '#8a6a3f';
  ellipse(ctx, 90, 430, 34, 16);
  ellipse(ctx, 250, 445, 30, 14);
  ctx.fillStyle = '#c9a06b';
  ellipse(ctx, 90, 424, 30, 10);
  // Grass tufts at the edges.
  for (const [x, y] of [[20, 505], [580, 500], [330, 512]]) grassTuft(ctx, x, y, '#5d8f4c');
}

const PASAR_DIFFS = [
  {
    id: 'payung', name: 'Warna payung', x: 120, y: 130, r: 36,
    draw(ctx, alt) {
      ctx.fillStyle = alt ? '#3f7a9e' : '#e5534b';
      ctx.beginPath();
      ctx.moveTo(50, 150);
      ctx.quadraticCurveTo(120, 78, 190, 150);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#2e2138';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(120, 84);
      ctx.lineTo(120, 150);
      ctx.stroke();
      ctx.fillStyle = '#ffd94d';
      circle(ctx, 120, 82, 5);
    },
  },
  {
    id: 'papan', name: 'Tulisan papan', x: 430, y: 90, r: 30,
    draw(ctx, alt) {
      ctx.fillStyle = '#6e4525';
      ctx.fillRect(392, 68, 76, 44);
      ctx.fillStyle = '#fdf6e3';
      ctx.font = 'bold 24px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(alt ? 'SOTO' : 'SATE', 430, 91);
    },
  },
  {
    id: 'lampu', name: 'Lampu menyala', x: 220, y: 90, r: 26,
    draw(ctx, alt) {
      if (!alt) {
        const glow = ctx.createRadialGradient(220, 96, 4, 220, 96, 46);
        glow.addColorStop(0, 'rgba(255, 217, 77, 0.8)');
        glow.addColorStop(1, 'rgba(255, 217, 77, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(170, 46, 100, 100);
      }
      ctx.fillStyle = alt ? '#8d8d99' : '#ffd94d';
      circle(ctx, 220, 96, 12);
      ctx.fillStyle = '#2e2138';
      ctx.fillRect(217, 80, 6, 6);
    },
  },
  {
    id: 'topi', name: 'Warna topi pedagang', x: 180, y: 272, r: 24,
    draw(ctx, alt) {
      ctx.fillStyle = alt ? '#3f7a4a' : '#e5534b';
      ctx.beginPath();
      ctx.moveTo(160, 278);
      ctx.quadraticCurveTo(180, 252, 200, 278);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(156, 276, 48, 6);
    },
  },
  {
    id: 'keranjang', name: 'Isi keranjang', x: 330, y: 420, r: 30,
    draw(ctx, alt) {
      ctx.fillStyle = '#8a6a3f';
      ellipse(ctx, 330, 428, 36, 16);
      if (!alt) {
        ctx.fillStyle = '#e07840';
        circle(ctx, 318, 414, 9);
        circle(ctx, 336, 412, 9);
        circle(ctx, 327, 402, 9);
        ctx.fillStyle = '#3f7a4a';
        ellipse(ctx, 327, 396, 7, 3);
      }
    },
  },
  {
    id: 'roda', name: 'Roda gerobak', x: 480, y: 390, r: 24,
    draw(ctx, alt) {
      if (!alt) {
        ctx.fillStyle = '#2e2138';
        circle(ctx, 480, 388, 16);
        ctx.fillStyle = '#c9a06b';
        circle(ctx, 480, 388, 7);
        ctx.strokeStyle = '#c9a06b';
        ctx.lineWidth = 2;
        for (let i = 0; i < 4; i += 1) {
          const a = (i / 4) * Math.PI;
          ctx.beginPath();
          ctx.moveTo(480, 388);
          ctx.lineTo(480 + Math.cos(a) * 14, 388 + Math.sin(a) * 14);
          ctx.stroke();
        }
      }
    },
  },
  {
    id: 'kucing', name: 'Kucing hilang', x: 520, y: 430, r: 26,
    draw(ctx, alt) {
      if (!alt) {
        ctx.fillStyle = '#e8b64a';
        ellipse(ctx, 520, 436, 18, 13);
        circle(ctx, 534, 420, 10);
        poly(ctx, [[528, 412], [532, 402], [536, 411]]);
        poly(ctx, [[538, 411], [544, 402], [544, 412]]);
        ctx.strokeStyle = '#e8b64a';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(504, 440);
        ctx.quadraticCurveTo(492, 430, 496, 416);
        ctx.stroke();
      }
    },
  },
];

// ============================================================ level 3: joglo

function jogloStatic(ctx) {
  sky(ctx, '#141230', '#2a1a4a', '#4a2a5e', 300);
  // Static stars.
  ctx.fillStyle = '#fdf6e3';
  for (const [x, y, r] of [[40, 40, 2], [90, 120, 1.5], [180, 50, 2], [260, 110, 1.5], [340, 45, 2], [440, 100, 1.5], [560, 40, 2], [200, 150, 1.5], [60, 190, 1.5]]) {
    circle(ctx, x, y, r);
  }
  // Moon glow (the moon itself is a difference).
  const glow = ctx.createRadialGradient(500, 70, 6, 500, 70, 80);
  glow.addColorStop(0, 'rgba(244, 234, 210, 0.5)');
  glow.addColorStop(1, 'rgba(244, 234, 210, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(420, 0, 180, 160);
  // Distant bambu silhouettes.
  ctx.fillStyle = '#1d1430';
  for (const x of [30, 60, 90, 540, 570]) {
    ctx.fillRect(x, 220, 8, 90);
    ellipse(ctx, x + 4, 215, 16, 8);
  }
  // Garden ground.
  ctx.fillStyle = '#2f4a2e';
  ctx.fillRect(0, 380, W, 140);
  ctx.fillStyle = '#274026';
  ctx.fillRect(0, 380, W, 6);
  // Path to the house.
  ctx.fillStyle = '#8d7a5e';
  poly(ctx, [[270, 520], [330, 520], [310, 380], [290, 380]]);
  // Joglo house: big roof (ridge ornament is a diff), walls, steps.
  ctx.fillStyle = '#3a2416';
  poly(ctx, [[180, 300], [420, 300], [390, 200], [210, 200]]);
  ctx.fillStyle = '#2e1c10';
  poly(ctx, [[210, 200], [390, 200], [360, 160], [240, 160]]);
  ctx.fillStyle = '#4a2c14';
  ctx.fillRect(200, 300, 200, 90);
  ctx.fillStyle = '#3a2416';
  ctx.fillRect(200, 300, 200, 8);
  // Side window (left, unlit, static). The right window is a difference.
  ctx.fillStyle = '#1d1430';
  ctx.fillRect(216, 318, 24, 28);
  ctx.strokeStyle = '#e8b64a';
  ctx.lineWidth = 2;
  ctx.strokeRect(216, 318, 24, 28);
  // Steps and lanterns by the door.
  ctx.fillStyle = '#6e5a42';
  ctx.fillRect(272, 390, 56, 10);
  ctx.fillRect(264, 400, 72, 10);
  ctx.fillStyle = '#e5534b';
  ellipse(ctx, 262, 372, 9, 11);
  ellipse(ctx, 338, 372, 9, 11);
  ctx.fillStyle = '#ffd94d';
  circle(ctx, 262, 372, 3);
  circle(ctx, 338, 372, 3);
  // Bambu fence on the left.
  ctx.strokeStyle = '#6e8a4a';
  ctx.lineWidth = 3;
  for (let i = 0; i < 6; i += 1) {
    ctx.beginPath();
    ctx.moveTo(30 + i * 16, 420);
    ctx.lineTo(30 + i * 16, 470);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(24, 436);
  ctx.lineTo(130, 436);
  ctx.stroke();
  // Fireflies.
  ctx.fillStyle = 'rgba(255, 217, 77, 0.9)';
  circle(ctx, 90, 330, 2.5);
  circle(ctx, 150, 350, 2);
  circle(ctx, 480, 330, 2.5);
  circle(ctx, 540, 360, 2);
}

const JOGLO_DIFFS = [
  {
    id: 'bulan', name: 'Bentuk bulan', x: 500, y: 70, r: 30,
    draw(ctx, alt) {
      ctx.fillStyle = '#f4ead2';
      circle(ctx, 500, 70, 24);
      if (alt) {
        ctx.fillStyle = '#2a1a4a';
        circle(ctx, 510, 64, 20);
      } else {
        ctx.fillStyle = '#d9cba6';
        circle(ctx, 492, 62, 4);
        circle(ctx, 508, 78, 3);
      }
    },
  },
  {
    id: 'bintang', name: 'Bintang terang hilang', x: 120, y: 60, r: 22,
    draw(ctx, alt) {
      if (!alt) {
        ctx.fillStyle = '#ffd94d';
        ctx.beginPath();
        for (let i = 0; i < 8; i += 1) {
          const a = (i / 8) * Math.PI * 2;
          const r = i % 2 === 0 ? 12 : 4;
          const px = 120 + Math.cos(a) * r;
          const py = 60 + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
      }
    },
  },
  {
    id: 'gunungan', name: 'Gunungan hilang', x: 300, y: 120, r: 30,
    draw(ctx, alt) {
      if (!alt) {
        ctx.fillStyle = '#e8b64a';
        poly(ctx, [[300, 84], [322, 128], [278, 128]]);
        ctx.fillStyle = '#e5534b';
        circle(ctx, 300, 108, 7);
        ctx.fillStyle = '#3f7a4a';
        circle(ctx, 292, 120, 4);
        circle(ctx, 308, 120, 4);
      }
    },
  },
  {
    id: 'genteng', name: 'Hiasan bubungan', x: 325, y: 170, r: 30,
    draw(ctx, alt) {
      ctx.fillStyle = '#6e4525';
      ctx.fillRect(270, 166, 110, 9);
      ctx.fillStyle = '#e8b64a';
      circle(ctx, 282, 170, 5);
      circle(ctx, 368, 170, 5);
      if (!alt) {
        circle(ctx, 311, 170, 5);
        circle(ctx, 340, 170, 5);
      }
    },
  },
  {
    id: 'bendera', name: 'Warna bendera', x: 520, y: 140, r: 26,
    draw(ctx, alt) {
      ctx.strokeStyle = '#c9a06b';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(520, 120);
      ctx.lineTo(520, 210);
      ctx.stroke();
      ctx.fillStyle = alt ? '#fdf6e3' : '#e5534b';
      poly(ctx, [[520, 122], [556, 132], [520, 144]]);
    },
  },
  {
    id: 'jendela', name: 'Jendela menyala', x: 372, y: 332, r: 28,
    draw(ctx, alt) {
      if (!alt) {
        const glow = ctx.createRadialGradient(372, 332, 4, 372, 332, 40);
        glow.addColorStop(0, 'rgba(255, 217, 77, 0.55)');
        glow.addColorStop(1, 'rgba(255, 217, 77, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(327, 290, 90, 90);
      }
      ctx.fillStyle = alt ? '#1d1430' : '#ffd94d';
      ctx.fillRect(360, 318, 24, 28);
      ctx.strokeStyle = '#e8b64a';
      ctx.lineWidth = 2;
      ctx.strokeRect(360, 318, 24, 28);
      ctx.beginPath();
      ctx.moveTo(372, 318);
      ctx.lineTo(372, 346);
      ctx.stroke();
    },
  },
  {
    id: 'pintu', name: 'Warna pintu', x: 300, y: 300, r: 30,
    draw(ctx, alt) {
      ctx.fillStyle = alt ? '#3f7a7a' : '#6e4525';
      ctx.fillRect(282, 318, 36, 72);
      ctx.fillStyle = '#e8b64a';
      circle(ctx, 312, 356, 3.5);
      ctx.strokeStyle = alt ? '#2f5f5f' : '#4a2c14';
      ctx.lineWidth = 2;
      ctx.strokeRect(282, 318, 36, 72);
    },
  },
  {
    id: 'ayam', name: 'Ayam hilang', x: 150, y: 440, r: 24,
    draw(ctx, alt) {
      if (!alt) {
        ctx.fillStyle = '#fdf6e3';
        ellipse(ctx, 150, 446, 14, 10);
        circle(ctx, 162, 434, 7);
        ctx.fillStyle = '#e5534b';
        poly(ctx, [[160, 428], [164, 422], [166, 428]]);
        ctx.fillStyle = '#e8b64a';
        poly(ctx, [[168, 434], [176, 436], [168, 438]]);
        ctx.strokeStyle = '#e8b64a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(146, 456);
        ctx.lineTo(146, 464);
        ctx.moveTo(154, 456);
        ctx.lineTo(154, 464);
        ctx.stroke();
      }
    },
  },
  {
    id: 'kendi', name: 'Kendi hilang', x: 480, y: 440, r: 24,
    draw(ctx, alt) {
      if (!alt) {
        ctx.fillStyle = '#9e6a3f';
        ellipse(ctx, 480, 448, 14, 16);
        ctx.fillRect(474, 424, 12, 10);
        ctx.fillStyle = '#6e4525';
        ellipse(ctx, 480, 424, 8, 3);
      }
    },
  },
];

// ------------------------------------------------------------- scene table

const SCENES = [
  { key: 'sawah', drawStatic: sawahStatic, diffs: SAWAH_DIFFS },
  { key: 'pasar', drawStatic: pasarStatic, diffs: PASAR_DIFFS },
  { key: 'joglo', drawStatic: jogloStatic, diffs: JOGLO_DIFFS },
];

/** The scene for a level index (0, 1 or 2). */
export function sceneFor(levelIndex) {
  return SCENES[levelIndex] ?? SCENES[0];
}
