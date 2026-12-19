import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createStarShape(outerRadius = 0.22, innerRadius = 0.095, points = 5) {
  const shape = new THREE.Shape();
  const step = Math.PI / points;
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = i * step - Math.PI / 2;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

// Procedural Warm Royal Studio Environment Map (makes 24K dark gold genuinely gleaming!)
function createRoyalStudioEnv(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0xfff9ea);

  const panelMats = [
    new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }),
    new THREE.MeshBasicMaterial({ color: 0xffe074, side: THREE.DoubleSide }),
    new THREE.MeshBasicMaterial({ color: 0xffc424, side: THREE.DoubleSide }),
    new THREE.MeshBasicMaterial({ color: 0xfff3cc, side: THREE.DoubleSide }),
  ];

  const panels = [
    [0, 6, 0, Math.PI / 2, 0, 12, 12, 0],
    [6, 2, 4, 0, -Math.PI / 3, 7, 7, 1],
    [-6, 2, 4, 0, Math.PI / 3, 7, 7, 2],
    [0, 1, -7, 0, 0, 10, 6, 3],
    [0, -5, 0, -Math.PI / 2, 0, 12, 12, 1],
  ];

  panels.forEach(([x, y, z, rx, ry, w, h, mIdx]) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), panelMats[mIdx]);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, 0);
    envScene.add(mesh);
  });

  const envRT = pmrem.fromScene(envScene, 0.04);

  envScene.traverse((obj) => {
    if (obj.geometry) obj.geometry.dispose();
    if (obj.material) obj.material.dispose();
  });
  pmrem.dispose();

  return envRT;
}

function createRoyalMaterials() {
  return {
    goldBright: new THREE.MeshStandardMaterial({
      color: 0xffd530,
      metalness: 0.92,
      roughness: 0.15,
      emissive: 0x5c3800,
      emissiveIntensity: 0.18,
      envMapIntensity: 1.5,
    }),
    goldWarm: new THREE.MeshStandardMaterial({
      color: 0xe8ab14,
      metalness: 0.86,
      roughness: 0.22,
      emissive: 0x452900,
      emissiveIntensity: 0.16,
      envMapIntensity: 1.35,
    }),
    // Deep, rich, gleaming Dark Royal Yellow-Gold for Castle Roofs
    castleRoofGold: new THREE.MeshStandardMaterial({
      color: 0xd99600,
      metalness: 0.95,
      roughness: 0.13,
      emissive: 0x633900,
      emissiveIntensity: 0.24,
      envMapIntensity: 1.75,
    }),
    // Realistic Sculpted Dark Royal Yellow-Gold Stone for Door Arch
    doorDarkGoldStone: new THREE.MeshStandardMaterial({
      color: 0xbf8006,
      metalness: 0.8,
      roughness: 0.3,
      emissive: 0x3d2200,
      emissiveIntensity: 0.17,
      envMapIntensity: 1.4,
    }),
    // Deep Royal Golden Panels for Door Leaves
    doorDarkGoldWood: new THREE.MeshStandardMaterial({
      color: 0xcf8e0a,
      metalness: 0.78,
      roughness: 0.32,
      emissive: 0x442700,
      emissiveIntensity: 0.18,
      envMapIntensity: 1.42,
    }),
    // Raised Dark-Gold Trim, Hinges, Studs & Knockers
    doorTrimGold: new THREE.MeshStandardMaterial({
      color: 0xeaa90c,
      metalness: 0.94,
      roughness: 0.14,
      emissive: 0x593400,
      emissiveIntensity: 0.22,
      envMapIntensity: 1.65,
    }),
    doorGrooveDark: new THREE.MeshStandardMaterial({
      color: 0x7a4a00,
      metalness: 0.65,
      roughness: 0.48,
    }),
    ivory: new THREE.MeshStandardMaterial({
      color: 0xfffcf4,
      metalness: 0.08,
      roughness: 0.32,
      envMapIntensity: 0.9,
    }),
    ivoryWarm: new THREE.MeshStandardMaterial({
      color: 0xf7ead1,
      metalness: 0.1,
      roughness: 0.42,
      envMapIntensity: 0.85,
    }),
    marbleFloor: new THREE.MeshStandardMaterial({
      color: 0xfff9ec,
      metalness: 0.18,
      roughness: 0.22,
      envMapIntensity: 1.05,
    }),
    sageBush: new THREE.MeshStandardMaterial({
      color: 0x8ea682,
      metalness: 0.04,
      roughness: 0.68,
    }),
    sageBushDark: new THREE.MeshStandardMaterial({
      color: 0x738c68,
      metalness: 0.04,
      roughness: 0.74,
    }),
    crimson: new THREE.MeshStandardMaterial({
      color: 0xb3142a,
      metalness: 0.34,
      roughness: 0.26,
      emissive: 0x3a040c,
      emissiveIntensity: 0.22,
      envMapIntensity: 1.2,
    }),
    glowPortal: new THREE.MeshBasicMaterial({
      color: 0xffeb8c,
      transparent: true,
      opacity: 0.96,
    }),
    // Richer, Glowing Golden Cat Coat
    catGolden: new THREE.MeshStandardMaterial({
      color: 0xf5b832,
      roughness: 0.42,
      metalness: 0.24,
      emissive: 0x523100,
      emissiveIntensity: 0.12,
      envMapIntensity: 1.15,
    }),
    catStripe: new THREE.MeshStandardMaterial({
      color: 0xb87008,
      roughness: 0.46,
      metalness: 0.22,
      emissive: 0x331b00,
      emissiveIntensity: 0.08,
    }),
    catCream: new THREE.MeshStandardMaterial({
      color: 0xfff6dc,
      roughness: 0.46,
      metalness: 0.06,
    }),
    catPink: new THREE.MeshStandardMaterial({
      color: 0xf4a3b4,
      roughness: 0.46,
      metalness: 0.05,
    }),
    eyeDark: new THREE.MeshStandardMaterial({
      color: 0x201008,
      roughness: 0.06,
      metalness: 0.4,
      envMapIntensity: 1.5,
    }),
    cakeFrosting: new THREE.MeshStandardMaterial({
      color: 0xfffefb,
      roughness: 0.28,
      metalness: 0.08,
      envMapIntensity: 0.95,
    }),
    cakeSponge: new THREE.MeshStandardMaterial({
      color: 0xf7d88b,
      roughness: 0.64,
      metalness: 0.02,
    }),
    silverBlade: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.96,
      roughness: 0.08,
      envMapIntensity: 1.6,
    }),
  };
}

function enableShadows(group) {
  group.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}

