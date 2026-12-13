 (function (modules) {
   var installedModules = {};

   function __webpack_require__(moduleId) {
     if (installedModules[moduleId])
       return installedModules[moduleId].exports;

     var module = (installedModules[moduleId] = {
       exports: {},
       id: moduleId,
       loaded: false,
    });

     modules[moduleId].call(
      module.exports,
      module,
      module.exports,
      __webpack_require__
    );

     module.loaded = true;

     return module.exports;
  }

   __webpack_require__.m = modules;

   __webpack_require__.c = installedModules;

   __webpack_require__.p = "";

   return __webpack_require__(0);
})(
   [
     function (module, exports) {
      if (typeof AFRAME === "undefined") {
        throw new Error(
          "Component attempted to register before AFRAME was available."
        );
      }

      AFRAME.registerComponent("animation-alongpath", {

        schema: {
          curve: { default: "" },
          triggers: { default: "a-curve-point" },
          triggerRadius: { type: "number", default: 0.01 },
          dur: { default: 1000 },
          delay: { default: 0 },
          loop: { default: false },
          rotate: { default: false },
          rotateOffset: { type: "vec3", default: { x: 0, y: 0, z: 0 } },
          resetonplay: { default: true },
        },

        init: function () {},

        update: function (oldData) {
          this.curve = document.querySelector(this.data.curve);

          this.triggers = this.curve.querySelectorAll(this.data.triggers);

          if (!this.curve) {
            console.warn("Curve not found. Can't follow anything...");
          } else {
            this.initialPosition = this.el.object3D.position;
          }

          this.reset();
        },

        reset: function () {
          this.interval = 0;

          this.el.removeState("endofpath");
          this.el.removeState("moveonpath");

          if (this.activeTrigger) {
            this.activeTrigger.removeState("alongpath-active-trigger");
            this.activeTrigger = null;
          }
        },

        tick: function (time, timeDelta) {
          var curve = this.curve.components["curve"]
            ? this.curve.components["curve"].curve
            : null;

          if (curve) {
            if (!this.el.is("endofpath")) {
              this.interval = this.interval + timeDelta;

              var i = 0;

              if (this.interval - this.data.delay >= this.data.dur) {
                i = 1;
              } else if (this.interval - this.data.delay < 0) {
                i = 0;
              } else {
                i = (this.interval - this.data.delay) / this.data.dur;
              }

              if (this.data.loop === false && i >= 1) {
                this.el.setAttribute(
                  "position",
                  curve.points[curve.points.length - 1]
                );

                this.el.removeState("moveonpath");
                this.el.addState("endofpath");
                this.el.emit("movingended");
              } else if (this.data.loop === true && i >= 1) {
                this.el.emit("movingended");
                this.interval = this.data.delay;
              } else {
                if (!this.el.is("moveonpath")) {
                  this.el.addState("moveonpath");
                  this.el.emit("movingstarted");
                }

                var p = curve.getPoint(i);
                this.el.setAttribute("position", p);
              }

              if (this.data.rotate === true) {
                var tangent = curve.getTangent(i).normalize();
                var up = new THREE.Vector3(1, 1, 0);
                axis = new THREE.Vector3(0, 0, 0);
                this.el.object3D.up.copy(up);
                var adjustedDirVector = this.el.object3D.localToWorld(axis);
                adjustedDirVector = adjustedDirVector.add(tangent);
                this.el.object3D.lookAt(adjustedDirVector);
                var r = this.el.object3D.rotation;
                r.x = this.data.rotateOffset.x + r.x * (180 / Math.PI);
                r.z = this.data.rotateOffset.z + r.z * (180 / Math.PI);
                r.y = this.data.rotateOffset.y + r.y * (180 / Math.PI);
                this.el.setAttribute("rotation", r);
              }

              if (this.triggers && this.triggers.length > 0) {
                this.updateActiveTrigger();
              }
            }
          } else {
            console.error(
              "The entity associated with the curve property has no curve component."
            );
          }
        },

        play: function () {
          if (this.data.resetonplay) {
            this.reset();
          }
        },

        remove: function () {
          this.el.object3D.position.copy(this.initialPosition);
        },

        updateActiveTrigger: function () {
          for (var i = 0; i < this.triggers.length; i++) {
            if (this.triggers[i].object3D) {
              if (
                this.triggers[i].object3D.position.distanceTo(
                  this.el.object3D.position
                ) <= this.data.triggerRadius
              ) {
                if (
                  this.activeTrigger &&
                  this.activeTrigger != this.triggers[i]
                ) {
                  this.activeTrigger.removeState("alongpath-active-trigger");
                  this.activeTrigger.emit("alongpath-trigger-deactivated");

                  this.activeTrigger = this.triggers[i];
                  this.activeTrigger.addState("alongpath-active-trigger");
                  this.activeTrigger.emit("alongpath-trigger-activated");
                } else if (!this.activeTrigger) {
                  this.activeTrigger = this.triggers[i];
                  this.activeTrigger.addState("alongpath-active-trigger");
                  this.activeTrigger.emit("alongpath-trigger-activated");
                }

                break;
              } else {
                if (
                  this.activeTrigger &&
                  this.activeTrigger == this.triggers[i]
                ) {
                  this.activeTrigger.removeState("alongpath-active-trigger");
                  this.activeTrigger.emit("alongpath-trigger-deactivated");
                  this.activeTrigger = null;
                }
              }
            }
          }
        },
      });

    },
  ]
);
