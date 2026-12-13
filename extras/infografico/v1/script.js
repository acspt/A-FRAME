
console.log('v1/script.js versão 1: opção 1, correção dos cliques dentro do detetar-marcador');

var visible = false;

var esferasCriadas = false;

var NUMERO_ESFERAS = 10;

function aleatorio(min, max) {
  return min + Math.random() * (max - min);
}

AFRAME.registerComponent('detetar-marcador', {
  init: function () {
    var marcador = this.el;
    var cena = this.el.sceneEl;
    var caixa = document.querySelector('#caixa');

    marcador.addEventListener('markerFound', function () {
    
      visible = true;
      console.log('Marcador detetado, visible =', visible);

      var camara = cena.camera;
      camara.projectionMatrixInverse.copy(camara.projectionMatrix).invert();

      criarEsferas(cena);
    });

    marcador.addEventListener('markerLost', function () {
    });
  }
});


function criarEsferas(cena) {
  for (var i = 0; i < NUMERO_ESFERAS; i++) {
    var esfera = document.createElement('a-sphere');

    var x = aleatorio(-2, 2);
    var y = aleatorio(-1, 1.5);
    var z = aleatorio(-6, -2);
    esfera.setAttribute('position', x + ' ' + y + ' ' + z);

    esfera.setAttribute('radius', aleatorio(0.1, 0.3));

    esfera.setAttribute('color', 'hsl(' + Math.floor(aleatorio(0, 360)) + ', 80%, 60%)');

    esfera.classList.add('esfera');

    esfera.addEventListener('click', function () {
      this.parentNode.removeChild(this);
      console.log('Esfera eliminada');
    });

    cena.prepend(esfera);
  }
}