// ======================================================
// PROCEDURAL 3D PADLOCK & KEY (STAGE 3)
// ======================================================
function buildLockGroup(mats) {
  const group = new THREE.Group();

  const bodyShape = new THREE.Shape();
  const w = 0.78;
  const h = 0.7;
  const r = 0.14;
  bodyShape.moveTo(-w + r, -h);
  bodyShape.lineTo(w - r, -h);
  bodyShape.quadraticCurveTo(w, -h, w, -h + r);
  bodyShape.lineTo(w, h - r);
  bodyShape.quadraticCurveTo(w, h, w - r, h);
  bodyShape.lineTo(-w + r, h);
  bodyShape.quadraticCurveTo(-w, h, -w, h - r);
  bodyShape.lineTo(-w, -h + r);
  bodyShape.quadraticCurveTo(-w, -h, -w + r, -h);

  const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
    depth: 0.46,
    bevelEnabled: true,
    bevelThickness: 0.07,
    bevelSize: 0.06,
    bevelSegments: 4,
  });
  bodyGeo.center();

  const body = new THREE.Mesh(bodyGeo, mats.goldWarm);
  body.position.y = -0.25;
  group.add(body);

  const trimRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.5, 0.04, 14, 36),
    mats.goldBright
  );
  trimRing.position.set(0, -0.25, 0.3);
  group.add(trimRing);

  const ruby = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.09, 0),
    mats.crimson
  );
  ruby.position.set(0, 0.12, 0.32);
  group.add(ruby);

  const holeDark = new THREE.MeshStandardMaterial({
    color: 0x301b00,
    roughness: 0.85,
  });
  const keyholeCircle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 0.08, 24),
    holeDark
  );
  keyholeCircle.rotation.x = Math.PI / 2;
  keyholeCircle.position.set(0, -0.17, 0.28);
  group.add(keyholeCircle);

  const keyholeSlot = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 0.34, 0.08),
    holeDark
  );
  keyholeSlot.position.set(0, -0.37, 0.28);
  group.add(keyholeSlot);

  const shackleGroup = new THREE.Group();
  shackleGroup.position.set(-0.46, 0.42, 0);

  const shackleArc = new THREE.Mesh(
    new THREE.TorusGeometry(0.46, 0.115, 18, 40, Math.PI),
    mats.goldBright
  );
  shackleArc.position.set(0.46, 0.46, 0);
  shackleGroup.add(shackleArc);

  const leftLeg = new THREE.Mesh(
    new THREE.CylinderGeometry(0.115, 0.115, 0.56, 20),
    mats.goldBright
  );
  leftLeg.position.set(0, 0.22, 0);
  shackleGroup.add(leftLeg);

  const rightLeg = new THREE.Mesh(
    new THREE.CylinderGeometry(0.115, 0.115, 0.44, 20),
    mats.goldBright
  );
  rightLeg.position.set(0.92, 0.26, 0);
  shackleGroup.add(rightLeg);

  group.add(shackleGroup);

  const keyGroup = new THREE.Group();
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 1.28, 18),
    mats.goldBright
  );
  shaft.rotation.x = Math.PI / 2;
  shaft.position.z = 0.62;
  keyGroup.add(shaft);

  const bow = new THREE.Mesh(
    new THREE.TorusGeometry(0.28, 0.062, 16, 32),
    mats.goldBright
  );
  bow.position.z = 1.42;
  keyGroup.add(bow);

  const bowInner = new THREE.Mesh(
    new THREE.TorusGeometry(0.14, 0.036, 12, 24),
    mats.goldWarm
  );
  bowInner.position.z = 1.42;
  keyGroup.add(bowInner);

  const keyGem = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.075, 0),
    mats.crimson
  );
  keyGem.position.z = 1.42;
  keyGroup.add(keyGem);

  const tooth1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.23, 0.12),
    mats.goldBright
  );
  tooth1.position.set(0, -0.11, 0.14);
  keyGroup.add(tooth1);

  const tooth2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.16, 0.1),
    mats.goldBright
  );
  tooth2.position.set(0, -0.08, 0.33);
  keyGroup.add(tooth2);

  keyGroup.position.set(1.5, -0.17, 1.5);
  group.add(keyGroup);

  const sparkles = [];
  const sparkGeo = new THREE.OctahedronGeometry(0.095, 0);
  for (let i = 0; i < 48; i++) {
    const m = new THREE.Mesh(
      sparkGeo,
      i % 3 === 0 ? mats.crimson : mats.goldBright
    );
    m.visible = false;
    const angle = Math.random() * Math.PI * 2;
    const elev = (Math.random() - 0.3) * Math.PI;
    const speed = 1.6 + Math.random() * 2.8;
    m.userData = {
      vx: Math.cos(angle) * Math.cos(elev) * speed,
      vy: Math.sin(elev) * speed + 0.9,
      vz: Math.sin(angle) * Math.cos(elev) * speed,
    };
    group.add(m);
    sparkles.push(m);
  }

  enableShadows(group);
  group.userData = { shackleGroup, keyGroup, sparkles };
  return group;
}

