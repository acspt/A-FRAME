AFRAME.registerComponent('afastar-ao-colidir', {

  init: function () {

    var entidade = $(this.el);

    entidade.on('body-loaded', semEmpurrar);

    entidade.on('collide', onCollide);
  }
});

AFRAME.registerComponent('mostrar-gps', {

  init: function () {

    $(this.el).on('gps-camera-update-position', function (evento) {

      var posicao = evento.detail.position;

      var mensagem = 'Latitude: ' + posicao.latitude.toFixed(6) + '<br>' +
                     'Longitude: ' + posicao.longitude.toFixed(6);

      $('#gps').html(mensagem);
    });
  }
});

function semEmpurrar() {

  this.body.collisionResponse = false;
}

function onCollide() {

  var esfera = this;

  var camara = $('a-camera')[0];

  var direcao = new THREE.Vector3();
  direcao.subVectors(esfera.object3D.position, camara.object3D.position);

  direcao.y = 0;


  esfera.body.position.x = esfera.body.position.x + direcao.x;
  esfera.body.position.y = esfera.body.position.y + direcao.y;
  esfera.body.position.z = esfera.body.position.z + direcao.z;
}
