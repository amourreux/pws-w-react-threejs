import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import { makeFizz, makeGlass } from './spritzParticles';

const vertexShader = `
  attribute vec4 tint;
  attribute float diameter;
  uniform float pixels;
  varying vec4 shade;
  varying float hollow;

  void main() {
    shade = tint;
    hollow = step(diameter, -0.01);
    gl_PointSize = max(1., abs(diameter) * pixels);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    if (diameter == 0.) gl_Position.x = 2. * gl_Position.w;
  }
`;

const fragmentShader = `
  varying vec4 shade;
  varying float hollow;

  void main() {
    vec2 uv = gl_PointCoord - .5;
    float d = length(uv);
    float alpha = 1. - smoothstep(.32, .5, d);
    if (hollow > .5) {
      alpha *= smoothstep(.23, .35, d);
      alpha += 1. - smoothstep(.03, .16, length(uv + vec2(.16)));
    }
    gl_FragColor = vec4(shade.rgb, shade.a * alpha);
  }
`;

function Cloud({ positions, colors, sizes, uniforms, geometry, order }) {
  return (
    <points frustumCulled={false} renderOrder={order}>
      <bufferGeometry ref={geometry}>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-tint" args={[colors, 4]} />
        <bufferAttribute attach="attributes-diameter" args={[sizes, 1]} />
      </bufferGeometry>
      <shaderMaterial transparent depthWrite={false} uniforms={uniforms}
        vertexShader={vertexShader} fragmentShader={fragmentShader} />
    </points>
  );
}

function Cocktail({ reduced }) {
  const group = useRef();
  const fizzGeometry = useRef();
  const [positions, colors, sizes] = useMemo(makeGlass, []);
  const fizz = useMemo(makeFizz, []);
  const uniforms = useMemo(() => ({ pixels: { value: 1 } }), []);

  useFrame(({ clock, size, gl }) => {
    const scale = Math.min(size.width / 340, size.height / 520);
    uniforms.pixels.value = scale * gl.getPixelRatio();
    group.current.scale.setScalar(scale);
    group.current.rotation.x = 0.21;
    if (reduced) return;
    const t = clock.elapsedTime;
    group.current.rotation.y = Math.sin(t * 0.48) * 0.16;
    fizz.update(t);
    for (const attribute of Object.values(fizzGeometry.current.attributes)) {
      attribute.needsUpdate = true;
    }
  });

  return (
    <group ref={group}>
      <Cloud positions={positions} colors={colors} sizes={sizes} uniforms={uniforms} order={0} />
      <Cloud {...fizz} geometry={fizzGeometry} uniforms={uniforms} order={1} />
    </group>
  );
}

export default function Spritz() {
  const container = useRef();
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container} aria-hidden="true" className="absolute inset-0 pointer-events-none"
      style={{ background: 'radial-gradient(ellipse closest-side at 50% 44%, #ff5e0026, transparent)' }}>
      {visible && (
        <Canvas orthographic camera={{ position: [0, 0, 600], far: 1200 }}
          dpr={[1, 1.75]} frameloop={reduced ? 'demand' : 'always'}>
          <Cocktail reduced={reduced} />
        </Canvas>
      )}
    </div>
  );
}