// ======================================================
// PROCEDURAL 3D FAIRY-TALE CASTLE (WHITE BASE + DARK SHINING GOLD TOPS)
// ======================================================
function buildCastleGroup(mats, isGrand2027 = false) {
  const castle = new THREE.Group();
  const scaleBoost = isGrand2027 ? 1.1 : 1.0;

  // Reflective Royal Marble-Ivory Courtyard Floor
  const courtyard = new THREE.Mesh(
    new THREE.CylinderGeometry(8.5, 8.8, 0.16, 48),
    mats.marbleFloor
  );
  courtyard.position.set(0, -0.18, 2.2);
  courtyard.receiveShadow = true;
  castle.add(courtyard);

  const addTower = (
    x,
    z,
    radius,
    height,
    roofHeight,
    hasFlag = true,
    isMainSpire = false
  ) => {
    const tower = new THREE.Group();

    // Pure Royal White/Ivory Lower Tower Walls
    const cyl = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.94, radius, height, 28),
      mats.ivory
    );
    cyl.position.y = height / 2;
    tower.add(cyl);

    // Dark Shining Gold ornamental ring mid-tower
    const midBand = new THREE.Mesh(
      new THREE.TorusGeometry(radius * 0.98, 0.036, 12, 28),
      mats.castleRoofGold
    );
    midBand.rotation.x = Math.PI / 2;
    midBand.position.y = height * 0.56;
    tower.add(midBand);

    // Upper white turret balcony ring
    const ring = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 1.14, radius * 1.04, 0.24, 28),
      mats.ivoryWarm
    );
    ring.position.y = height - 0.08;
    tower.add(ring);

    // Rich Dark Shining Gold Eave Collar
    const collar = new THREE.Mesh(
      new THREE.TorusGeometry(radius * 1.12, 0.06, 14, 30),
      mats.castleRoofGold
    );
    collar.rotation.x = Math.PI / 2;
    collar.position.y = height + 0.05;
    tower.add(collar);

    // Deep, Dark Shining Royal Yellow-Gold Conical Roof
    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(radius * 1.22, roofHeight, 32),
      mats.castleRoofGold
    );
    roof.position.y = height + roofHeight / 2;
    tower.add(roof);

    // Subtle shining gold decorative crown rings on taller roofs
    if (isMainSpire) {
      const roofRing = new THREE.Mesh(
        new THREE.TorusGeometry(radius * 0.65, 0.035, 10, 28),
        mats.doorTrimGold
      );
      roofRing.rotation.x = Math.PI / 2;
      roofRing.position.y = height + roofHeight * 0.45;
      tower.add(roofRing);
    }

    // Gleaming Dark-Gold Finial Orb + Flag
    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(0.075, 14, 14),
      mats.castleRoofGold
    );
    orb.position.y = height + roofHeight + 0.03;
    tower.add(orb);

    if (hasFlag) {
      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.02, 0.02, 0.6, 10),
        mats.castleRoofGold
      );
      pole.position.y = height + roofHeight + 0.3;
      tower.add(pole);

      const flag = new THREE.Mesh(
        new THREE.ConeGeometry(0.12, 0.38, 4),
        isGrand2027 ? mats.crimson : mats.castleRoofGold
      );
      flag.rotation.z = -Math.PI / 2;
      flag.position.set(0.19, height + roofHeight + 0.48, 0);
      tower.add(flag);
    }

    // Glowing arched window
    const win = new THREE.Mesh(
      new THREE.BoxGeometry(radius * 0.38, 0.34, 0.08),
      mats.glowPortal
    );
    win.position.set(0, height * 0.68, radius * 0.96);
    tower.add(win);

    tower.position.set(x, 0, z);
    castle.add(tower);
  };

  // White stepped royal plinth with shining dark-gold trim
  const base1 = new THREE.Mesh(
    new THREE.CylinderGeometry(3.45, 3.68, 0.2, 40),
    mats.ivoryWarm
  );
  base1.position.y = -0.08;
  castle.add(base1);

  const baseTrim = new THREE.Mesh(
    new THREE.TorusGeometry(3.52, 0.05, 12, 48),
    mats.castleRoofGold
  );
  baseTrim.rotation.x = Math.PI / 2;
  baseTrim.position.y = 0.02;
  castle.add(baseTrim);

  // Fairy-tale spires (white lower walls, dark shining yellow-gold roofs)
  addTower(0, -0.5, 0.56, 3.2 * scaleBoost, 1.85 * scaleBoost, true, true);
  addTower(-1.14, -0.35, 0.45, 2.4 * scaleBoost, 1.42 * scaleBoost, true, true);
  addTower(1.14, -0.35, 0.45, 2.5 * scaleBoost, 1.46 * scaleBoost, true, true);
  addTower(-1.85, 0.22, 0.39, 1.6 * scaleBoost, 1.12 * scaleBoost, true, false);
  addTower(1.85, 0.22, 0.39, 1.6 * scaleBoost, 1.12 * scaleBoost, true, false);
  addTower(
    -0.62,
    0.2,
    0.33,
    1.95 * scaleBoost,
    1.02 * scaleBoost,
    false,
    false
  );
  addTower(0.62, 0.2, 0.33, 1.95 * scaleBoost, 1.02 * scaleBoost, false, false);

  // White front gatehouse wall + dark shining gold balcony rail & dome roof
  const gateWall = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 1.58, 0.98),
    mats.ivory
  );
  gateWall.position.set(0, 0.79, 0.48);
  castle.add(gateWall);

  const balconyTrim = new THREE.Mesh(
    new THREE.BoxGeometry(2.34, 0.1, 1.08),
    mats.castleRoofGold
  );
  balconyTrim.position.set(0, 1.58, 0.48);
  castle.add(balconyTrim);

  const gateRoof = new THREE.Mesh(
    new THREE.ConeGeometry(0.68, 1.04, 28),
    mats.castleRoofGold
  );
  gateRoof.position.set(0, 2.1, 0.48);
  castle.add(gateRoof);

  // Glowing golden arched entrance
  const archFrame = new THREE.Mesh(
    new THREE.TorusGeometry(0.47, 0.09, 14, 28, Math.PI),
    mats.castleRoofGold
  );
  archFrame.position.set(0, 0.62, 0.98);
  castle.add(archFrame);

  const portalRect = new THREE.Mesh(
    new THREE.PlaneGeometry(0.86, 0.72),
    mats.glowPortal
  );
  portalRect.position.set(0, 0.36, 0.99);
  castle.add(portalRect);

  const portalCircle = new THREE.Mesh(
    new THREE.CircleGeometry(0.43, 28, 0, Math.PI),
    mats.glowPortal
  );
  portalCircle.position.set(0, 0.69, 0.99);
  castle.add(portalCircle);

  // Sage-green bushes
  const bushCoords = [
    [-2.24, 0.35, 0.75, 0.49],
    [-1.8, 0.25, 0.98, 0.37],
    [-2.48, 0.22, 0.42, 0.35],
    [2.24, 0.35, 0.75, 0.49],
    [1.8, 0.25, 0.98, 0.37],
    [2.48, 0.22, 0.42, 0.35],
  ];
  bushCoords.forEach(([bx, by, bz, r], i) => {
    const bush = new THREE.Mesh(
      new THREE.SphereGeometry(r, 18, 16),
      i % 2 === 0 ? mats.sageBush : mats.sageBushDark
    );
    bush.scale.set(1.15, 0.85, 1.0);
    bush.position.set(bx, by, bz);
    castle.add(bush);
  });

  // Royal path lined with gleaming dark-gold curbs
  const path = new THREE.Mesh(
    new THREE.BoxGeometry(1.38, 0.06, 9.6),
    isGrand2027 ? mats.crimson : mats.castleRoofGold
  );
  path.position.set(0, -0.02, 5.6);
  castle.add(path);

  const leftCurb = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 0.11, 9.6),
    mats.doorTrimGold
  );
  leftCurb.position.set(-0.73, 0.02, 5.6);
  castle.add(leftCurb);

  const rightCurb = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 0.11, 9.6),
    mats.doorTrimGold
  );
  rightCurb.position.set(0.73, 0.02, 5.6);
  castle.add(rightCurb);

  for (let z = 2.0; z <= 8.0; z += 2.0) {
    [-0.95, 0.95].forEach((lx) => {
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.042, 0.56, 12),
        mats.castleRoofGold
      );
      post.position.set(lx, 0.28, z);
      castle.add(post);

      const lamp = new THREE.Mesh(
        new THREE.SphereGeometry(0.085, 12, 12),
        mats.glowPortal
      );
      lamp.position.set(lx, 0.6, z);
      castle.add(lamp);
    });
  }

  enableShadows(castle);
  return castle;
}

