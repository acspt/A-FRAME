
var duracao = 1000;
var inicio, x_inicio, y_inicio, x_rotacao, y_rotacao;

function moveCamera(x_destino, y_destino) {
  var look = document.querySelector('a-camera').components['look-controls'];

  inicio = null;
  x_inicio = look.pitchObject.rotation.x;
  y_inicio = look.yawObject.rotation.y;

  x_rotacao = x_destino - x_inicio;
  y_rotacao = y_destino - y_inicio;

  requestAnimationFrame(passo);
}

function passo(tempo) {
  var look = document.querySelector('a-camera').components['look-controls'];

  if (inicio === null) {
    inicio = tempo;
  }

  var progresso = Math.min((tempo - inicio) / duracao, 1);

  look.pitchObject.rotation.x = x_inicio + x_rotacao * progresso;
  look.yawObject.rotation.y = y_inicio + y_rotacao * progresso;

  if (progresso < 1) {
    requestAnimationFrame(passo);
  }
}
