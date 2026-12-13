AFRAME.registerComponent("toggle-spin", {
  init: function () {
    this.isOpen = false;
    this.el.addEventListener("click", () => {
      let newRotation = this.isOpen
        ? { x: 0, y: 0, z: 0 }
        : { x: 0, y: 60, z: 0 };
      let anOpen="property: rotation; to: 0 60 0; loop: flase; dur: 500; easing: linear;"
      let anClose="property: rotation; to: 0 0 0; loop: flase; dur: 1000; easing: linear;"
      let an = this.isOpen
        ? anClose
        : anOpen;
      
      this.el.setAttribute("animation", an);
      this.isOpen = !this.isOpen;
    });
  },
});