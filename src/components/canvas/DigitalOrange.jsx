import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Vector2, MathUtils } from 'three';
import { useReducedMotion } from 'framer-motion';

function makeFruit() {
  const positions = [], colors = [], sizes = [];
  const { sin, cos, PI, random } = Math;
  function dot(x, y, z, rgb, size) {
    positions.push(x, y - 0.18, z);
    colors.push(...rgb);
    sizes.push(size);
  }

  // Wavy latitude bands follow the dimples at both poles.
  for (let row = 1; row < 108; row++) {
    const angle = PI * row / 108;
    const radius = sin(angle);
    const count = Math.ceil(radius * 330);
    for (let i = 0; i < count; i++) {
      const a = 2 * PI * (i + random() * 0.4) / count;
      const t = angle + radius * (0.048 * sin(4*a + angle*5) + 0.006 * random());
      const r = sin(t) * (1 + 0.008 * cos(10*a) + 0.012 * random());
      const x = r * cos(a), z = r * sin(a);
      const y = cos(t) * (0.94 - 0.09 * Math.exp(-r*r*17));
      const light = Math.max(0, 0.58*y - 0.52*x + 0.63*z);
      const hot = light ** 4 * random();
      dot(x, y, z, [1, 0.21 + 0.35*light + 0.33*hot, 0.035 + 0.4*hot],
        (1.5 + random()*1.7) * (0.68 + light*0.5));
    }
  }

  for (let i = 0; i < 300; i++) {
    const u = random();
    dot(-0.09*u + random()*0.04, 0.84 + u*0.29, random()*0.04, [0.82,0.59,0.23], 2.7);
  }
  // Folded leaf with a bright central vein.
  for (let i = 0; i < 2300; i++) {
    const u = random(), v = i % 10 ? random()*2-1 : 0;
    const w = v * sin(PI*u);
    dot(-0.045 + u*0.87 - w*0.075, 1 + 0.32*u + 0.12*sin(PI*u) + w*0.16,
      0.03 + 0.16*Math.abs(w) + 0.1*u, v === 0 ? [0.91,1,0.52] :
        [0.32 + 0.22*v,0.76 + 0.2*v,0.22], 2 + random());
  }
  for (let i = 0; i < 740; i++) {
    const a = random()*2*PI, r = 1 + random()**2 * 0.73;
    dot(r*cos(a), r*sin(a), random()-0.5, [1,0.48,0.12], 0.6 + random()**3*2.8);
  }
  return [positions, colors, sizes].map(data => new Float32Array(data));
}

const vertexShader = `
  attribute float diameter;
  attribute vec3 tint;
  varying vec3 rgb;
  varying float opacityFactor;
  uniform vec2 cursor;
  uniform float scalePx;
  void main() {
    vec4 p = modelViewMatrix * vec4(position, 1.);
    float radius = length(modelViewMatrix[0].xyz);
    vec2 offset = p.xy / radius - cursor;
    float force = exp(-dot(offset, offset)*12.);
    p.xy += offset * radius * force * 0.95;
    float front = smoothstep(-1., 0., (p.z + 600.) / radius);
    opacityFactor = front * front;
    rgb = tint * mix(0.13, 1., front) + force * vec3(.3,.21,.08);
    gl_PointSize = max(1., diameter * scalePx * (1. + force*.6));
    gl_Position = projectionMatrix * p;
  }
`;

const fragmentShader = `
  varying vec3 rgb;
  varying float opacityFactor;
  void main() {
    float d = length(gl_PointCoord - .5);
    gl_FragColor = vec4(rgb, (1. - smoothstep(.22,.5,d)) * opacityFactor);
  }
`;

function Fruit({ target, reduced }) {
  const fruit = useRef();
  const [positions, colors, sizes] = useMemo(makeFruit, []);
  const uniforms = useMemo(() => ({
    cursor: { value: new Vector2(4,4) }, scalePx: { value: 1 },
  }), []);

  useFrame(({ clock, size, gl }, delta) => {
    const t = reduced ? 0 : clock.elapsedTime;
    const pointer = target.current;
    const active = !reduced && pointer.lengthSq() < 9;
    const group = fruit.current;
    group.scale.setScalar(Math.min(size.width, size.height) / 3.1);
    uniforms.scalePx.value = group.scale.x * gl.getPixelRatio() / 185;
    uniforms.cursor.value.lerp(pointer, 1 - Math.exp(-12*delta));
    group.rotation.y = MathUtils.damp(group.rotation.y,
      active ? pointer.x*0.32 : 0.32*Math.sin(t*0.46), 5, delta);
    group.rotation.x = 0.12 - (active ? uniforms.cursor.value.y*0.17 : 0);
    group.rotation.z = 0.11 + 0.035*Math.sin(t*0.7);
    group.position.y = group.scale.x * 0.028*Math.sin(t*1.1);
  });

  return (
    <points ref={fruit} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-tint" args={[colors, 3]} />
        <bufferAttribute attach="attributes-diameter" args={[sizes, 1]} />
      </bufferGeometry>
      <shaderMaterial transparent depthWrite={false} uniforms={uniforms}
        vertexShader={vertexShader} fragmentShader={fragmentShader} />
    </points>
  );
}

export default function DigitalOrange() {
  const target = useRef(new Vector2(4,4));
  const container = useRef();
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  function move(event) {
    const box = event.currentTarget.getBoundingClientRect();
    const scale = 3.1 / Math.min(box.width, box.height);
    target.current.set((event.clientX-box.left-box.width/2)*scale,
      (box.top+box.height/2-event.clientY)*scale);
  }

  return (
    <div ref={container} className="orange-art" aria-hidden="true"
      onPointerMove={move} onPointerLeave={() => target.current.set(4,4)}>
      <Canvas orthographic camera={{ position: [0,0,600], near: 1, far: 1200 }}
        dpr={[1, 1.75]} frameloop={visible && !reduced ? 'always' : 'demand'}>
        <Fruit target={target} reduced={reduced} />
      </Canvas>
    </div>
  );
}
