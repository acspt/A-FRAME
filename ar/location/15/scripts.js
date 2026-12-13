AFRAME.registerComponent('mexer-ao-acaso', {

  init: function () {
    var inicio = this.el.getAttribute('gps-new-entity-place');
    this.latitudeInicial = inicio.latitude;
    this.longitudeInicial = inicio.longitude;

    this.tempo = 0;
  },

  tick: function (time, delta) {
    this.tempo = this.tempo + delta;

    if (this.tempo < 1000) {
      return;
    }
    this.tempo = 0;

    var latitude = this.latitudeInicial + (Math.random() - 0.5) * 0.0004;
    var longitude = this.longitudeInicial + (Math.random() - 0.5) * 0.0004;

    this.el.setAttribute('gps-new-entity-place', { latitude: latitude, longitude: longitude });
  }
});
