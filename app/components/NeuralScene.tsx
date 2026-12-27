"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/* =========================================
   GENERATE NEURAL NETWORK NODES
========================================= */

function makeNodes(count: number, radius: number) {
  const positions = new Float32Array(count * 3);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let index = 0; index < count; index += 1) {
    const y = 1 - (index / (count - 1)) * 2;
    const ringRadius = Math.sqrt(1 - y * y);
    const angle = goldenAngle * index;

    positions[index * 3] =
      Math.cos(angle) * ringRadius * radius;

    positions[index * 3 + 1] = y * radius;

    positions[index * 3 + 2] =
      Math.sin(angle) * ringRadius * radius;
  }

  return positions;
}

/* =========================================
   GENERATE NETWORK CONNECTIONS
========================================= */

function makeConnections(nodes: Float32Array) {
  const connections: number[] = [];

  for (let first = 0; first < nodes.length / 3; first += 1) {
    for (
      let second = first + 1;
      second < nodes.length / 3;
      second += 1
    ) {
      const dx = nodes[first * 3] - nodes[second * 3];
      const dy = nodes[first * 3 + 1] - nodes[second * 3 + 1];
      const dz = nodes[first * 3 + 2] - nodes[second * 3 + 2];

      if (dx * dx + dy * dy + dz * dz < 0.34) {
        connections.push(
          nodes[first * 3],
          nodes[first * 3 + 1],
          nodes[first * 3 + 2],

          nodes[second * 3],
          nodes[second * 3 + 1],
          nodes[second * 3 + 2],
        );
      }
    }
  }

  return new Float32Array(connections);
}

/* =========================================
   ANIMATED NEURAL NETWORK
========================================= */

function NeuralNetwork({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const networkRef = useRef<THREE.Group>(null);

  const nodes = useMemo(() => makeNodes(92, 1.62), []);

  const connections = useMemo(
    () => makeConnections(nodes),
    [nodes],
  );

  const lineGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(connections, 3),
    );

    geometry.computeBoundingSphere();

    return geometry;
  }, [connections]);

  useEffect(() => {
    return () => lineGeometry.dispose();
  }, [lineGeometry]);

  useFrame((state, delta) => {
    const network = networkRef.current;

    if (!network) return;

    const damp = 1 - Math.exp(-delta * 2.2);

    const targetY = reducedMotion
      ? state.pointer.x * 0.16
      : state.pointer.x * 0.16 +
        state.clock.elapsedTime * 0.035;

    network.rotation.y = THREE.MathUtils.lerp(
      network.rotation.y,
      targetY,
      damp,
    );

    network.rotation.x = THREE.MathUtils.lerp(
      network.rotation.x,
      state.pointer.y * -0.12,
      damp,
    );
  });

  return (
    <group
      ref={networkRef}
      position={[0, 0, -0.5]}
      scale={1.28}
    >
      {/* Neural Connections */}

      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial
          color="#8f78ff"
          transparent
          opacity={0.19}
          depthWrite={false}
        />
      </lineSegments>

      {/* Neural Nodes */}

      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[nodes, 3]}
          />
        </bufferGeometry>

        <pointsMaterial
          color="#b9a5ff"
          size={0.035}
          sizeAttenuation
          transparent
          opacity={0.72}
          depthWrite={false}
        />
      </points>

      {/* Purple Orbital Ring */}

      <mesh rotation={[0.7, 0.2, 0.34]}>
        <torusGeometry args={[1.82, 0.006, 8, 180]} />

        <meshBasicMaterial
          color="#aa8cff"
          transparent
          opacity={0.23}
          depthWrite={false}
        />
      </mesh>

      {/* Cyan Orbital Ring */}

      <mesh rotation={[1.45, 0.65, -0.5]}>
        <torusGeometry args={[2.02, 0.005, 8, 180]} />

        <meshBasicMaterial
          color="#61d8e5"
          transparent
          opacity={0.18}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

/* =========================================
   MAIN NEURAL SCENE
========================================= */

export default function NeuralScene() {
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const update = () => {
      setIsMobile(
        window.matchMedia("(max-width: 720px)").matches,
      );

      setReducedMotion(motionPreference.matches);
    };

    update();

    window.addEventListener("resize", update);

    motionPreference.addEventListener("change", update);

    return () => {
      window.removeEventListener("resize", update);

      motionPreference.removeEventListener("change", update);
    };
  }, []);

  return (
    <Canvas
      camera={{
        position: [0, 0, 5.2],
        fov: 40,
      }}
      dpr={isMobile ? 1 : [1, 1.4]}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      }}
      fallback={
        <div
          className="webgl-fallback"
          aria-hidden="true"
        >
          <span />
        </div>
      }
      aria-hidden="true"
    >
      {/* ONLY NEURAL NETWORK */}
      <NeuralNetwork reducedMotion={reducedMotion} />
    </Canvas>
  );
}