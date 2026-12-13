AFRAME.registerComponent('tocar-ao-clicar', {
  init: function () {
    var el = this.el;

    el.addEventListener('click', function () {
      var analisador = el.components.audioanalyser;
      var audio = document.querySelector('#musica');

      analisador.resumeContext();

      if (audio.paused) {
        audio.play();
      } else {
        audio.pause();
      }
    });
  }
});
