AFRAME.registerComponent('desaparecer-ao-clicar', {

  init: function () {

    var entidade = $(this.el);

    entidade.on('click', onClick);
  }
});

AFRAME.registerComponent('aumentar-ao-aproximar', {

  tick: function () {

    var camara = $('a-camera')[0];

    var distancia = camara.object3D.position.distanceTo(this.el.object3D.position);

    if (distancia < 5) {
      $(this.el).attr('scale', '12 12 12');
    } else {
      $(this.el).attr('scale', '6 6 6');
    }
  }
});

function onClick() {

  var entidade = $(this);

  entidade.attr('visible', 'false');

  entidade.removeClass('clicavel');
}
