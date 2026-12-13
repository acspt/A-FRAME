AFRAME.registerComponent('webgazer-olhar', {
  init: function () {
    var cena = this.el.sceneEl;

    webgazer.setGazeListener(function (dados) {
      if (dados == null) {
        return;
      }
      var evento = new CustomEvent('gazemove', {
        detail: { x: dados.x, y: dados.y },
        bubbles: true
      });
      cena.canvas.dispatchEvent(evento);
    });

    webgazer.begin();
  }
});
