AFRAME.registerComponent('proximity-autoplay', {

  schema: {
    distance: { type: 'number', default: 2 }
  },

  init: function () {
    this.video = document.querySelector(this.el.getAttribute('src'));

    this.posicaoVideo = new THREE.Vector3();
    this.posicaoCamara = new THREE.Vector3();
  },

  tick: function () {
    var camara = this.el.sceneEl.camera;
    if (!camara || !this.video) {
      return;
    }

    this.el.object3D.getWorldPosition(this.posicaoVideo);
    camara.getWorldPosition(this.posicaoCamara);
    var distancia = this.posicaoVideo.distanceTo(this.posicaoCamara);

    if (distancia < this.data.distance) {
      if (this.video.paused) {
        this.video.play().catch(function () {});
      }
      this.video.muted = false;
    } else {
      if (!this.video.paused) {
        this.video.pause();
      }
      this.video.muted = true;
    }
  }
});

AFRAME.registerComponent('navegar', {

  schema: {
    passo: { type: 'int', default: 1 }
  },

  init: function () {
    var passo = this.data.passo;

    this.el.addEventListener('click', function () {
      var total = document.querySelectorAll('a-video').length + 1;

      var proximo = (videoAtual + passo + total) % total;
      teleportar(proximo);
    });
  }
});

var DISTANCIA_AO_VIDEO = 1.5;

var videoAtual = 0;

function teleportar(numero, link) {
  var camara = document.querySelector('#camera');
  videoAtual = numero;

  if (!link) {
    link = document.querySelectorAll('#teleportLinks a')[numero];
  }

  if (numero === 0) {
    camara.setAttribute('position', { x: 0, y: 1.6, z: 0 });
  } else {
    var ecra = document.querySelector('#ecra' + numero);
    var p = ecra.object3D.position;

    camara.setAttribute('position', { x: p.x, y: 1.6, z: p.z + DISTANCIA_AO_VIDEO });
  }

  var look = camara.components['look-controls'];
  if (look) {
    look.yawObject.rotation.y = 0;
    look.pitchObject.rotation.x = 0;
  }

  marcarLinkAtivo(link);
}

function marcarLinkAtivo(link) {
  var links = document.querySelectorAll('#teleportLinks a');
  links.forEach(function (l) {
    l.classList.remove('active');
  });
  link.classList.add('active');
}
