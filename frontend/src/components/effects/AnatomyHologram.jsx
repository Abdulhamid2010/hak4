import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ORGAN_FOCUS = {
  heart: { pos: [0, 0.35, 0.35], color: 0xf43f5e, label: 'Yurak' },
  lungs: { pos: [0, 0.55, 0.2], color: 0x38bdf8, label: 'O\'pka' },
  head: { pos: [0, 1.15, 0.15], color: 0xa78bfa, label: 'Bosh' },
  eyes: { pos: [0, 1.2, 0.35], color: 0x2dd4bf, label: 'Ko\'z' },
  body: { pos: [0, 0.2, 0.2], color: 0xfbbf24, label: 'Tana' },
  lab: { pos: [0.4, 0.1, 0.4], color: 0xc084fc, label: 'Lab' },
};

/**
 * 3D rotating humanoid hologram with organ zoom + shockwave rings.
 */
export const AnatomyHologram = ({ organ = 'heart', active = true }) => {
  const mountRef = useRef(null);
  const organRef = useRef(organ);

  useEffect(() => {
    organRef.current = organ;
  }, [organ]);

  useEffect(() => {
    if (!active) return;
    const mount = mountRef.current;
    if (!mount) return;

    const w = mount.clientWidth || 280;
    const h = mount.clientHeight || 320;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 50);
    camera.position.set(0, 0.6, 4.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const light = new THREE.PointLight(0x67e8f9, 2, 20);
    light.position.set(2, 3, 4);
    scene.add(light);
    scene.add(new THREE.AmbientLight(0xffffff, 0.35));

    const bodyGroup = new THREE.Group();
    scene.add(bodyGroup);

    const hologramMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x0e7490,
      emissiveIntensity: 0.55,
      metalness: 0.4,
      roughness: 0.25,
      transparent: true,
      opacity: 0.55,
      wireframe: false,
    });

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x67e8f9,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });

    // Simplified humanoid
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.45, 0.9, 6, 12), hologramMat);
    torso.position.y = 0.2;
    bodyGroup.add(torso);
    bodyGroup.add(new THREE.Mesh(new THREE.CapsuleGeometry(0.46, 0.92, 4, 8), wireMat));

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 16), hologramMat.clone());
    head.position.y = 1.15;
    bodyGroup.add(head);

    const leftArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.55, 4, 8), hologramMat);
    leftArm.position.set(-0.65, 0.35, 0);
    leftArm.rotation.z = 0.35;
    bodyGroup.add(leftArm);

    const rightArm = leftArm.clone();
    rightArm.position.x = 0.65;
    rightArm.rotation.z = -0.35;
    bodyGroup.add(rightArm);

    const leftLeg = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.7, 4, 8), hologramMat);
    leftLeg.position.set(-0.22, -0.85, 0);
    bodyGroup.add(leftLeg);

    const rightLeg = leftLeg.clone();
    rightLeg.position.x = 0.22;
    bodyGroup.add(rightLeg);

    // Focus organ marker
    const focusGeo = new THREE.SphereGeometry(0.18, 16, 16);
    const focusMat = new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xf43f5e,
      emissiveIntensity: 1.2,
      transparent: true,
      opacity: 0.9,
    });
    const focus = new THREE.Mesh(focusGeo, focusMat);
    bodyGroup.add(focus);

    // Shockwave rings
    const rings = [];
    for (let i = 0; i < 3; i++) {
      const rg = new THREE.RingGeometry(0.25 + i * 0.15, 0.28 + i * 0.15, 32);
      const rm = new THREE.MeshBasicMaterial({
        color: 0xf43f5e,
        transparent: true,
        opacity: 0.5,
        side: THREE.DoubleSide,
      });
      const ring = new THREE.Mesh(rg, rm);
      ring.userData.phase = i * 0.4;
      bodyGroup.add(ring);
      rings.push(ring);
    }

    let frame = 0;
    const clock = new THREE.Clock();
    let camZ = 4.2;

    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      bodyGroup.rotation.y = t * 0.55;

      const key = organRef.current || 'heart';
      const cfg = ORGAN_FOCUS[key] || ORGAN_FOCUS.heart;
      focus.position.set(...cfg.pos);
      focusMat.color.setHex(cfg.color);
      focusMat.emissive.setHex(cfg.color);
      focus.scale.setScalar(1 + Math.sin(t * 4) * 0.15);

      rings.forEach((ring, i) => {
        const s = 1 + ((t * 1.5 + ring.userData.phase) % 2);
        ring.position.copy(focus.position);
        ring.scale.setScalar(s);
        ring.material.opacity = Math.max(0, 0.55 - s * 0.2);
        ring.material.color.setHex(cfg.color);
        ring.lookAt(camera.position);
      });

      // Smooth camera zoom toward organ
      const targetZ = 3.2;
      camZ += (targetZ - camZ) * 0.04;
      camera.position.z = camZ;
      camera.lookAt(focus.position.x * 0.3, focus.position.y * 0.5, 0);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, [active]);

  return (
    <div className="anatomy-holo" ref={mountRef}>
      <div className="anatomy-holo-scanline" />
      <span className="anatomy-holo-label">
        {ORGAN_FOCUS[organ]?.label || 'Organ'} • HOLOGRAM
      </span>
    </div>
  );
};

export const symptomToOrgan = (specialty) => {
  const map = {
    Kardiolog: 'heart',
    Terapevt: 'lungs',
    Pediatr: 'body',
    Nevropatolog: 'head',
    Oftalmolog: 'eyes',
    'Laboratoriya & Tahlil': 'lab',
  };
  return map[specialty] || 'heart';
};
