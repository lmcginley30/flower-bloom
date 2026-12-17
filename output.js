
export function make({ THREE, anchor, hue }) {
  const flower = new THREE.Group();
  anchor.add(flower);

  const petalColor = new THREE.Color(`hsl(${hue}, 90%, 60%)`);
  const centerColor = new THREE.Color(`hsl(${hue}, 95%, 75%)`);

  const petalMaterial = new THREE.MeshBasicMaterial({
    color: petalColor,
    transparent: true,
    opacity: 0.2,
    side: THREE.DoubleSide
  });

  const centerMaterial = new THREE.MeshBasicMaterial({
    color: centerColor,
    transparent: true,
    opacity: 0.2
  });

  const stemMaterial = new THREE.MeshBasicMaterial({
    color: 0x32834a,
    transparent: true,
    opacity: 0.2
  });

  // Stem
  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.11, 2.2, 8),
    stemMaterial
  );
  stem.position.y = 1.1;
  flower.add(stem);

  // Leaves
  const leaves = [];

  for (let i = 0; i < 2; i++) {
    const leaf = new THREE.Mesh(
      new THREE.SphereGeometry(0.5, 8, 6),
      stemMaterial
    );

    leaf.scale.set(0.25, 0.08, 0.65);
    leaf.position.set(i === 0 ? -0.3 : 0.3, 0.9 + i * 0.5, 0);
    leaf.rotation.z = i === 0 ? -0.5 : 0.5;

    flower.add(leaf);
    leaves.push(leaf);
  }

  // Flower petals
  const petals = [];
  const petalCount = 8;

  for (let i = 0; i < petalCount; i++) {
    const angle = (i / petalCount) * Math.PI * 2;

    const petal = new THREE.Mesh(
      new THREE.SphereGeometry(1, 10, 8),
      petalMaterial
    );

    petal.position.set(
      Math.sin(angle) * 0.35,
      2.3,
      Math.cos(angle) * 0.35
    );

    petal.rotation.y = angle;
    petal.scale.set(0.25, 0.07, 0.35);

    flower.add(petal);
    petals.push(petal);
  }

  // Flower center
  const center = new THREE.Mesh(
    new THREE.SphereGeometry(0.25, 12, 8),
    centerMaterial
  );

  center.position.y = 2.3;
  flower.add(center);

  return {
    update(value, dt, time) {
      const v = Math.max(0, Math.min(1, Number(value) || 0));

      // The Commons controls the station's light.
      anchor.userData.light = v;
      anchor.userData.lightY = 1.5;

      // A little bloom remains visible at rest.
      const bloom = 0.08 + v * 0.92;
      const opacity = 0.18 + v * 0.82;

      petalMaterial.opacity = opacity;
      centerMaterial.opacity = opacity;
      stemMaterial.opacity = opacity;

      // Open the petals as someone approaches.
      for (let i = 0; i < petals.length; i++) {
        const petal = petals[i];

        petal.scale.set(
          0.25 * bloom,
          0.07 * bloom,
          0.35 * bloom
        );
      }

      // The flower gently sways when awake.
      flower.rotation.z = Math.sin(time * 1.5) * 0.04 * v;

      // The center becomes more noticeable as it blooms.
      center.scale.setScalar(0.6 + v * 0.4);
    },

    dispose() {
      anchor.remove(flower);
    }
  };
}
