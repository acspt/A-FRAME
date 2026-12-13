

if (typeof AFRAME === 'undefined') {
  throw new Error('Component attempted to register before AFRAME was available.');
}

function normalizar(texto) {
  return texto.toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

AFRAME.registerSystem('speech-command', {
  init: function () {
    this.entities = [];
  },
  registerMe: function (comp) {
    this.entities.push(comp);
  },
  unregisterMe: function (comp) {
    var index = this.entities.indexOf(comp);
    if (index >= 0) { this.entities.splice(index, 1); }
  },

  procura: function (frases) {
    var melhor = null;
    var tamanho = 0;
    for (var f = 0; f < frases.length; f++) {
      var palavrasFrase = normalizar(frases[f]).split(' ');
      for (var i = 0; i < this.entities.length; i++) {
        var comp = this.entities[i];
        var chaves = comp.palavrasChave;
        for (var k = 0; k < chaves.length; k++) {
          var todas = chaves[k].split(' ').every(function (p) { return palavrasFrase.indexOf(p) >= 0; });
          if (todas && chaves[k].length > tamanho) {
            melhor = { comp: comp, frase: frases[f], chave: chaves[k] };
            tamanho = chaves[k].length;
          }
        }
      }
      if (melhor) { break; }
    }
    return melhor;
  }
});

AFRAME.registerComponent('speech-command', {
  multiple: true,
  schema: {
    command: { type: 'string' },
    keywords: { type: 'string', default: '' },
    type: { type: 'string' },
    targetElement: { type: 'selector' },
    targetComponent: { type: 'string' },
    function: { type: 'string' },
    attribute: { type: 'string' },
    value: { type: 'string' },
    keyCode: { type: 'string' }
  },

  init: function () {
    this.system.registerMe(this);
    if (!this.data.targetElement) {
      this.data.targetElement = this.el;
    }
    if (this.data.keyCode) {
      window.addEventListener('keyup', this.onKeyup.bind(this));
    }
  },

  update: function () {
    var lista = [this.data.command].concat(this.data.keywords.split(','));
    this.palavrasChave = lista.map(normalizar).filter(function (p) { return p.length > 0; });
  },

  remove: function () {
    this.system.unregisterMe(this);
  },

  executeCommand: function () {
    var targetElement = this.data.targetElement;
    if (this.data.type === 'attribute') {
      targetElement.setAttribute(this.data.attribute, this.data.value);
    } else if (this.data.type === 'function') {
      var targetComponent = targetElement.components[this.data.targetComponent];
      targetComponent[this.data.function]();
    }
  },

  onKeyup: function (evt) {
    if (evt.keyCode == this.data.keyCode) {
      this.executeCommand();
    }
  }
});

AFRAME.registerComponent('annyang-speech-recognition', {
  schema: {
    lang: { type: 'string', default: 'en-US' },
    botao: { type: 'selector', default: '#voz-botao' },
    idioma: { type: 'selector', default: '#voz-idioma' },
    estado: { type: 'selector', default: '#voz-estado' }
  },

  init: function () {
    var self = this;
    this.aOuvir = false;

    if (typeof annyang === 'undefined' || !annyang) {
      this.mostra('Este browser não suporta reconhecimento de voz. Use o Chrome (ou Edge).', 'erro');
      if (this.data.botao) { this.data.botao.disabled = true; }
      return;
    }

    annyang.setLanguage(this.data.lang);
    if (this.data.idioma) { this.data.idioma.value = this.data.lang; }

    this.continua = !/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    annyang.addCallback('result', function (frases) {
      console.log('[voz] ouvi:', frases);
      var r = self.el.sceneEl.systems['speech-command'].procura(frases);
      if (r) {
        r.comp.executeCommand();
        self.mostra('Ouvi: "' + r.frase + '"  →  ' + r.comp.data.command, 'ok');
      } else {
        self.mostra('Ouvi: "' + frases[0] + '"  →  não percebi o comando', 'aviso');
      }
    });

    annyang.addCallback('start', function () {
      console.log('[voz] a ouvir');
      self.mostra('🎤 A ouvir… (' + (self.data.idioma ? self.data.idioma.value : self.data.lang) + ')', 'ok');
    });
    annyang.addCallback('end', function () {
      console.log('[voz] parou');
      if (self.aOuvir) { self.mostra('Parado — a reiniciar… (se não voltar, carregue em "Ativar voz")', 'aviso'); }
    });
    annyang.addCallback('error', function (e) {
      console.log('[voz] erro:', e && e.error);
    });
    annyang.addCallback('errorPermissionDenied', function () {
      self.aOuvir = false; self.atualizaBotao();
      self.mostra('O acesso ao microfone foi recusado. Autorize-o nas definições do site e tente de novo.', 'erro');
    });
    annyang.addCallback('errorPermissionBlocked', function () {
      self.aOuvir = false; self.atualizaBotao();
      self.mostra('O browser bloqueou o microfone. A página tem de estar em https.', 'erro');
    });
    annyang.addCallback('errorNetwork', function () {
      self.mostra('Erro de rede: o reconhecimento de voz do Chrome precisa de internet.', 'erro');
    });

    if (this.data.botao) {
      this.data.botao.addEventListener('click', function () {
        if (self.aOuvir) {
          annyang.abort();
          self.aOuvir = false;
          self.mostra('Microfone desligado.', 'aviso');
        } else {
          annyang.start({ autoRestart: true, continuous: self.continua });
          self.aOuvir = true;
        }
        self.atualizaBotao();
      });
    }

    if (this.data.idioma) {
      this.data.idioma.addEventListener('change', function () {
        annyang.setLanguage(self.data.idioma.value);
        if (self.aOuvir) {
          annyang.abort();
          annyang.start({ autoRestart: true, continuous: self.continua });
        }
      });
    }

    this.atualizaBotao();
  },

  atualizaBotao: function () {
    if (this.data.botao) {
      this.data.botao.textContent = this.aOuvir ? '⏹ Desligar voz' : '🎤 Ativar voz';
    }
  },

  mostra: function (texto, tipo) {
    if (this.data.estado) {
      this.data.estado.textContent = texto;
      this.data.estado.className = tipo || '';
    }
  },

  remove: function () {
    if (typeof annyang !== 'undefined' && annyang) { annyang.abort(); }
  }
});
