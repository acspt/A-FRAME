AFRAME.registerComponent('collision-wire', {
  schema: {
    element: { type: 'string' }
  },

  init: function () {
    var el = this.el;
    var element = this.data.element;

    el.addEventListener('collidestart', function (event) {
      if (event.detail.targetEl.id === element) {
        el.setAttribute('material', { wireframe: true });
      }
    });

    el.addEventListener('collideend', function (event) {
      if (event.detail.targetEl.id === element) {
        el.setAttribute('material', { wireframe: false });
      }
    });
  }
});
