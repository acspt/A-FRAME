AFRAME.registerComponent('clicker', {

  init: function () {

    this.el.addEventListener('click', function () {
      alert('Box clicked!');
    });
  }
});
