AFRAME.registerComponent('proximity-trigger', {

  schema: {
    distance: { type: 'number', default: 1 }
  },

  init: function () {
    this.dentro = false;

    this.posicaoEntidade = new THREE.Vector3();
    this.posicaoCamara = new THREE.Vector3();
  },

  tick: function () {

    var camara = this.el.sceneEl.camera;
    if (!camara) {
      return;
    }

    this.el.object3D.updateWorldMatrix(true, false);
    camara.updateWorldMatrix(true, false);
    this.el.object3D.getWorldPosition(this.posicaoEntidade);
    camara.getWorldPosition(this.posicaoCamara);

    var distancia = this.posicaoEntidade.distanceTo(this.posicaoCamara);

    if (distancia <= this.data.distance && !this.dentro) {
      this.dentro = true;
      this.el.emit('playerenter');
    }

    if (distancia > this.data.distance && this.dentro) {
      this.dentro = false;
      this.el.emit('playerleave');
    }
  }
});
