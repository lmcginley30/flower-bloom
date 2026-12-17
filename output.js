
export function make({ THREE, anchor, hue }) {
  // Blue flower petals
  const petalMaterial = new THREE.MeshBasicMaterial({
    color: new THREE.Color(`hsl(${hue}, 90%, 60%)`),
    transparent: true,
    opacity: 0.05,
    side: THREE.DoubleSide
  });

  // Yellow flower center
  const centerMaterial = new THREE.MeshBasicMaterial({
    color: 0xffd34e,
    transparent: true,
    opacity: 0.05
  });

  // Green stem and leaves
  const stemMaterial = new THREE.MeshBasicMaterial({
    color: 0x36a65c,
    transparent: true,
    opacity: 0.05
  });

  const flower = new THREE.Group();
  anchor.add(flower);

  // Stem
  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.12, 2.5, 10),
    stemMaterial
  );
  stem.position.y = 1.25;
  flower.add(stem);

  // Leaves
  const leafGeometry = new THREE.SphereGeometry(1, 12, 8);

  const leftLeaf = new THREE.Mesh(leafGeometry, stemMaterial);
  leftLeaf.scale.set(0.55, 0.12, 0.25);
  leftLeaf.position.set(-0.3, 1.0, 0);
  leftLeaf.rotation.z = -0.4;
  flower.add(leftLeaf);

  const rightLeaf = new THREE.Mesh(leafGeometry, stemMaterial);
  rightLeaf.scale.set(0.55, 0.12, 0.25);
  rightLeaf.position.set(0.3, 1.5, 0);
  rightLeaf.rotation.z = 0.4;
  flower.add(rightLeaf);

  // Flower head
  const head = new THREE.Group();
  head.position.y = 2.7;
  flower.add(head);

  // Eight blue petals
  const petalGeometry = new THREE.SphereGeometry(1, 16, 12);
  const petals = [];

  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;

    const petal = new THREE.Mesh(petalGeometry, petalMaterial);
    petal.scale.set(0.55, 0.12, 0.28);

    petal.position.set(
      Math.cos(angle) * 0.48,
      0,
      Math.sin(angle) * 0.48
    );

    petal.rotation.y = -angle;
    head.add(petal);
    petals.push(petal);
  }

  // Yellow center
  const center = new THREE.Mesh(
    new THREE.SphereGeometry(0.27, 16, 12),
    centerMaterial
  );
  head.add(center);

  return {
    update(value, dt, time) {
      const v = Math.max(0, Math.min(1, Number(value) || 0));

      // The room's light follows the sensor value
      anchor.userData.light = v;
      anchor.userData.lightY = 3;

      // Fade the flower in as someone approaches
      const opacity = 0.05 + 0.95 * v;

      petalMaterial.opacity = opacity;
      centerMaterial.opacity = opacity;
      stemMaterial.opacity = opacity;

      // Flower grows open as the value increases
      const bloom = 0.12 + 0.88 * v;
      head.scale.setScalar(bloom);

      // Gentle movement when the flower is awake
      head.rotation.y = Math.sin(time) * 0.08 * v;
    },

    dispose() {
      anchor.remove(flower);
    }
  };
}
