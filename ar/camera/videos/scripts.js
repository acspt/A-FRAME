AFRAME.registerComponent('tocar-video', {

  init: function () {
    var ecra = this.el;

    ecra.addEventListener('click', function () {
      var video = ecra.getAttribute('material').src;

      if (video.paused) {
        video.play();
      } else {
        video.pause();
      }
    });
  }
});
