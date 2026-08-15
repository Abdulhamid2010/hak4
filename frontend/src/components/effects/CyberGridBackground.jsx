import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Global Three.js cyber-grid + depth fog + cursor gravity particles.
 * Mounted once at App root — persists across all roles/routes.
 */
export const CyberGridBackground = ({ intensity = 1 }) => {
  const mountRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const frameRef = useRef(0);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020617, 0.045);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.set(0, 4.2, 10);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // Soft ambient + dynamic cursor spotlight
    const ambient = new THREE.AmbientLight(0x0ea5e9, 0.35 * intensity);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(0x22d3ee, 1.4 * intensity, 40);
    keyLight.position.set(0, 8, 4);
    scene.add(keyLight);

    const cursorLight = new THREE.PointLight(0x34d399, 2.2 * intensity, 18);
    cursorLight.position.set(0, 2, 6);
    scene.add(cursorLight);

    // Infinite cyber grid floor
    const grid = new THREE.GridHelper(80, 80, 0x0ea5e9, 0x0f172a);
    grid.material.opacity = 0.35;
    grid.material.transparent = true;
    grid.position.y = -0.01;
    scene.add(grid);

    const grid2 = new THREE.GridHelper(80, 20, 0x14b8a6, 0x020617);
    grid2.material.opacity = 0.18;
    grid2.material.transparent = true;
    grid2.position.y = 0.02;
    scene.add(grid2);

    // Horizon glow plane
    const glowGeo = new THREE.PlaneGeometry(80, 20);
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0x0284c7,
      transparent: true,
      opacity: 0.08,
      side: THREE.DoubleSide,
    });
    const glow = new THREE.Mesh(glowGeo, glowMat);
    glow.rotation.x = -Math.PI / 2.4;
    glow.position.set(0, 0.5, -18);
    scene.add(glow);

    // Particle field with cursor gravity
    const COUNT = 900;
    const positions = new Float32Array(COUNT * 3);
    const velocities = new Float32Array(COUNT * 3);
    const base = new Float32Array(COUNT * 3);

    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3;
      base[i3] = (Math.random() - 0.5) * 50;
      base[i3 + 1] = Math.random() * 16 + 0.5;
      base[i3 + 2] = (Math.random() - 0.5) * 40 - 5;
      positions[i3] = base[i3];
      positions[i3 + 1] = base[i3 + 1];
      positions[i3 + 2] = base[i3 + 2];
      velocities[i3] = 0;
      velocities[i3 + 1] = 0;
      velocities[i3 + 2] = 0;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x67e8f9,
      size: 0.06,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Floating holographic rings
    const rings = [];
    for (let i = 0; i < 3; i++) {
      const ringGeo = new THREE.TorusGeometry(1.6 + i * 0.7, 0.015, 8, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: i === 1 ? 0x34d399 : 0x22d3ee,
        transparent: true,
        opacity: 0.22 - i * 0.04,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.set(-6 + i * 6, 3.5, -8);
      ring.rotation.x = Math.PI / 2.5;
      scene.add(ring);
      rings.push(ring);
    }

    const onPointer = (e) => {
      mouseRef.current.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.ty = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', onPointer);
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth mouse lerp (parallax inertia)
      mouseRef.current.x += (mouseRef.current.tx - mouseRef.current.x) * 0.06;
      mouseRef.current.y += (mouseRef.current.ty - mouseRef.current.y) * 0.06;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      camera.position.x = mx * 1.8;
      camera.position.y = 4.2 + my * 0.6;
      camera.lookAt(mx * 0.5, 2 + my * 0.3, 0);

      cursorLight.position.x = mx * 8;
      cursorLight.position.y = 2 + my * 4;
      cursorLight.position.z = 6;

      grid.position.z = (t * 0.35) % 1;
      grid2.position.z = (t * 0.15) % 2;

      // Cursor gravity on particles
      const pos = pGeo.attributes.position.array;
      const gx = mx * 12;
      const gy = 4 + my * 5;
      const gz = 2;

      for (let i = 0; i < COUNT; i++) {
        const i3 = i * 3;
        const dx = gx - pos[i3];
        const dy = gy - pos[i3 + 1];
        const dz = gz - pos[i3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz) + 0.001;
        const force = Math.min(0.035 / dist, 0.08);

        velocities[i3] += dx * force * 0.015;
        velocities[i3 + 1] += dy * force * 0.015;
        velocities[i3 + 2] += dz * force * 0.015;

        // Spring back to base
        velocities[i3] += (base[i3] - pos[i3]) * 0.002;
        velocities[i3 + 1] += (base[i3 + 1] - pos[i3 + 1]) * 0.002;
        velocities[i3 + 2] += (base[i3 + 2] - pos[i3 + 2]) * 0.002;

        velocities[i3] *= 0.94;
        velocities[i3 + 1] *= 0.94;
        velocities[i3 + 2] *= 0.94;

        pos[i3] += velocities[i3];
        pos[i3 + 1] += velocities[i3 + 1];
        pos[i3 + 2] += velocities[i3 + 2];
      }
      pGeo.attributes.position.needsUpdate = true;

      rings.forEach((ring, i) => {
        ring.rotation.z = t * (0.2 + i * 0.08);
        ring.position.y = 3.5 + Math.sin(t * 0.8 + i) * 0.25;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      pGeo.dispose();
      pMat.dispose();
      glowGeo.dispose();
      glowMat.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [intensity]);

  return (
    <div
      ref={mountRef}
      className="cyber-grid-bg"
      aria-hidden="true"
    />
  );
};
