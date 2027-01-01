const { sin, cos, random, PI } = Math;
const full = PI * 2;
const glass = [255, 238, 211];
const gold = [255, 193, 66];
export const surface = 76;
export const profile = Array.from({ length: 93 }, (_, row) => {
  const t = row * 2.07 / 92;
  return { x: 120 * sin(t), y: 70 - 128 * cos(t) };
});

// The point shader animates each material separately.
export const part = { glass: 0, wall: 1, liquid: 2, surface: 3, ice: 4, fizz: 5, crack: 6, spray: 7 };

export function cloud(count) {
  return {
    positions: new Float32Array(count * 3), colors: new Float32Array(count * 4),
    sizes: new Float32Array(count), phases: new Float32Array(count), parts: new Float32Array(count),
  };
}

export function makeGlass() {
  const positions = [], colors = [], sizes = [], phases = [], parts = [];
  function dot(x, y, z, color, size, opacity = 1, type = part.glass, phase = 0) {
    positions.push(x, y, z);
    colors.push(...color.map(c => c / 255), opacity);
    sizes.push(size);
    parts.push(type);
    phases.push(type === part.liquid || type === part.surface ? 1 + random()*full : phase);
  }

  function ring(y, radius, color, size, opacity = 1, type = part.glass) {
    const count = Math.ceil(radius * 3);
    for (let i = 0; i < count; i++) {
      const a = full * i / count;
      dot(radius*cos(a), y, radius*sin(a), color, size, opacity, type);
    }
  }

  // Trace the bowl from its bottom to the inward-curving lip.
  for (const {x: r, y} of profile) {
    const filled = y < surface;
    for (let i = 0; i < r * 2.35; i++) {
      const a = (i + random()*0.55) * full / (r*2.35);
      const x = cos(a), z = sin(a);
      dot(r*x, y, r*z, glass, 1.2, 0.07, part.wall);
      if (filled) {
        const heat = random() * 0.45 + (y+58)/270;
        dot((r-4)*x, y + random(), (r-4)*z,
          [255, 56 + heat*115, 12 + heat*28], 1.4 + random()*1.65, 0.9, part.liquid);
      }
    }
  }
  ring(131, 105, glass, 2.6);
  ring(127, 106, glass, 1.4, 0.6);
  ring(surface, 116, gold, 3, 1, part.surface);
  for (let r = 2; r < 116; r += 3) ring(surface, r, gold, 1.9, 0.6, part.surface);
  for (let y = -194; y <= -55; y += 2) {
    const radius = 4 + 14*Math.exp((y+55)/7) + 28*Math.exp((-194-y)/5);
    ring(y, radius, glass, 1.65, 0.62);
  }
  for (let r = 12; r <= 78; r += 3) ring(-200 + 10*(1-r/78)**2, r, glass, 1.6, 0.46);
  ring(-201, 78, glass, 2.7);

  // Three tilted ice cubes, with brighter edges than faces.
  const cubes = [[-62,76,12,0.4], [6,85,-34,-0.24], [43,67,49,0.6]];
  for (const [index, [cx, cy, cz, tilt]] of cubes.entries()) {
    for (let i = 0; i < 850; i++) {
      const p = Array.from({length:3}, () => random()*50-25);
      p[i%3] = i%2 ? 25 : -25;
      if (i%5 === 0) p[(i+1)%3] = random()<0.5 ? -25 : 25;
      const [x,y,z] = p;
      dot(cx+x*cos(tilt)-y*sin(tilt), cy+y*cos(tilt)+x*sin(tilt), cz+z,
        [234, 248, 255], 2.2, i%5 === 0 ? 0.95 : 0.26, part.ice, index + 1);
    }
  }

  // Two faces and a strip of peel keep the citrus visible edge-on.
  for (let r = 1; r <= 56; r += 1.6) {
    for (let i = 0; i < r*3.6; i++) {
      const a = i*full/(r*3.6);
      const pith = (r > 46 && r < 51) || Math.abs(sin(a*5)) < 0.1 || r < 5;
      for (const dz of [-4, 4]) {
        dot(94 + r*cos(a)*0.92 - dz*0.39, 128 + r*sin(a), 44 + r*cos(a)*0.39 + dz*0.92,
          pith ? glass : [255, 101 + random()*83, 22], 2.3, 0.82);
      }
    }
  }
  for (let i = 0; i < 950; i++) {
    const a = random()*full, dz = 8*random()-4;
    dot(94 + 51*cos(a) - dz*.39, 128 + 55*sin(a), 44 + 21.5*cos(a) + dz*.92, [255,145,25], 2.4);
  }
  return {
    positions: new Float32Array(positions), colors: new Float32Array(colors),
    sizes: new Float32Array(sizes), phases: new Float32Array(phases), parts: new Float32Array(parts),
  };
}

export function makeFizz() {
  const bubbles = Array.from({ length: 24 }, (_, i) => ({
    x: random()*146-73, z: random()*80-40, start: 8+random()*55,
    height: 68+random()*83, period: 2.1+random()*1.8, phase: i/24,
    radius: 4+random()*6,
  }));
  const count = bubbles.length * 9;
  const data = cloud(count);
  data.parts.fill(part.fizz);
  const { positions, colors, sizes } = data;
  function update(time, drop = 0) {
    let index = 0;
    for (const b of bubbles) {
      const age = (time/b.period + b.phase) % 1;
      const rise = Math.min(age/0.84, 1);
      const burst = Math.max(0, (age-0.84)/0.16);
      const x = b.x + 6*sin(rise*9 + b.phase*full);
      const y = b.start + (surface+b.height-b.start)*rise - drop;
      for (let j = 0; j < 9; j++, index++) {
        const a = j*full/9 + b.phase*full;
        const distance = (15 + j%3*6)*burst;
        positions[index*3] = x + cos(a)*distance;
        positions[index*3+1] = y + sin(a)*distance - 13*burst*burst;
        positions[index*3+2] = b.z;
        colors[index*4] = 1;
        colors[index*4+1] = j%2 ? 0.73 : 0.96;
        colors[index*4+2] = j%2 ? 0.25 : 0.8;
        colors[index*4+3] = burst ? 1-burst : Math.min(1, rise*5);
        // Negative diameters draw hollow bubbles. Reuse their vertices for sparks.
        sizes[index] = burst ? 4*(1-burst) : j ? 0 : -b.radius*(0.5+rise);
      }
    }
  }
  update(0);
  return { ...data, update };
}
