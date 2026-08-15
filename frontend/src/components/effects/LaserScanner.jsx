import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Volumetric laser mesh scanner for pharmacy holographic QR scan.
 */
export const LaserScanner = ({ scanning = false, success = false }) => {
  const mountRef = useRef(null);
  const scanningRef = useRef(scanning);
  const successRef = useRef(success);

  useEffect(() => {
    scanningRef.current = scanning;
  }, [scanning]);
  useEffect(() => {
    successRef.current = success;
  }, [success]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const w = mount.clientWidth || 300;
    const h = mount.clientHeight || 220;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 40);
    camera.position.set(0, 1.2, 5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // QR plate
    const plate = new THREE.Mesh(
      new THREE.PlaneGeometry(2.2, 2.2),
      new THREE.MeshBasicMaterial({
        color: 0x0f172a,
        transparent: true,
        opacity: 0.85,
      })
    );
    plate.position.y = 0.3;
    scene.add(plate);

    // Grid overlay on plate
    const gridHelper = new THREE.GridHelper(2, 12, 0x14b8a6, 0x134e4a);
    gridHelper.rotation.x = Math.PI / 2;
    gridHelper.position.y = 0.31;
    scene.add(gridHelper);

    // Laser plane
    const laserMat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const laser = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.04), laserMat);
    laser.position.set(0, 1.4, 0.35);
    scene.add(laser);

    // Corner brackets
    const bracketMat = new THREE.MeshBasicMaterial({ color: 0x2dd4bf });
    [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([bx, by]) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.04, 0.02), bracketMat);
      b.position.set(bx * 1.05, 0.3 + by * 1.05, 0.32);
      scene.add(b);
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.25, 0.02), bracketMat);
      b2.position.set(bx * 1.05, 0.3 + by * 1.05, 0.32);
      scene.add(b2);
    });

    // Success explosion particles
    const COUNT = 200;
    const expPos = new Float32Array(COUNT * 3);
    const expVel = [];
    for (let i = 0; i < COUNT; i++) {
      expPos[i * 3] = 0;
      expPos[i * 3 + 1] = 0.3;
      expPos[i * 3 + 2] = 0;
      expVel.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 0.25,
          Math.random() * 0.2,
          (Math.random() - 0.5) * 0.25
        )
      );
    }
    const expGeo = new THREE.BufferGeometry();
    expGeo.setAttribute('position', new THREE.BufferAttribute(expPos, 3));
    const expMat = new THREE.PointsMaterial({
      color: 0xfbbf24,
      size: 0.06,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const explosion = new THREE.Points(expGeo, expMat);
    scene.add(explosion);

    let boomT = -1;
    let frame = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (scanningRef.current) {
        laser.visible = true;
        const y = 1.4 - ((t * 1.2) % 2.2);
        laser.position.y = y;
        laserMat.opacity = 0.4 + Math.sin(t * 20) * 0.2;
      } else {
        laser.visible = false;
      }

      if (successRef.current && boomT < 0) {
        boomT = t;
        expMat.opacity = 1;
        for (let i = 0; i < COUNT; i++) {
          expPos[i * 3] = 0;
          expPos[i * 3 + 1] = 0.3;
          expPos[i * 3 + 2] = 0;
          expVel[i].set(
            (Math.random() - 0.5) * 0.3,
            Math.random() * 0.25,
            (Math.random() - 0.5) * 0.3
          );
        }
      }

      if (boomT >= 0) {
        const age = t - boomT;
        for (let i = 0; i < COUNT; i++) {
          expPos[i * 3] += expVel[i].x;
          expPos[i * 3 + 1] += expVel[i].y;
          expPos[i * 3 + 2] += expVel[i].z;
          expVel[i].y -= 0.004;
        }
        expGeo.attributes.position.needsUpdate = true;
        expMat.opacity = Math.max(0, 1 - age * 0.8);
        if (age > 1.4) {
          boomT = -1;
          successRef.current = false;
        }
      }

      plate.rotation.y = Math.sin(t * 0.5) * 0.08;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div className="laser-scanner" ref={mountRef} aria-hidden="true" />;
};
