AFRAME.registerComponent('auto-door', {
  schema: {
    distance: { default: 3 },
    angle: { default: 90 },
    inside: { type: 'vec3', default: { x: 0, y: 0, z: -8.5 } }
  },

  init: function () {
    var el = this.el;
    var data = this.data;
    var self = this;

    this.isOpen = false;
    this.rig = document.querySelector('#rig');
    this.cameraPosition = new THREE.Vector3();
    this.doorPosition = new THREE.Vector3();

    el.addEventListener('animationcomplete__abrir', function () {
      var camera = self.el.sceneEl.camera.el;
      var rigPos = self.rig.getAttribute('position');
      var camPos = camera.getAttribute('position');
      self.rig.setAttribute('position', { x: rigPos.x + camPos.x, y: rigPos.y, z: rigPos.z + camPos.z });
      camera.setAttribute('position', { x: 0, y: camPos.y, z: 0 });

      var hinge = el.getAttribute('position');
      var doorFront = (hinge.x + 1.1) + ' 0 ' + (hinge.z + 1.5);

      self.rig.setAttribute('animation__porta',
        'property: position; to: ' + doorFront + '; dur: 1000; easing: easeInOutQuad');
    });

    this.rig.addEventListener('animationcomplete__porta', function () {
      var p = data.inside;
      self.rig.setAttribute('animation__entrar',
        'property: position; to: ' + p.x + ' ' + p.y + ' ' + p.z + '; dur: 2000; easing: easeInOutQuad');
    });

    this.rig.addEventListener('animationcomplete__entrar', function () {
      el.setAttribute('animation__fechar', 'property: rotation; to: 0 0 0; dur: 1000; easing: easeInOutQuad');
    });
  },

  tick: function () {
    if (this.isOpen) {
      return;
    }

    this.el.sceneEl.camera.getWorldPosition(this.cameraPosition);
    this.el.object3D.getWorldPosition(this.doorPosition);
    this.doorPosition.x += 1.1;

    if (this.cameraPosition.distanceTo(this.doorPosition) < this.data.distance) {
      this.isOpen = true;
      this.el.setAttribute('animation__abrir',
        'property: rotation; to: 0 ' + this.data.angle + ' 0; dur: 1000; easing: easeInOutQuad');
    }
  }
});
