import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Audio-reactive particle sphere for Voice-to-Text clinical assistant.
 * Pass `analyser` (AnalyserNode) or `level` (0-1) for morphing amplitude.
 */
export const AudioReactiveSphere = ({ active = false, level = 0 }) => {
  const mountRef = useRef(null);
  const levelRef = useRef(level);

  useEffect(() => {
    levelRef.current = level;
  }, [level]);

  useEffect(() => {
    if (!active) return;
    const mount = mountRef.current;
    if (!mount) return;

    const w = mount.clientWidth || 220;
    const h = mount.clientHeight || 220;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 40);
    camera.position.z = 4.5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const COUNT = 1200;
    const positions = new Float32Array(COUNT * 3);
    const baseDirs = [];

    for (let i = 0; i < COUNT; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      const dir = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta),
        Math.sin(phi) * Math.sin(theta),
        Math.cos(phi)
      );
      baseDirs.push(dir);
      positions[i * 3] = dir.x;
      positions[i * 3 + 1] = dir.y;
      positions[i * 3 + 2] = dir.z;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: 0x34d399,
      size: 0.045,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const points = new THREE.Points(geo, mat);
    scene.add(points);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.55, 1),
      new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      })
    );
    scene.add(core);

    let frame = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const amp = 0.9 + levelRef.current * 1.4;

      const pos = geo.attributes.position.array;
      for (let i = 0; i < COUNT; i++) {
        const d = baseDirs[i];
        const wobble = 1 + Math.sin(t * 6 + i * 0.05) * 0.08 * (0.3 + levelRef.current);
        const r = amp * wobble;
        pos[i * 3] = d.x * r;
        pos[i * 3 + 1] = d.y * r;
        pos[i * 3 + 2] = d.z * r;
      }
      geo.attributes.position.needsUpdate = true;

      points.rotation.y = t * 0.4;
      points.rotation.x = Math.sin(t * 0.3) * 0.2;
      core.rotation.y = -t * 0.6;
      core.scale.setScalar(0.9 + levelRef.current * 0.5);

      const hue = 0.45 + levelRef.current * 0.15;
      mat.color.setHSL(hue, 0.9, 0.6);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div className="audio-sphere-wrap" ref={mountRef}>
      <span className="audio-sphere-caption">VOICE → CLINICAL TEXT</span>
    </div>
  );
};
