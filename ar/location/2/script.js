AFRAME.registerComponent('desaparecer-ao-clicar', {

  init: function () {

    var entidade = $(this.el);

    entidade.on('click', onClick);
  }
});

AFRAME.registerComponent('aumentar-ao-colidir', {

  init: function () {

    var entidade = $(this.el);

    entidade.on('body-loaded', semEmpurrar);

    entidade.on('collide', onCollide);
  }
});

function onClick() {

  var entidade = $(this);

  entidade.attr('visible', 'false');

  entidade.removeClass('clicavel');
}

function semEmpurrar() {

  this.body.collisionResponse = false;
}

function onCollide() {

  var entidade = $(this);

  entidade.attr('scale', '12 12 12');
}
