import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { DoubleSide, MathUtils, Vector3 } from 'three';
import { useReducedMotion } from 'framer-motion';
import { makeFizz, makeGlass, part, profile } from './spritzParticles';
import { crackGlass } from './spritzImpact';
import vertexShader from './spritz.vert.glsl?raw';

const defines = Object.fromEntries(Object.entries(part).map(([key, value]) => [key.toUpperCase(), value.toFixed(1)]));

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

function Cloud({ data, uniforms, geometry, order }) {
  return (
    <points frustumCulled={false} renderOrder={order} raycast={() => null}>
      <bufferGeometry ref={geometry}>
        <bufferAttribute attach="attributes-kind" args={[data.parts, 1]} />
        <bufferAttribute attach="attributes-phase" args={[data.phases, 1]} />
        <bufferAttribute attach="attributes-position" args={[data.positions, 3]} />
        <bufferAttribute attach="attributes-tint" args={[data.colors, 4]} />
        <bufferAttribute attach="attributes-diameter" args={[data.sizes, 1]} />
      </bufferGeometry>
      <shaderMaterial transparent depthWrite={false} uniforms={uniforms} defines={defines}
        vertexShader={vertexShader} fragmentShader={fragmentShader} />
    </points>
  );
}

function Cocktail({ reduced, impact, strike }) {
  const group = useRef();
  const fizzGeometry = useRef();
  const streamGeometry = useRef();
  const glass = useMemo(makeGlass, []);
  const fizz = useMemo(makeFizz, []);
  const { gl, invalidate } = useThree();
  const uniforms = useMemo(() => ({
    pixels: { value: 1 }, seconds: { value: 0 },
    drain: { value: 0 }, fracture: { value: 0 }, broken: { value: 0 },
    cutHeight: { value: 0 }, direction: { value: 1 }, repair: { value: 0 },
  }), []);
  useEffect(() => { invalidate(); }, [impact, reduced, invalidate]);

  useFrame(({ size }, delta) => {
    const scale = Math.min(size.width / 340, size.height / 520);
    uniforms.pixels.value = scale * gl.getPixelRatio();
    group.current.scale.setScalar(scale);
    group.current.rotation.x = 0.21;
    if (!reduced && !impact?.stem) uniforms.seconds.value += Math.min(delta, .05);

    const age = impact ? (performance.now() - impact.start) / 1000 : 0;
    const t = reduced && impact ? (impact.stem ? .24 : .92) : age;
    uniforms.broken.value = impact?.stem ? t : 0;
    uniforms.repair.value = MathUtils.smoothstep(t, 1.85, 3.05);
    uniforms.drain.value = 0;
    if (impact?.stem) {
      uniforms.cutHeight.value = MathUtils.clamp(impact.hit.y, -191, -62);
      uniforms.direction.value = impact.hit.x < 0 ? -1 : 1;
    } else if (impact) {
      const refill = MathUtils.smoothstep(t, 2.85, 3.85);
      uniforms.fracture.value = 1.2 * MathUtils.smoothstep(t, 0, .22) * (1 - refill);
      uniforms.drain.value = impact.depth * (1 - Math.max(0, 1 - t / 2.1)**2) * (1 - refill);
      impact.stream.update(t);
      streamGeometry.current.attributes.position.needsUpdate = true;
      streamGeometry.current.attributes.diameter.needsUpdate = true;
    }

    fizz.update(uniforms.seconds.value, uniforms.drain.value);
    const { position, diameter, tint } = fizzGeometry.current.attributes;
    position.needsUpdate = diameter.needsUpdate = tint.needsUpdate = true;
  });

  // The glass is rotationally symmetric. Hit its continuous surface, not individual dots.
  function target(stem) {
    return {
      onPointerOver: () => { gl.domElement.style.cursor = 'pointer'; },
      onPointerOut: () => { gl.domElement.style.cursor = ''; },
      onClick(event) {
        event.stopPropagation();
        strike(group.current.worldToLocal(event.point.clone()), stem);
      },
    };
  }

  return (
    <group ref={group}>
      <Cloud data={glass} uniforms={uniforms} order={0} />
      <Cloud data={fizz} geometry={fizzGeometry} uniforms={uniforms} order={1} />
      {impact?.crack && (
        <Fragment key={impact.start}>
          <Cloud data={impact.crack} uniforms={uniforms} order={2} />
          <Cloud data={impact.stream} geometry={streamGeometry} uniforms={uniforms} order={3} />
        </Fragment>
      )}
      <mesh {...target(false)}>
        <latheGeometry args={[profile, 96]} />
        <meshBasicMaterial visible={false} side={DoubleSide} />
      </mesh>
      <mesh position={[0, -127, 0]} {...target(true)}>
        <cylinderGeometry args={[16, 16, 142, 16]} />
        <meshBasicMaterial visible={false} />
      </mesh>
      <mesh position={[0, -199, 0]} {...target(true)}>
        <cylinderGeometry args={[78, 78, 10, 48]} />
        <meshBasicMaterial visible={false} />
      </mesh>
    </group>
  );
}

export default function Spritz() {
  const container = useRef();
  const [visible, setVisible] = useState(false);
  const [impact, setImpact] = useState(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!impact) return;
    const timer = setTimeout(() => setImpact(null), reduced ? 850 : impact.stem ? 3100 : 3900);
    return () => clearTimeout(timer);
  }, [impact, reduced]);

  function strike(hit, stem) {
    if (impact?.stem) return;
    setImpact({ stem, hit, start: performance.now(), ...(stem ? {} : crackGlass(hit)) });
  }

  return (
    <div ref={container} className="orange-interaction absolute inset-0"
      role="button" tabIndex={0} aria-label="Crack the Spritz glass. Press B to break its stem."
      aria-keyshortcuts="Enter Space B"
      style={{ cursor: 'auto', background: 'radial-gradient(ellipse closest-side at 50% 44%, #ff5e0026, transparent)' }}
      onClick={event => {
        if (event.detail === 0) strike(new Vector3(38, 32, 108), false);
      }}
      onKeyDown={event => {
        if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          strike(new Vector3(38, 32, 108), false);
        } else if (event.key.toLowerCase() === 'b') {
          strike(new Vector3(0, -124, 0), true);
        }
      }}>
      <Canvas orthographic camera={{ position: [0, 0, 600], far: 1200 }}
        dpr={[1, 1.75]} frameloop={visible && !reduced ? 'always' : 'demand'}>
        <Cocktail reduced={reduced} impact={impact} strike={strike} />
      </Canvas>
    </div>
  );
}
