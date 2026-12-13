$(function () {

  var camara = $('[locar-camera]');

  camara.on('gpsupdate', novaPosicao);
});

var caixaCriada = false;

function novaPosicao(evento) {

  var coords = evento.detail.position.coords;

  if (coords.latitude === 0 && coords.longitude === 0) {
    return;
  }

  mostrarCoordenadas(coords);

  if (caixaCriada === false) {
    criarCaixaNorte(coords);
    caixaCriada = true;
  }
}

function mostrarCoordenadas(coords) {

  var mensagem = 'Latitude: ' + coords.latitude.toFixed(6) + '<br>' +
                 'Longitude: ' + coords.longitude.toFixed(6);

  if (coords.accuracy) {
    mensagem = mensagem + '<br>' + 'Precisão: ' + Math.round(coords.accuracy) + ' m';
  }

  $('#gps').html(mensagem);
}

function criarCaixaNorte(coords) {

  var latitude = coords.latitude + 0.001;
  var longitude = coords.longitude;

  var caixa = $('<a-box></a-box>');
  caixa.attr('color', '#ff0000');
  caixa.attr('scale', '20 20 20');
  caixa.attr('locar-entity-place', 'latitude: ' + latitude + '; longitude: ' + longitude);
  $('a-scene').append(caixa);
}
