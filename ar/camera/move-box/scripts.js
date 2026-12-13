AFRAME.registerComponent('agarrar', {

  init: function () {
    var caixa = this.el;
    var componente = this;

    componente.agarrada = false;

    caixa.addEventListener('click', function () {
      componente.agarrada = !componente.agarrada;

      if (componente.agarrada) {
        caixa.setAttribute('color', 'green');
      } else {
        caixa.setAttribute('color', 'tomato');
      }
    });
  },

  tick: function () {
    if (!this.agarrada) {
      return;
    }

    var ponto = new THREE.Vector3(0, -0.3, -1.5);

    this.el.sceneEl.camera.localToWorld(ponto);

    this.el.object3D.position.copy(ponto);
  }
});
