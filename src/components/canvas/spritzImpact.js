import { MathUtils, Vector3 } from 'three';
import { cloud, part, surface } from './spritzParticles.js';

const { sin, cos, random, PI } = Math;
const { smoothstep } = MathUtils;

// Project a branching fracture from the impact's tangent plane back onto the bowl.
function fracture(hit) {
  const axes = new Vector3(120, 128, 120);
  const center = new Vector3(0, 70, 0);
  const normal = hit.clone().sub(center).divide(axes).normalize();
  const right = new Vector3(normal.z, 0, -normal.x).normalize();
  if (!right.lengthSq()) right.set(1, 0, 0);
  const up = normal.clone().cross(right);
  const dots = [];

  function onGlass(x, y) {
    return normal.clone().addScaledVector(right, x/120).addScaledVector(up, y/128)
      .normalize().multiply(axes).add(center);
  }

  function line(a, b, width, growth) {
    const steps = Math.ceil(a.distanceTo(b) * 1.8);
    for (let i = 0; i < steps; i++) {
      const p = a.clone().lerp(b, i / steps);
      if (p.y <= 131) dots.push({ p, width, phase: growth + 0.1 * i / steps });
    }
  }

  const start = random()*PI;
  for (let ray = 0; ray < 8; ray++) {
    const angle = start + (ray + random()*.45)*PI/4;
    let x = 0, y = 0, last = hit;
    const count = 4 + Math.floor(random()*5);
    for (let step = 0; step < count; step++) {
      const a = angle + (random()-.5)*1.1;
      const length = 4 + random()*8;
      x += length*cos(a);
      y += length*sin(a);
      const p = onGlass(x, y);
      line(last, p, 2.1 - 1.35*step/count, step/count);
      if (step > 0 && random() < .45) {
        const fork = a + (random() < .5 ? -1 : 1);
        const end = onGlass(x + cos(fork)*15, y + sin(fork)*15);
        line(p, end, .9, step/count);
      }
      last = p;
    }
  }

  // A hit above the drink splits the glass down to the liquid, where the leak starts.
  let outlet = hit;
  if (hit.y > surface - 10) {
    const angle = Math.atan2(hit.z, hit.x);
    const length = hit.y - surface + 17;
    for (let i = 1; i <= 9; i++) {
      const y = hit.y - length*i/9;
      const r = 120 * Math.sqrt(1 - ((y - 70)/128)**2);
      const a = angle + (random()-.5)*.07;
      const next = new Vector3(r*cos(a), y, r*sin(a));
      line(outlet, next, 1.8, i/11);
      outlet = next;
    }
  }

  // A dark cut beneath each bright edge stays legible over the orange particles.
  const data = cloud(dots.length * 2);
  data.parts.fill(part.crack);
  dots.forEach(({ p, width, phase }, i) => {
    const j = i + dots.length;
    p.toArray(data.positions, i*3);
    p.toArray(data.positions, j*3);
    data.colors.set([.14, .035, .01, .96], i*4);
    data.colors.set([1, .99, .94, .98], j*4);
    data.sizes[i] = width * 2.6;
    data.sizes[j] = width;
    data.phases[i] = data.phases[j] = phase;
  });
  return { data, outlet };
}

// Each particle travels ballistically until it strikes the plane beneath the foot.
function pour(outlet) {
  const count = 1350;
  const data = cloud(count);
  data.parts.fill(part.spray);
  const { positions, colors, sizes } = data;
  const drops = [];
  const gravity = 710;
  for (let i = 0; i < count; i++) {
    const t = i/count;
    const scatter = i % 7 === 0 ? 76 : 9;
    const speed = (94 - 68*t) * (1 + .07*sin(47*t));
    const vx = outlet.x/120*speed + (random()-.5)*scatter + 7*sin(13*t);
    const vz = outlet.z/120*speed + (random()-.5)*scatter;
    const vy = (outlet.y - 70)/128*speed + (random()-.5)*scatter;
    const flight = (vy + Math.sqrt(vy*vy + 2*gravity*(outlet.y+202))) / gravity;
    const bright = i%6 === 0;
    colors.set(bright ? [1, .91, .56, 1] : [1, .24 + random()*.32, .035, 1], i*4);
    drops.push({ vx, vy, vz, flight, birth: .14 + 1.95*t,
      size: (bright ? 2.6 : 4 + random()*4)*(1-.44*t), angle: random()*2*PI,
      splash: random()*68 });
  }

  function update(time) {
    drops.forEach(({ birth, vx, vy, vz, flight, size, angle, splash }, i) => {
      const age = time - birth;
      if (age < 0 || age > flight + .65) {
        sizes[i] = 0;
        return;
      }
      const t = Math.min(age, flight);
      const land = age - t;
      const radius = splash*land;
      positions[i*3] = outlet.x + vx*t + cos(angle)*radius;
      positions[i*3+1] = outlet.y + vy*t - gravity*t*t/2 + Math.max(0, land*(splash*1.6 - gravity*land/2));
      positions[i*3+2] = outlet.z + vz*t + sin(angle)*radius;
      sizes[i] = size*(1 - .35*t)*(1 - smoothstep(land, .12, .65));
    });
  }
  return { ...data, update };
}

export function crackGlass(hit) {
  const { data, outlet } = fracture(hit);
  return { crack: data, stream: pour(outlet), depth: Math.min(48, (surface - outlet.y)*.72) };
}
