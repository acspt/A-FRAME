
const guia = document.querySelector("#guia");
const destino = document.querySelector("#destino");

guia.addEventListener('mouseenter', () => {
  const destinoPosition = destino.getAttribute("position");
  guiatalk.setAttribute('visible', false);
  guia.setAttribute("animation", {
    property: "position",
    to: destinoPosition,
    dur: 10000,
    easing: "linear",
  });
  
  
    guia.setAttribute("rotation", "0 -45 0")
  
});
      

AFRAME.registerComponent("cursor-listener", {
  init: function () {
    const el = this.el;
    el.addEventListener("mouseenter", function () {
      document
        .querySelector("#charada a-text")
        .setAttribute("visible", true);
    });
    el.addEventListener("mouseleave", function () {
      document
        .querySelector("#charada a-text")
        .setAttribute("visible", false);
    });
    el.addEventListener("mouseenter", function () {
      if (el.id.startsWith("resposta")) {
        if (el.id === "resposta1") {
          document
            .querySelector("#acertou")
            .setAttribute("visible", true);
        } else {
          document.querySelector("#erro").setAttribute("visible", true);

          setTimeout(function () {
            document
              .querySelector("#erro")
              .setAttribute("visible", false);
          }, 2000);
        }
      }
    });
  },
});
      

  
const guiatalk = document.querySelector('#guiatalk');

const distanciaProximidade4 = 6;

function verificarProximidade4() {
    const camera4 = document.querySelector('a-camera');
    const distancia4 = camera4.object3D.position.distanceTo(guiatalk.object3D.position);

    if (distancia4 <= distanciaProximidade4) {
        setTimeout(() => {
            guiatalk.setAttribute('value', 'Vais passar por duas barracas, aconcelho-te a chegares perto do BIT e do BOT para veres o que eles tem a dizer!\n Do teu lado esquerdo esta um robo guia, assim como tudo neste mundo basta apontares com o cursor para interagir com ele \n Ele vai-te mostrar o caminho que deves seguir \n Para andares para a frente inclina-te ligeiramente para baixo');

            }, 4000);
      

    } 
}

setInterval(verificarProximidade4, 100); 
      


const meuObjeto = document.querySelector("#anima");
let subindo = true;
let angulo = 0;

function atualizarAnimacao() {
  if (subindo) {
    meuObjeto.object3D.position.y += 0.01;
    if (meuObjeto.object3D.position.y >= 1.5) {
      subindo = false;
    }
  } else {
    meuObjeto.object3D.position.y -= 0.01;
    if (meuObjeto.object3D.position.y <= 1) {
      subindo = true;
    }
  }

  requestAnimationFrame(atualizarAnimacao);
}

       
atualizarAnimacao();

      

const meuObjeto3 = document.querySelector("#guia");
let subindo3 = true;
let angulo3 = 0;

function atualizarAnimacao3() {
  if (subindo3) {
    meuObjeto3.object3D.position.y += 0.005;
    if (meuObjeto3.object3D.position.y >= 0.7) {
      subindo3 = false;
    }
  } else {
    meuObjeto3.object3D.position.y -= 0.005;
    if (meuObjeto3.object3D.position.y <= 0.3) {
      subindo3 = true;
    }
  }

  requestAnimationFrame(atualizarAnimacao3);
}

       
atualizarAnimacao3();

      

const meuObjeto2 = document.querySelector("#anima2");
let subindo2 = true;
let angulo2 = 0;

function atualizarAnimacao2() {
  if (subindo2) {
    meuObjeto2.object3D.position.y += 0.01;
    if (meuObjeto2.object3D.position.y >= 1.5) {
      subindo2 = false;
    }
  } else {
    meuObjeto2.object3D.position.y -= 0.01;
    if (meuObjeto2.object3D.position.y <= 1) {
      subindo2 = true;
    }
  }

  requestAnimationFrame(atualizarAnimacao2);
}

atualizarAnimacao2();
      

const sensor = document.querySelector('#sensor');
const talk = document.querySelector('#talk');

const distanciaProximidade = 2;

function verificarProximidade() {
    const camera = document.querySelector('a-camera');
    const distancia = camera.object3D.position.distanceTo(sensor.object3D.position);

    if (distancia <= distanciaProximidade) {
        talk.setAttribute('visible', true);
        setTimeout(() => {
            talk.setAttribute('value', 'Se olhares para o quadro no teu lado direito tens uma charada. \n Se acertares vais poder ter acesso aos videos 360!\n Boa Sorte! ');
 
              
            }, 4000);
      

    } else {
        talk.setAttribute('visible', false);
    }
}

setInterval(verificarProximidade, 100);
      


const sensor2 = document.querySelector('#sensor2');
const talk2 = document.querySelector('#talk2');

const distanciaProximidade2 = 2;

function verificarProximidade2() {
    const camera2 = document.querySelector('a-camera');
    const distancia2 = camera2.object3D.position.distanceTo(sensor2.object3D.position);

    if (distancia2 <= distanciaProximidade2) {
        talk2.setAttribute('visible', true);
        setTimeout(() => {
            talk2.setAttribute('value', 'Carrega no botao para validar o acesso aos videos \n A tua esquerda vao aparecer dois videos 360 \n Para saires do video, da um clique');


            }, 4000);


    } else {
        talk2.setAttribute('visible', false);
    }
}

setInterval(verificarProximidade2, 100);



const minhaCaixa = document.querySelector('#minha-caixa');
const acertouTexto = document.querySelector('#acertou');
const val = document.querySelector('#val');
const val2 = document.querySelector('#val2');
const portal1 = document.querySelector('#portal1');
const portal2 = document.querySelector('#portal2');



minhaCaixa.addEventListener('mouseenter', () => {
    if (acertouTexto.getAttribute('visible')) {
        val2.setAttribute('visible', false);
        val.setAttribute('visible', true);
        portal1.setAttribute('visible', true);
        portal1.setAttribute('position', '-9 0 -7');
        portal2.setAttribute('visible', true);
        portal2.setAttribute('position', '-5 0 -7');
        
    } else {
        val2.setAttribute('visible', true);
    }
});
        

document.querySelector(".camera").setAttribute("move-camera", "");
  

 AFRAME.registerComponent("move-camera", {
  schema: {
    speed: { type: "number", default: -0.03 },
  },
  init: function () {
    this.direction = new THREE.Vector3();
  },
  tick: function () {
    this.el.object3D.getWorldDirection(this.direction);

    let angle = radians_to_degrees(this.el.object3D.rotation.x);
    if (angle < -10) {
      this.el.object3D.position.x += this.direction.x * this.data.speed;
      this.el.object3D.position.z += this.direction.z * this.data.speed;
    }

    console.log(angle);
  },
});

function radians_to_degrees(radians) {
  var pi = Math.PI;
  return radians * (180 / pi);
}


    

const linkEl = document.querySelector('#meu-link');

linkEl.addEventListener('mouseenter', () => {
  window.location.href = '/vid/01.html';
});
      

const linkEl2 = document.querySelector('#meu-link2');

linkEl2.addEventListener('mouseenter', () => {
  window.location.href = '/vid/02.html';
});
      
