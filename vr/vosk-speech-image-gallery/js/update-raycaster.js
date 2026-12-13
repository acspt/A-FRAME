
AFRAME.registerComponent('update-raycaster', {
  schema: { type: 'selector' },

  init: function () {
    var cursor = this.data;
    if (cursor && cursor.components.raycaster) {
      cursor.components.raycaster.refreshObjects();
    }
  }
});
