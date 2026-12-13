  AFRAME.registerComponent('extruded-text', {
        schema: {
          text: { type: 'string', default: 'Hello A-Frame!' },
          color: { type: 'color', default: '#00ff00' },
          height: { type: 'number', default: 0.2 },
          rotation: { type: 'vec3', default: { x: 0, y: 0, z: 0 } },
          position: { type: 'vec3', default: { x: 0, y: 0, z: 0 } }
        },
        init: function () {
          const data = this.data;
          const el = this.el;

          const loader = new THREE.FontLoader();
          loader.load('https://threejs.org/examples/fonts/helvetiker_regular.typeface.json', function (font) {
            const geometry = new THREE.TextGeometry(data.text, {
              font: font,
              size: 1,
              height: data.height,
              curveSegments: 12,
              bevelEnabled: true,
              bevelThickness: 0.1,
              bevelSize: 0.1,
              bevelOffset: 0,
              bevelSegments: 5
            });

            const material = new THREE.MeshStandardMaterial({ color: data.color });

            const mesh = new THREE.Mesh(geometry, material);

            mesh.rotation.set(
              THREE.MathUtils.degToRad(data.rotation.x),
              THREE.MathUtils.degToRad(data.rotation.y),
              THREE.MathUtils.degToRad(data.rotation.z)
            );

            mesh.position.set(data.position.x, data.position.y, data.position.z);

            el.setObject3D('mesh', mesh);

            const edges = new THREE.EdgesGeometry(geometry);
            const lineMaterial = new THREE.LineBasicMaterial({ color: 0x000000 });
            const line = new THREE.LineSegments(edges, lineMaterial);

            line.position.copy(mesh.position);
            line.rotation.copy(mesh.rotation);


            const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
            el.sceneEl.object3D.add(ambientLight);

            const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
            directionalLight.position.set(2, 4, 2);
            el.sceneEl.object3D.add(directionalLight);
          });
        }
      });
AFRAME.registerComponent("mirror-entity", {
  schema: {
    target: { type: "selector" },
  },
  init: function () {
    this.mirror = document.createElement("a-entity");
    this.el.sceneEl.appendChild(this.mirror);
  },
  tick: function () {
    const target = this.data.target;
    const mirror = this.mirror;

    if (!target) return;

    const position = target.object3D.position.clone();
    const rotation = target.object3D.rotation.clone();

    position.y *= -1;
    rotation.x *= -1;
    rotation.z *= -1;

    mirror.setAttribute("position", position);
    mirror.setAttribute("rotation", {
      x: THREE.Math.radToDeg(rotation.x),
      y: THREE.Math.radToDeg(rotation.y),
      z: THREE.Math.radToDeg(rotation.z),
    });

    mirror.setAttribute("geometry", target.getAttribute("geometry"));
    mirror.setAttribute("material", target.getAttribute("material"));
  },
});
