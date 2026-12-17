import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import { makeFizz, makeGlass } from './spritzParticles';

const vertexShader = `
  attribute vec4 tint;
  attribute float diameter;
  attribute float phase;
  uniform float seconds;
  uniform float pixels;
  varying vec4 shade;
  varying float hollow;

  void main() {
    shade = tint;
    hollow = step(diameter, -0.01);
    gl_PointSize = max(1., abs(diameter) * pixels);
    vec3 point = position;
    if (phase > 0. && seconds > 0.) {
      // Clockwise from above, with a slightly faster current near the surface.
      float angle = seconds * mix(0.64, 0.9, smoothstep(-58., 76., position.y));
      float c = cos(angle), s = sin(angle);
      point.xz = mat2(c, s, -s, c) * position.xz;
      float t = seconds * (13. + 3. * sin(phase));
      point += vec3(1.35 * sin(t + phase), 1.8 * cos(t * 1.23 + phase * 3.),
                    1.25 * sin(t * .89 + phase * 5.));
    }
    // Keep the nearer side brighter as the drink rotates.
    if (phase > 0. && position.y < 76.) {
      shade.a = mix(.38, .9, smoothstep(-12., 12., point.z));
    }
    gl_Position = projectionMatrix * modelViewMatrix * vec4(point, 1.);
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

function Cloud({ positions, colors, sizes, phases, uniforms, geometry, order }) {
  return (
    <points frustumCulled={false} renderOrder={order}>
      <bufferGeometry ref={geometry}>
        <bufferAttribute attach="attributes-phase" args={[phases, 1]} />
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
  const [positions, colors, sizes, phases] = useMemo(makeGlass, []);
  const fizz = useMemo(makeFizz, []);
  const uniforms = useMemo(() => ({ pixels: { value: 1 }, seconds: { value: 0 } }), []);

  useFrame(({ clock, size, gl }) => {
    const scale = Math.min(size.width / 340, size.height / 520);
    uniforms.pixels.value = scale * gl.getPixelRatio();
    group.current.scale.setScalar(scale);
    group.current.rotation.x = 0.21;
    uniforms.seconds.value = reduced ? 0 : clock.elapsedTime;
    if (reduced) return;
    const t = clock.elapsedTime;
    fizz.update(t);
    for (const attribute of Object.values(fizzGeometry.current.attributes)) {
      attribute.needsUpdate = true;
    }
  });

  return (
    <group ref={group}>
      <Cloud positions={positions} colors={colors} sizes={sizes} phases={phases} uniforms={uniforms} order={0} />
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
