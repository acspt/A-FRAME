
const glsl = require('glslify');
const vertexShader = glsl.file('../shaders/vertex.glsl');
const fragmentShader = glsl.file('../shaders/fragment.glsl');

AFRAME.registerComponent('material-displacement', {
  init: function () {
    this.material  = new THREE.ShaderMaterial({
      uniforms: {time: { value: 0.0 }},
      vertexShader,
      fragmentShader
    });
    this.el.addEventListener('model-loaded', () => this.update());
  },

  update: function () {
    const mesh = this.el.getObject3D('mesh');
    if (mesh) {
      mesh.material = this.material;
    }
  },

  tick: function (t) {
    this.material.uniforms.time.value = t / 1000;
  }
  
})