// ======================================================
// PROCEDURAL 3D CUTE ROYAL GOLDEN CAT WITH CROWN
// ======================================================
function buildCrownedCat(mats) {
  const cat = new THREE.Group();

  // Glowing Golden Body
  const body = new THREE.Mesh(
    new THREE.SphereGeometry(0.39, 24, 20),
    mats.catGolden
  );
  body.scale.set(0.96, 1.08, 1.05);
  body.position.y = 0.44;
  cat.add(body);

  // Soft golden-cream chest
  const chest = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 20, 18),
    mats.catCream
  );
  chest.scale.set(0.82, 0.95, 0.55);
  chest.position.set(0, 0.43, 0.25);
  cat.add(chest);

  // Cute golden tabby stripes on sides of body
  [-1, 1].forEach((side) => {
    [0.34, 0.5].forEach((sy) => {
      const bodyStripe = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.06, 0.24),
        mats.catStripe
      );
      bodyStripe.position.set(side * 0.35, sy, -0.02);
      cat.add(bodyStripe);
    });
  });

  // Royal Crimson Collar + Sparkling 24K Gold Bell
  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.24, 0.034, 12, 24),
    mats.crimson
  );
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0.72, 0.06);
  cat.add(collar);

  const bell = new THREE.Mesh(
    new THREE.SphereGeometry(0.06, 14, 14),
    mats.castleRoofGold
  );
  bell.position.set(0, 0.68, 0.3);
  cat.add(bell);

  // Head group
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.99, 0.08);

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.43, 28, 24),
    mats.catGolden
  );
  head.scale.set(1.08, 0.96, 0.98);
  headGroup.add(head);

  // Soft warm golden-cream muzzle
  const muzzle = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 20, 18),
    mats.catCream
  );
  muzzle.scale.set(1.15, 0.85, 0.7);
  muzzle.position.set(0, -0.08, 0.27);
  headGroup.add(muzzle);

  // Forehead golden-bronze tabby stripes
  for (let i = -1; i <= 1; i++) {
    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(0.055, 0.16, 0.04),
      mats.catStripe
    );
    stripe.position.set(i * 0.1, 0.25, 0.36);
    stripe.rotation.z = i * -0.18;
    headGroup.add(stripe);
  }

  // Cute cheek tabby marks
  [-1, 1].forEach((side) => {
    const cheekMark = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.038, 0.04),
      mats.catStripe
    );
    cheekMark.position.set(side * 0.34, -0.03, 0.26);
    cheekMark.rotation.y = side * -0.4;
    headGroup.add(cheekMark);
  });

  // Big Sparkling Eyes with dual catchlights
  [-0.17, 0.17].forEach((ex) => {
    const eye = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 18, 18),
      mats.eyeDark
    );
    eye.position.set(ex, 0.03, 0.36);
    headGroup.add(eye);

    const glint = new THREE.Mesh(
      new THREE.SphereGeometry(0.03, 12, 12),
      mats.catCream
    );
    glint.position.set(ex + 0.026, 0.062, 0.438);
    headGroup.add(glint);

    const miniGlint = new THREE.Mesh(
      new THREE.SphereGeometry(0.015, 8, 8),
      mats.catCream
    );
    miniGlint.position.set(ex - 0.025, -0.01, 0.438);
    headGroup.add(miniGlint);
  });

  // Cute pink nose
  const nose = new THREE.Mesh(
    new THREE.SphereGeometry(0.04, 12, 12),
    mats.catPink
  );
  nose.scale.set(1.2, 0.8, 0.8);
  nose.position.set(0, -0.04, 0.44);
  headGroup.add(nose);

  // Pointed Golden Ears
  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(
      new THREE.ConeGeometry(0.155, 0.29, 16),
      mats.catGolden
    );
    ear.position.set(side * 0.3, 0.34, 0.02);
    ear.rotation.z = side * -0.32;
    headGroup.add(ear);

    const earInner = new THREE.Mesh(
      new THREE.ConeGeometry(0.088, 0.18, 12),
      mats.catPink
    );
    earInner.position.set(side * 0.29, 0.33, 0.085);
    earInner.rotation.z = side * -0.32;
    headGroup.add(earInner);
  });

  // Shining Royal 24K Golden Crown with Crimson Rubies
  const crown = new THREE.Group();
  crown.position.set(0, 0.4, 0.02);
  const crownBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.205, 0.17, 0.14, 24),
    mats.castleRoofGold
  );
  crown.add(crownBand);

  const crownRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.175, 0.025, 10, 24),
    mats.doorTrimGold
  );
  crownRim.rotation.x = Math.PI / 2;
  crownRim.position.y = -0.06;
  crown.add(crownRim);

  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2;
    const spike = new THREE.Mesh(
      new THREE.ConeGeometry(0.058, 0.175, 10),
      mats.castleRoofGold
    );
    spike.position.set(Math.sin(angle) * 0.16, 0.14, Math.cos(angle) * 0.16);
    crown.add(spike);

    const pearl = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.035, 0),
      mats.crimson
    );
    pearl.position.set(Math.sin(angle) * 0.16, 0.235, Math.cos(angle) * 0.16);
    crown.add(pearl);
  }
  headGroup.add(crown);
  cat.add(headGroup);

  // Golden Paws with soft cream mittens
  const leftPaw = new THREE.Group();
  leftPaw.position.set(-0.18, 0.32, 0.24);
  const lpLeg = new THREE.Mesh(
    new THREE.CylinderGeometry(0.072, 0.072, 0.3, 14),
    mats.catGolden
  );
  lpLeg.position.y = -0.14;
  leftPaw.add(lpLeg);
  const lpFoot = new THREE.Mesh(
    new THREE.SphereGeometry(0.088, 14, 14),
    mats.catCream
  );
  lpFoot.position.set(0, -0.27, 0.03);
  leftPaw.add(lpFoot);
  cat.add(leftPaw);

  const rightPaw = new THREE.Group();
  rightPaw.position.set(0.18, 0.32, 0.24);
  const rpLeg = new THREE.Mesh(
    new THREE.CylinderGeometry(0.072, 0.072, 0.3, 14),
    mats.catGolden
  );
  rpLeg.position.y = -0.14;
  rightPaw.add(rpLeg);
  const rpFoot = new THREE.Mesh(
    new THREE.SphereGeometry(0.088, 14, 14),
    mats.catCream
  );
  rpFoot.position.set(0, -0.27, 0.03);
  rightPaw.add(rpFoot);
  cat.add(rightPaw);

  [-0.22, 0.22].forEach((bx) => {
    const backFoot = new THREE.Mesh(
      new THREE.SphereGeometry(0.1, 14, 14),
      mats.catCream
    );
    backFoot.position.set(bx, 0.1, -0.16);
    cat.add(backFoot);
  });

  // Wagging Golden Striped Tail
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0.24, -0.34);
  const tailSeg1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.052, 0.062, 0.46, 14),
    mats.catGolden
  );
  tailSeg1.rotation.x = -0.7;
  tailSeg1.position.set(0, 0.14, -0.18);
  tailPivot.add(tailSeg1);
  const tailStripe = new THREE.Mesh(
    new THREE.TorusGeometry(0.055, 0.018, 8, 16),
    mats.catStripe
  );
  tailStripe.position.set(0, 0.22, -0.26);
  tailPivot.add(tailStripe);
  const tailTip = new THREE.Mesh(
    new THREE.SphereGeometry(0.065, 12, 12),
    mats.catCream
  );
  tailTip.position.set(0, 0.32, -0.36);
  tailPivot.add(tailTip);
  cat.add(tailPivot);

  enableShadows(cat);
  cat.userData = { headGroup, leftPaw, rightPaw, tailPivot };
  return cat;
}

