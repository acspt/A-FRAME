AFRAME.registerComponent('log-ao-clicar', {
  schema: {
    mensagem: { type: 'string' }
  },
  init: function () {
    var componente = this;

    this.el.addEventListener('click', function () {
      AFRAME.log(componente.data.mensagem);
    });
  }
});
