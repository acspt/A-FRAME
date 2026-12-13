AFRAME.registerComponent('walking', {
  schema: {
    speed: { type: 'number', default: 1 },
    interval: { type: 'number', default: 2000 },
    limit: { type: 'number', default: 6 }
  },

  init: function () {
    this.start = this.el.object3D.position.clone();
    this.angle = Math.random() * Math.PI * 2;
    this.tick = AFRAME.utils.throttleTick(this.tick, this.data.interval, this);
    this.step();
  },

  tick: function () {
    this.step();
  },

  step: function () {
    var position = this.el.object3D.position;

    this.angle += Math.random() - 0.5;

    var dx = this.start.x - position.x;
    var dz = this.start.z - position.z;
    if (Math.sqrt(dx * dx + dz * dz) > this.data.limit) {
      this.angle = Math.atan2(dx, dz);
    }

    var distance = this.data.speed * this.data.interval / 1000;
    var target = {
      x: position.x + Math.sin(this.angle) * distance,
      y: position.y,
      z: position.z + Math.cos(this.angle) * distance
    };

    this.el.setAttribute('rotation', { x: 0, y: THREE.MathUtils.radToDeg(this.angle), z: 0 });

    this.el.setAttribute('animation', {
      property: 'position',
      to: target,
      dur: this.data.interval,
      easing: 'linear'
    });
  }
});