// ======================================================
// ULTRA-3D REALISTIC DARK ROYAL YELLOW-GOLD STONE-ARCH DOUBLE DOOR
// ======================================================
function buildGoldenDoorGroup(mats) {
  const doorRoot = new THREE.Group();

  // Helper: Beveled 3D Carved Stone Block
  const makeCarvedStone = (bw, bh, bd) => {
    const s = new THREE.Shape();
    const hw = bw / 2;
    const hh = bh / 2;
    const cr = 0.06;
    s.moveTo(-hw + cr, -hh);
    s.lineTo(hw - cr, -hh);
    s.quadraticCurveTo(hw, -hh, hw, -hh + cr);
    s.lineTo(hw, hh - cr);
    s.quadraticCurveTo(hw, hh, hw - cr, hh);
    s.lineTo(-hw + cr, hh);
    s.quadraticCurveTo(-hw, hh, -hw, hh - cr);
    s.lineTo(-hw, -hh + cr);
    s.quadraticCurveTo(-hw, -hh, -hw + cr, -hh);

    const geo = new THREE.ExtrudeGeometry(s, {
      depth: bd,
      bevelEnabled: true,
      bevelThickness: 0.065,
      bevelSize: 0.045,
      bevelSegments: 3,
    });
    geo.center();
    return new THREE.Mesh(geo, mats.doorDarkGoldStone);
  };

  // Stepped Royal Marble & Dark-Gold Threshold Base
  const stepBase = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 0.18, 1.55),
    mats.marbleFloor
  );
  stepBase.position.set(0, -1.56, 0.22);
  doorRoot.add(stepBase);

  const stepTrim = new THREE.Mesh(
    new THREE.BoxGeometry(3.86, 0.06, 1.6),
    mats.castleRoofGold
  );
  stepTrim.position.set(0, -1.46, 0.22);
  doorRoot.add(stepTrim);

  // Radiant golden light flooding from behind the door
  const lightPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(2.38, 3.05),
    mats.glowPortal
  );
  lightPlane.position.set(0, 0, -0.32);
  doorRoot.add(lightPlane);

  // Deep Inner Recessed Stone Arch Surround (creates true 3D doorway depth)
  const innerArchMoulding = new THREE.Mesh(
    new THREE.TorusGeometry(1.13, 0.09, 14, 32, Math.PI),
    mats.doorTrimGold
  );
  innerArchMoulding.position.set(0, 0.62, 0.18);
  doorRoot.add(innerArchMoulding);

  [-1.13, 1.13].forEach((px) => {
    const innerJamb = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 2.1, 0.56),
      mats.doorGrooveDark
    );
    innerJamb.position.set(px, -0.43, 0.02);
    doorRoot.add(innerJamb);
  });

  // Heavy Sculpted 3D Carved Golden Stone Pillar Blocks (Left & Right)
  for (let i = 0; i < 5; i++) {
    const y = -1.25 + i * 0.46;
    const zJitter = i % 2 === 0 ? 0.05 : 0.01;

    const leftStone = makeCarvedStone(0.42, 0.39, 0.56);
    leftStone.position.set(-1.38, y, zJitter);
    doorRoot.add(leftStone);

    const rightStone = makeCarvedStone(0.42, 0.39, 0.56);
    rightStone.position.set(1.38, y, zJitter);
    doorRoot.add(rightStone);
  }

  // Heavy 3D Carved Golden Stone Arch Voussoirs (Semicircular Crown)
  const archBlocks = 9;
  for (let i = 0; i < archBlocks; i++) {
    const t = i / (archBlocks - 1);
    const angle = Math.PI - t * Math.PI;
    const isKeystone = i === 4;
    const r = isKeystone ? 1.42 : 1.38;
    const block = makeCarvedStone(
      isKeystone ? 0.54 : 0.47,
      isKeystone ? 0.48 : 0.41,
      isKeystone ? 0.66 : 0.58
    );
    block.position.set(
      Math.cos(angle) * r,
      0.62 + Math.sin(angle) * r,
      isKeystone ? 0.08 : 0.03
    );
    block.rotation.z = angle - Math.PI / 2;
    doorRoot.add(block);
  }

  // Ornate Keystone Royal Crest Gem on top of arch
  const keystoneFrame = new THREE.Mesh(
    new THREE.TorusGeometry(0.15, 0.035, 12, 24),
    mats.doorTrimGold
  );
  keystoneFrame.position.set(0, 2.04, 0.44);
  doorRoot.add(keystoneFrame);

  const keystoneGem = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.13, 0),
    mats.crimson
  );
  keystoneGem.position.set(0, 2.04, 0.45);
  doorRoot.add(keystoneGem);

  // Realistic 3D Door Panels with Recessed Plank Grooves, Raised Borders, Studs, Ornate Hinges & Ring Knockers
  const makeDoorPanel = (isLeft) => {
    const dir = isLeft ? 1 : -1;
    const pivot = new THREE.Group();
    pivot.position.set(isLeft ? -1.1 : 1.1, -1.46, 0.06);

    const shape = new THREE.Shape();
    if (isLeft) {
      shape.moveTo(0, 0);
      shape.lineTo(1.08, 0);
      shape.lineTo(1.08, 3.16);
      shape.absarc(1.1, 2.08, 1.1, Math.PI / 2, Math.PI, false);
      shape.lineTo(0, 0);
    } else {
      shape.moveTo(0, 0);
      shape.lineTo(-1.08, 0);
      shape.lineTo(-1.08, 3.16);
      shape.absarc(-1.1, 2.08, 1.1, Math.PI / 2, 0, true);
      shape.lineTo(0, 0);
    }

    const panelGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 3,
    });

    const panel = new THREE.Mesh(panelGeo, mats.doorDarkGoldWood);
    panel.position.z = -0.09;
    pivot.add(panel);

    // 3D Vertical Plank Grooves (realistic carved wooden-gold door depth)
    [0.26, 0.52, 0.78].forEach((offsetX, idx) => {
      const grooveH = idx === 0 ? 2.48 : idx === 1 ? 2.86 : 3.06;
      const groove = new THREE.Mesh(
        new THREE.BoxGeometry(0.028, grooveH, 0.04),
        mats.doorGrooveDark
      );
      groove.position.set(dir * offsetX, grooveH / 2 + 0.08, 0.105);
      pivot.add(groove);
    });

    // Raised 3D Golden Center Meeting Stile & Bottom Rail
    const centerBar = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 3.14, 0.07),
      mats.doorTrimGold
    );
    centerBar.position.set(dir * 1.0, 1.57, 0.115);
    pivot.add(centerBar);

    const bottomRail = new THREE.Mesh(
      new THREE.BoxGeometry(1.06, 0.14, 0.07),
      mats.doorTrimGold
    );
    bottomRail.position.set(dir * 0.53, 0.09, 0.115);
    pivot.add(bottomRail);

    // 3D Golden Studs / Rivets along Center Stile & Bottom Rail
    const studGeo = new THREE.SphereGeometry(0.036, 12, 10);
    for (let s = 0; s < 10; s++) {
      const stud = new THREE.Mesh(studGeo, mats.castleRoofGold);
      stud.scale.set(1, 1, 0.65);
      stud.position.set(dir * 1.0, 0.28 + s * 0.29, 0.155);
      pivot.add(stud);
    }
    for (let s = 0; s < 4; s++) {
      const bStud = new THREE.Mesh(studGeo, mats.castleRoofGold);
      bStud.scale.set(1, 1, 0.65);
      bStud.position.set(dir * (0.16 + s * 0.24), 0.09, 0.155);
      pivot.add(bStud);
    }

    // Ornate 3D Royal Strap Hinges with Fleur-de-lis Cross Prongs
    [0.64, 1.92].forEach((hy) => {
      const hingeGroup = new THREE.Group();
      hingeGroup.position.set(0, hy, 0.125);

      const strap = new THREE.Mesh(
        new THREE.BoxGeometry(0.66, 0.11, 0.065),
        mats.doorTrimGold
      );
      strap.position.x = dir * 0.33;
      hingeGroup.add(strap);

      // Decorative curved cross-bar & spear tip
      const crossProng = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.34, 0.06),
        mats.doorTrimGold
      );
      crossProng.position.x = dir * 0.38;
      hingeGroup.add(crossProng);

      const tipDiamond = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.09, 0),
        mats.castleRoofGold
      );
      tipDiamond.scale.set(1.2, 0.9, 0.55);
      tipDiamond.position.x = dir * 0.68;
      hingeGroup.add(tipDiamond);

      [0.14, 0.38, 0.56].forEach((bx) => {
        const bolt = new THREE.Mesh(studGeo, mats.goldBright);
        bolt.position.set(dir * bx, 0, 0.038);
        hingeGroup.add(bolt);
      });

      pivot.add(hingeGroup);
    });

    // Heavy Realistic 3D Rosette + Ring Knockers
    const knockerX = dir * 0.66;
    const rosette = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.16, 0.07, 22),
      mats.doorTrimGold
    );
    rosette.rotation.x = Math.PI / 2;
    rosette.position.set(knockerX, 1.4, 0.13);
    pivot.add(rosette);

    const bossCenter = new THREE.Mesh(
      new THREE.SphereGeometry(0.075, 14, 14),
      mats.castleRoofGold
    );
    bossCenter.position.set(knockerX, 1.4, 0.175);
    pivot.add(bossCenter);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.19, 0.044, 16, 30),
      mats.doorTrimGold
    );
    ring.position.set(knockerX, 1.22, 0.21);
    ring.rotation.x = 0.12;
    pivot.add(ring);

    return pivot;
  };

  const leftPivot = makeDoorPanel(true);
  const rightPivot = makeDoorPanel(false);
  doorRoot.add(leftPivot);
  doorRoot.add(rightPivot);

  enableShadows(doorRoot);
  doorRoot.userData = { leftPivot, rightPivot, lightPlane };
  return doorRoot;
}

