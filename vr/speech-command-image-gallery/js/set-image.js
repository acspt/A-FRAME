
AFRAME.registerComponent('set-image', {
  schema: {
    on: { type: 'string' },
    target: { type: 'selector' },
    src: { type: 'string' },
    dur: { type: 'number', default: 300 }
  },

  init: function () {
    var data = this.data;

    this.setupFadeAnimation();

    this.el.addEventListener(data.on, function () {
      data.target.emit('set-image-fade');
      setTimeout(function () {
        data.target.setAttribute('material', 'src', data.src);
      }, data.dur);
    });
  },

  setupFadeAnimation: function () {
    var data = this.data;
    var alvo = data.target;

    if (alvo.dataset.setImageFadeSetup) { return; }
    alvo.dataset.setImageFadeSetup = true;

    alvo.setAttribute('animation__fade', {
      property: 'components.material.material.color',
      type: 'color',
      from: '#FFF',
      to: '#000',
      dur: data.dur,
      startEvents: 'set-image-fade'
    });

    alvo.setAttribute('animation__fadeback', {
      property: 'components.material.material.color',
      type: 'color',
      from: '#000',
      to: '#FFF',
      dur: data.dur,
      startEvents: 'animationcomplete__fade'
    });
  }
});
