AFRAME.registerComponent("moving", {
  schema: {
    axis: { type: "string", default: "x" },
    speed: { type: "number", default: 1 },
    delay: { type: "number", default: 1000 },
  },

  init: function () {
    this.position = this.el.object3D.position;
    this.direction = 1;
    this.elapsedTime = 0;
    this.movementStarted = false;
  this.data.delay +=10000
  },

  tick: function (time, timeDelta) {
    this.elapsedTime += timeDelta;

    if (!this.movementStarted && this.elapsedTime >= this.data.delay) {
      this.movementStarted = true;
    }

    if (this.movementStarted) {
      if (this.data.axis === "x") {
        this.position.x +=
          this.data.speed * this.direction * (timeDelta / 1000);
      } else if (this.data.axis === "y") {
        this.position.y +=
          this.data.speed * this.direction * (timeDelta / 1000);
      } else if (this.data.axis === "z") {
        this.position.z +=
          this.data.speed * this.direction * (timeDelta / 1000);
      }
    }
  },
});