// ======================================================
// PROCEDURAL 3D WHITE & GOLD TWO-TIER NEW YEAR CAKE (STAGE 10)
// ======================================================
function buildCakeGroup(mats) {
  const cakeRoot = new THREE.Group();

  const plate = new THREE.Mesh(
    new THREE.CylinderGeometry(1.62, 1.5, 0.13, 44),
    mats.goldBright
  );
  plate.position.y = -0.75;
  cakeRoot.add(plate);

  const plateRim = new THREE.Mesh(
    new THREE.TorusGeometry(1.56, 0.045, 12, 44),
    mats.goldBright
  );
  plateRim.rotation.x = Math.PI / 2;
  plateRim.position.y = -0.68;
  cakeRoot.add(plateRim);

  const standStem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.58, 0.46, 28),
    mats.goldWarm
  );
  standStem.position.y = -1.0;
  cakeRoot.add(standStem);

  const sliceAngle = Math.PI / 4.5;
  const mainThetaStart = sliceAngle / 2;
  const mainThetaLen = Math.PI * 2 - sliceAngle;

  const bottomTier = new THREE.Mesh(
    new THREE.CylinderGeometry(
      1.22,
      1.24,
      0.78,
      40,
      1,
      false,
      mainThetaStart,
      mainThetaLen
    ),
    mats.cakeFrosting
  );
  bottomTier.position.y = -0.3;
  cakeRoot.add(bottomTier);

  const bottomRibbon = new THREE.Mesh(
    new THREE.CylinderGeometry(
      1.258,
      1.262,
      0.15,
      40,
      1,
      true,
      mainThetaStart,
      mainThetaLen
    ),
    mats.crimson
  );
  bottomRibbon.position.y = -0.58;
  cakeRoot.add(bottomRibbon);

  const topTier = new THREE.Mesh(
    new THREE.CylinderGeometry(
      0.84,
      0.86,
      0.66,
      36,
      1,
      false,
      mainThetaStart,
      mainThetaLen
    ),
    mats.cakeFrosting
  );
  topTier.position.y = 0.42;
  cakeRoot.add(topTier);

  const topRibbon = new THREE.Mesh(
    new THREE.CylinderGeometry(
      0.878,
      0.882,
      0.12,
      36,
      1,
      true,
      mainThetaStart,
      mainThetaLen
    ),
    mats.crimson
  );
  topRibbon.position.y = 0.18;
  cakeRoot.add(topRibbon);

  for (let i = 0; i < 22; i++) {
    const a = mainThetaStart + (i / 21) * mainThetaLen;
    const bead = new THREE.Mesh(
      new THREE.SphereGeometry(0.056, 12, 12),
      mats.goldBright
    );
    bead.position.set(Math.sin(a) * 1.24, 0.08, Math.cos(a) * 1.24);
    cakeRoot.add(bead);
  }
  for (let i = 0; i < 16; i++) {
    const a = mainThetaStart + (i / 15) * mainThetaLen;
    const bead = new THREE.Mesh(
      new THREE.SphereGeometry(0.046, 12, 12),
      mats.goldBright
    );
    bead.position.set(Math.sin(a) * 0.86, 0.74, Math.cos(a) * 0.86);
    cakeRoot.add(bead);
  }

  const sliceGroup = new THREE.Group();
  const bottomWedge = new THREE.Mesh(
    new THREE.CylinderGeometry(
      1.22,
      1.24,
      0.78,
      18,
      1,
      false,
      -sliceAngle / 2,
      sliceAngle
    ),
    mats.cakeFrosting
  );
  bottomWedge.position.y = -0.3;
  sliceGroup.add(bottomWedge);

  const bottomWedgeRibbon = new THREE.Mesh(
    new THREE.CylinderGeometry(
      1.258,
      1.262,
      0.15,
      18,
      1,
      true,
      -sliceAngle / 2,
      sliceAngle
    ),
    mats.crimson
  );
  bottomWedgeRibbon.position.y = -0.58;
  sliceGroup.add(bottomWedgeRibbon);

  const topWedge = new THREE.Mesh(
    new THREE.CylinderGeometry(
      0.84,
      0.86,
      0.66,
      18,
      1,
      false,
      -sliceAngle / 2,
      sliceAngle
    ),
    mats.cakeFrosting
  );
  topWedge.position.y = 0.42;
  sliceGroup.add(topWedge);

  const topWedgeRibbon = new THREE.Mesh(
    new THREE.CylinderGeometry(
      0.878,
      0.882,
      0.12,
      18,
      1,
      true,
      -sliceAngle / 2,
      sliceAngle
    ),
    mats.crimson
  );
  topWedgeRibbon.position.y = 0.18;
  sliceGroup.add(topWedgeRibbon);

  const innerSponge = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 1.38, 0.9),
    mats.cakeSponge
  );
  innerSponge.position.set(0, 0.05, 0.48);
  sliceGroup.add(innerSponge);

  cakeRoot.add(sliceGroup);

  const topperGroup = new THREE.Group();
  topperGroup.position.y = 0.76;
  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.026, 0.026, 0.5, 12),
    mats.goldBright
  );
  stem.position.y = 0.22;
  topperGroup.add(stem);

  const starGeo = new THREE.ExtrudeGeometry(createStarShape(0.34, 0.15, 5), {
    depth: 0.09,
    bevelEnabled: true,
    bevelSize: 0.025,
    bevelThickness: 0.025,
    bevelSegments: 3,
  });
  starGeo.center();
  const starTopper = new THREE.Mesh(starGeo, mats.goldBright);
  starTopper.position.y = 0.64;
  topperGroup.add(starTopper);
  cakeRoot.add(topperGroup);

  const knifeGroup = new THREE.Group();
  const handle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.058, 0.072, 0.68, 16),
    mats.goldBright
  );
  handle.rotation.z = Math.PI / 2;
  handle.position.x = 0.68;
  knifeGroup.add(handle);

  const hilt = new THREE.Mesh(
    new THREE.BoxGeometry(0.07, 0.22, 0.24),
    mats.crimson
  );
  hilt.position.x = 0.36;
  knifeGroup.add(hilt);

  const blade = new THREE.Mesh(
    new THREE.BoxGeometry(1.12, 0.032, 0.19),
    mats.silverBlade
  );
  blade.position.x = -0.18;
  knifeGroup.add(blade);

  knifeGroup.position.set(0.35, 1.68, 0.65);
  knifeGroup.rotation.set(0.2, -0.55, -0.3);
  cakeRoot.add(knifeGroup);

  enableShadows(cakeRoot);
  cakeRoot.position.y = -0.25;
  cakeRoot.userData = { sliceGroup, topperGroup, knifeGroup };
  return cakeRoot;
}

