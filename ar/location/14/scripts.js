AFRAME.registerComponent('mostrar-distancia', {
  schema: {
    alvo: { type: 'selector' }
  },

  tick: function () {
    var distancia = this.data.alvo.getAttribute('distance');

    if (!distancia) {
      return;
    }

    this.el.setAttribute('value', 'Distancia: ' + Math.round(distancia) + ' m');
  }
});