// ======================================================
// MAIN PERSISTENT REALISTIC 3D COMPONENT
// ======================================================
export default function RoyalScene3D({
  mode = 'stars',
  doorOpen = false,
  cakeCut = false,
  onAnimationComplete,
}) {
  const mountRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const stateRef = useRef({
    mode,
    doorOpen,
    cakeCut,
    modeStartTime: 0,
    completedFired: false,
    doorStartTime: null,
    cakeStartTime: null,
  });
  const callbackRef = useRef(onAnimationComplete);

  useEffect(() => {
    callbackRef.current = onAnimationComplete;
  }, [onAnimationComplete]);

  useEffect(() => {
    const s = stateRef.current;
    if (s.mode !== mode) {
      s.mode = mode;
      s.modeStartTime = -1;
      s.completedFired = false;
      s.doorStartTime = null;
      s.cakeStartTime = null;
    }
    if (doorOpen && s.doorStartTime === null) {
      s.doorStartTime = -1;
    }
    if (!doorOpen) {
      s.doorStartTime = null;
    }
    if (cakeCut && s.cakeStartTime === null) {
      s.cakeStartTime = -1;
    }
    if (!cakeCut) {
      s.cakeStartTime = null;
    }
    s.doorOpen = doorOpen;
    s.cakeCut = cakeCut;
  }, [mode, doorOpen, cakeCut]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 1.4, 7.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const studioEnvRT = createRoyalStudioEnv(renderer);
    scene.environment = studioEnvRT.texture;

    const ambient = new THREE.AmbientLight(0xfff9ea, 1.15);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0xffffff, 0xf5d98e, 0.95);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff5dc, 2.1);
    keyLight.position.set(4.5, 8.5, 6.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 26;
    keyLight.shadow.camera.left = -6;
    keyLight.shadow.camera.right = 6;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -6;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffd24d, 1.35);
    rimLight.position.set(-5.5, 4.5, -3.5);
    scene.add(rimLight);

    const warmGlowLight = new THREE.PointLight(0xffe070, 1.5, 14);
    warmGlowLight.position.set(0, 1.8, 3.0);
    scene.add(warmGlowLight);

    const mats = createRoyalMaterials();

    // 1. Floating 3D Golden Stars
    const starsGroup = new THREE.Group();
    const starGeo = new THREE.ExtrudeGeometry(
      createStarShape(0.145, 0.062, 5),
      {
        depth: 0.045,
        bevelEnabled: true,
        bevelThickness: 0.015,
        bevelSize: 0.012,
        bevelSegments: 2,
      }
    );
    starGeo.center();
    const stars = [];
    for (let i = 0; i < 36; i++) {
      const sMesh = new THREE.Mesh(starGeo, mats.goldBright);
      const scale = 0.45 + Math.random() * 0.9;
      sMesh.scale.setScalar(scale);
      sMesh.position.set(
        (Math.random() - 0.5) * 9.5,
        (Math.random() - 0.5) * 9.5,
        (Math.random() - 0.5) * 4.5 - 1.4
      );
      sMesh.userData = {
        baseY: sMesh.position.y,
        speed: 0.55 + Math.random() * 1.15,
        phase: Math.random() * Math.PI * 2,
      };
      starsGroup.add(sMesh);
      stars.push(sMesh);
    }
    scene.add(starsGroup);

    // 2. Ambient Shimmering Royal Golden Dust
    const dustCount = 120;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 11;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(dustPositions, 3)
    );
    const dustMat = new THREE.PointsMaterial({
      color: 0xeeb518,
      size: 0.075,
      transparent: true,
      opacity: 0.72,
    });
    const goldenDust = new THREE.Points(dustGeo, dustMat);
    scene.add(goldenDust);

    // 3. Celebratory 3D Confetti
    const confettiGroup = new THREE.Group();
    const confettiGeo = new THREE.PlaneGeometry(0.14, 0.24);
    const confettiPieces = [];
    for (let i = 0; i < 90; i++) {
      const isRed = i % 3 === 0;
      const mat = new THREE.MeshStandardMaterial({
        color: isRed ? 0xc2162e : 0xffd700,
        metalness: isRed ? 0.35 : 0.9,
        roughness: 0.18,
        side: THREE.DoubleSide,
      });
      const piece = new THREE.Mesh(confettiGeo, mat);
      piece.position.set(
        (Math.random() - 0.5) * 6.5,
        Math.random() * 7 - 1,
        (Math.random() - 0.5) * 3
      );
      piece.userData = {
        vy: 0.7 + Math.random() * 1.15,
        rx: (Math.random() - 0.5) * 4.5,
        ry: (Math.random() - 0.5) * 4.5,
        sway: Math.random() * Math.PI * 2,
      };
      confettiGroup.add(piece);
      confettiPieces.push(piece);
    }
    confettiGroup.visible = false;
    scene.add(confettiGroup);

    // 4. Stage-specific 3D Models
    const lockGroup = buildLockGroup(mats);
    lockGroup.visible = false;
    scene.add(lockGroup);

    const castle2026Group = buildCastleGroup(mats, false);
    castle2026Group.visible = false;
    scene.add(castle2026Group);

    const castle2027Group = buildCastleGroup(mats, true);
    castle2027Group.visible = false;
    scene.add(castle2027Group);

    const catGroup = buildCrownedCat(mats);
    catGroup.visible = false;
    scene.add(catGroup);

    const doorGroup = buildGoldenDoorGroup(mats);
    doorGroup.visible = false;
    scene.add(doorGroup);

    const cakeGroup = buildCakeGroup(mats);
    cakeGroup.visible = false;
    scene.add(cakeGroup);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const handlePointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    });

    const clock = new THREE.Clock();
    let animId = 0;
    let smoothPx = 0;
    let smoothPy = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const st = stateRef.current;

      if (st.modeStartTime < 0) {
        st.modeStartTime = t;
      }
      const elapsed = t - st.modeStartTime;
      const aspect = camera.aspect || 0.56;
      const portraitZoom =
        aspect < 0.75 ? Math.min(1.42, 0.82 / Math.max(aspect, 0.45)) : 1.0;

      smoothPx += (pointerRef.current.x * 0.24 - smoothPx) * 0.05;
      smoothPy += (-pointerRef.current.y * 0.16 - smoothPy) * 0.05;

      stars.forEach((s) => {
        s.rotation.y = t * s.userData.speed;
        s.rotation.z = Math.sin(t + s.userData.phase) * 0.28;
        s.position.y =
          s.userData.baseY +
          Math.sin(t * s.userData.speed + s.userData.phase) * 0.26;
      });
      goldenDust.rotation.y = t * 0.05;
      goldenDust.position.y = Math.sin(t * 0.4) * 0.25;

      lockGroup.visible = false;
      castle2026Group.visible = false;
      castle2027Group.visible = false;
      catGroup.visible = false;
      doorGroup.visible = false;
      cakeGroup.visible = false;
      confettiGroup.visible = false;

      if (st.mode === 'stars' || st.mode === 'diary' || st.mode === 'card') {
        camera.position.set(smoothPx * 1.4, smoothPy * 1.2, 7.5);
        camera.lookAt(0, 0, 0);
      } else if (st.mode === 'lock') {
        lockGroup.visible = true;
        camera.position.set(
          smoothPx * 0.6,
          0.1 + smoothPy * 0.4,
          4.9 * portraitZoom
        );
        camera.lookAt(0, -0.05, 0);

        const { shackleGroup, keyGroup, sparkles } = lockGroup.userData;
        lockGroup.rotation.y = Math.sin(elapsed * 1.4) * 0.14;

        if (elapsed < 1.1) {
          const p = Math.min(1, elapsed / 1.1);
          const ease = 1 - Math.pow(1 - p, 3);
          keyGroup.position.set(1.5 * (1 - ease), -0.17, 1.5 - 1.18 * ease);
          keyGroup.rotation.z = 0;
          shackleGroup.position.y = 0.42;
          shackleGroup.rotation.y = 0;
          sparkles.forEach((sp) => {
            sp.visible = false;
          });
        } else if (elapsed < 1.8) {
          const p = (elapsed - 1.1) / 0.7;
          keyGroup.position.set(0, -0.17, 0.32);
          keyGroup.rotation.z = -p * (Math.PI / 2);
          shackleGroup.position.y = 0.42;
          shackleGroup.rotation.y = 0;
        } else {
          const p = Math.min(1, (elapsed - 1.8) / 0.55);
          const bounce = 1 - Math.pow(1 - p, 3);
          keyGroup.position.set(0, -0.17, 0.32);
          keyGroup.rotation.z = -Math.PI / 2;
          shackleGroup.position.y = 0.42 + bounce * 0.44;
          shackleGroup.rotation.y = bounce * 1.18;

          const burstT = elapsed - 1.8;
          sparkles.forEach((sp) => {
            sp.visible = true;
            sp.position.set(
              sp.userData.vx * burstT,
              sp.userData.vy * burstT - 1.5 * burstT * burstT,
              sp.userData.vz * burstT
            );
            sp.rotation.x += 0.12;
            sp.rotation.y += 0.14;
            sp.scale.setScalar(Math.max(0.01, 1 - burstT * 0.65));
          });

          if (elapsed > 3.1 && !st.completedFired) {
            st.completedFired = true;
            callbackRef.current?.('lockDone');
          }
        }
      } else if (st.mode === 'castle2026') {
        castle2026Group.visible = true;
        catGroup.visible = true;

        const { headGroup, rightPaw, tailPivot } = catGroup.userData;
        const duration = 5.4;
        const progress = Math.min(1, elapsed / duration);

        if (elapsed < 1.8) {
          catGroup.position.set(0, 0.05, 5.2);
          catGroup.rotation.y = 0;
          rightPaw.rotation.z = 0.7 + Math.sin(t * 11) * 0.45;
          rightPaw.rotation.x = -0.7;
          headGroup.rotation.z = Math.sin(t * 4) * 0.08;
          tailPivot.rotation.y = Math.sin(t * 7) * 0.5;
          camera.position.set(
            smoothPx * 0.8,
            1.55 + smoothPy * 0.4,
            8.6 * portraitZoom
          );
          camera.lookAt(0, 1.25, 0);
        } else {
          const walkP = Math.min(1, (elapsed - 1.8) / 3.6);
          const easeWalk = walkP * walkP * (3 - 2 * walkP);
          const catZ = 5.2 - easeWalk * 4.1;
          const hop = Math.abs(Math.sin(t * 9)) * 0.18;

          catGroup.position.set(0, 0.05 + hop, catZ);
          catGroup.rotation.y = Math.PI;
          rightPaw.rotation.z = 0;
          rightPaw.rotation.x = Math.sin(t * 9) * 0.4;
          tailPivot.rotation.y = Math.sin(t * 10) * 0.6;

          camera.position.set(
            smoothPx * 0.6,
            1.6 - easeWalk * 0.35,
            (8.6 - easeWalk * 4.4) * portraitZoom
          );
          camera.lookAt(0, 1.15 - easeWalk * 0.25, catZ - 1.5);
        }

        if (progress >= 1 && !st.completedFired) {
          st.completedFired = true;
          callbackRef.current?.('castle2026Done');
        }
      } else if (st.mode === 'door2026' || st.mode === 'door2027') {
        doorGroup.visible = true;
        // Slight elevated & angled perspective showcases deep 3D stonework, hinges, studs & knockers
        camera.position.set(
          smoothPx * 0.9,
          0.28 + smoothPy * 0.45,
          5.55 * portraitZoom
        );
        camera.lookAt(0, 0.14, 0);

        const { leftPivot, rightPivot, lightPlane } = doorGroup.userData;

        if (st.doorOpen) {
          if (st.doorStartTime < 0) st.doorStartTime = t;
          const dt = t - st.doorStartTime;
          const p = Math.min(1, dt / 1.35);
          const ease = 1 - Math.pow(1 - p, 3);

          leftPivot.rotation.y = -ease * 2.15;
          rightPivot.rotation.y = ease * 2.15;
          lightPlane.scale.setScalar(1 + ease * 1.45);
          doorGroup.rotation.y = 0;

          if (dt > 1.35 && !st.completedFired) {
            st.completedFired = true;
            callbackRef.current?.(
              st.mode === 'door2026' ? 'door2026Done' : 'door2027Done'
            );
          }
        } else {
          leftPivot.rotation.y = 0;
          rightPivot.rotation.y = 0;
          lightPlane.scale.setScalar(1);
          doorGroup.rotation.y = Math.sin(t * 0.85) * 0.12;
        }
      } else if (st.mode === 'castle2027') {
        castle2027Group.visible = true;
        catGroup.visible = true;
        confettiGroup.visible = true;

        const { rightPaw, leftPaw, tailPivot } = catGroup.userData;
        const duration = 4.6;
        const p = Math.min(1, elapsed / duration);
        const ease = p * p * (3 - 2 * p);

        const catZ = 6.2 - ease * 5.0;
        const runBounce = Math.abs(Math.sin(t * 14)) * 0.26;

        catGroup.position.set(0, 0.05 + runBounce, catZ);
        catGroup.rotation.y = Math.PI;
        rightPaw.rotation.x = Math.sin(t * 14) * 0.6;
        leftPaw.rotation.x = -Math.sin(t * 14) * 0.6;
        tailPivot.rotation.y = Math.sin(t * 14) * 0.7;

        camera.position.set(
          smoothPx * 0.6,
          1.75 - ease * 0.4,
          (9.4 - ease * 5.2) * portraitZoom
        );
        camera.lookAt(0, 1.25 - ease * 0.2, catZ - 1.8);

        if (p >= 1 && !st.completedFired) {
          st.completedFired = true;
          callbackRef.current?.('castle2027Done');
        }
      } else if (st.mode === 'envelopeCat') {
        catGroup.visible = true;
        camera.position.set(
          smoothPx * 0.65,
          0.9 + smoothPy * 0.35,
          5.2 * portraitZoom
        );
        camera.lookAt(0, 0.75, 0);

        const { headGroup, rightPaw, tailPivot } = catGroup.userData;
        catGroup.position.set(0, -1.35, 0.6);
        catGroup.rotation.y = Math.sin(t * 1.2) * 0.16;
        headGroup.rotation.z = Math.sin(t * 2.4) * 0.07;
        rightPaw.rotation.z = 0.5 + Math.sin(t * 5) * 0.22;
        rightPaw.rotation.x = -0.45;
        tailPivot.rotation.y = Math.sin(t * 5) * 0.45;
      } else if (st.mode === 'heroConfetti') {
        confettiGroup.visible = true;
        camera.position.set(smoothPx * 1.1, smoothPy * 0.8, 6.5);
        camera.lookAt(0, 0, 0);
      } else if (st.mode === 'cake') {
        cakeGroup.visible = true;
        camera.position.set(
          smoothPx * 0.85,
          1.65 + smoothPy * 0.45,
          5.15 * portraitZoom
        );
        camera.lookAt(0, 0.05, 0);

        const { sliceGroup, topperGroup, knifeGroup } = cakeGroup.userData;
        topperGroup.rotation.y = t * 1.9;

        if (!st.cakeCut) {
          cakeGroup.rotation.y = Math.sin(t * 0.7) * 0.24;
          sliceGroup.position.set(0, 0, 0);
          knifeGroup.position.set(0.35, 1.68 + Math.sin(t * 3.5) * 0.1, 0.65);
          knifeGroup.rotation.set(0.2, -0.55, -0.3);
        } else {
          if (st.cakeStartTime < 0) st.cakeStartTime = t;
          const dt = t - st.cakeStartTime;
          confettiGroup.visible = true;

          if (dt < 0.7) {
            const p = dt / 0.7;
            const ease = p * p * (3 - 2 * p);
            cakeGroup.rotation.y = 0;
            knifeGroup.position.set(0.2 - ease * 0.1, 1.68 - ease * 1.75, 0.72);
            knifeGroup.rotation.set(0.1, -0.4, -0.3 - ease * 0.25);
            sliceGroup.position.set(0, 0, 0);
          } else {
            const p2 = Math.min(1, (dt - 0.7) / 0.9);
            const ease2 = 1 - Math.pow(1 - p2, 3);
            knifeGroup.position.set(
              0.1 + ease2 * 0.9,
              -0.07 + ease2 * 1.5,
              0.72
            );
            sliceGroup.position.set(0, 0, ease2 * 0.95);
          }
        }
      }

      if (confettiGroup.visible) {
        confettiPieces.forEach((p) => {
          p.position.y -= p.userData.vy * 0.022;
          p.position.x += Math.sin(t * 2 + p.userData.sway) * 0.008;
          p.rotation.x += p.userData.rx * 0.015;
          p.rotation.y += p.userData.ry * 0.015;
          if (p.position.y < -3.8) {
            p.position.y = 4.2;
            p.position.x = (Math.random() - 0.5) * 6.5;
          }
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      studioEnvRT.dispose();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material))
            obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div ref={mountRef} className="three-canvas-wrapper" aria-hidden="true" />
  );
}
