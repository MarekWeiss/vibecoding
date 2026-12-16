/*
 * Šibenice – komponenty aplikace (podle PLAN.md).
 * Události na scéně:
 *  "pismeno"  { pismeno }  – hráč zmáčkl klávesu s písmenem
 *  "nova-hra"              – hráč zmáčkl tlačítko NOVA
 *  "stav"     { chyby, konec, slovo, pouzita } – hra se změnila (rozesílá ji komponenta "slovo")
 */

var SLOVA = ['KOCKA', 'JABLKO', 'ZAHRADA', 'OBLAKY', 'MOTYL', 'SLUNCE', 'BRYLE', 'PAPRSEK', 'STROMEK', 'KULICKA'];

// Slovo: drží hádané slovo a počet chyb, na svém a-text ukazuje slovo s mezerami (A _ _ A).
AFRAME.registerComponent('slovo', {
  schema: {
    maxChyb: { default: 6 }
  },
  init: function () {
    var self = this;
    var scena = this.el.sceneEl;
    scena.addEventListener('pismeno', function (e) { self.hadej(e.detail.pismeno); });
    scena.addEventListener('nova-hra', function () { self.nova(); });
    this.nova(true);
    // Ostatní komponenty si musí stihnout nastavit posluchače, proto první "stav" až po načtení scény.
    if (scena.hasLoaded) { this.rozesli(); } else { scena.addEventListener('loaded', function () { self.rozesli(); }); }
  },
  nova: function (bezOznameni) {
    this.slovo = SLOVA[Math.floor(Math.random() * SLOVA.length)];
    this.hadana = {};
    this.chyby = 0;
    this.konec = null; // null | 'vyhra' | 'prohra'
    this.vykresli();
    if (!bezOznameni) { this.rozesli(); }
  },
  hadej: function (pismeno) {
    if (this.konec || this.hadana[pismeno]) { return; }
    this.hadana[pismeno] = true;
    if (this.slovo.indexOf(pismeno) < 0) { this.chyby++; }
    var vsechna = this.slovo.split('').every(function (c) { return this.hadana[c]; }, this);
    if (vsechna) { this.konec = 'vyhra'; }
    else if (this.chyby >= this.data.maxChyb) { this.konec = 'prohra'; }
    this.vykresli();
    this.rozesli();
  },
  vykresli: function () {
    var hadana = this.hadana;
    var text = this.slovo.split('').map(function (c) { return hadana[c] ? c : '_'; }).join(' ');
    this.el.setAttribute('value', text);
  },
  rozesli: function () {
    this.el.sceneEl.emit('stav', {
      chyby: this.chyby,
      konec: this.konec,
      slovo: this.slovo,
      pouzita: Object.keys(this.hadana).sort().join('')
    });
  }
});

// Klávesnice: vytvoří 26 tlačítek A–Z na stole; dotyk (nebo klik na PC) pošle "pismeno".
AFRAME.registerComponent('klavesnice', {
  init: function () {
    var self = this;
    var scena = this.el.sceneEl;
    var radky = ['ABCDEFGHI', 'JKLMNOPQR', 'STUVWXYZ'];
    this.klavesy = {};
    radky.forEach(function (radek, r) {
      for (var i = 0; i < radek.length; i++) {
        self.pridejKlavesu(radek.charAt(i), (i - (radek.length - 1) / 2) * 0.1, -0.4 - r * 0.09);
      }
    });
    // Použitá písmena zešednou (a po nové hře se zase vrátí).
    scena.addEventListener('stav', function (e) {
      for (var p in self.klavesy) {
        var pouzita = e.detail.pouzita.indexOf(p) >= 0;
        self.klavesy[p].setAttribute('color', pouzita ? '#95a5a6' : '#ecf0f1');
      }
    });
  },
  pridejKlavesu: function (pismeno, x, z) {
    var scena = this.el.sceneEl;
    var klavesa = document.createElement('a-cylinder');
    klavesa.setAttribute('radius', 0.035);
    klavesa.setAttribute('height', 0.03);
    klavesa.setAttribute('color', '#ecf0f1');
    klavesa.setAttribute('position', x + ' 0.815 ' + z);
    klavesa.setAttribute('tlacitko', '');
    // Písmeno leží naplocho na horní straně klávesy (nakloněné by se zanořilo do válce).
    var text = document.createElement('a-text');
    text.setAttribute('value', pismeno);
    text.setAttribute('align', 'center');
    text.setAttribute('width', 2);
    text.setAttribute('color', '#222');
    text.setAttribute('rotation', '-90 0 0');
    text.setAttribute('scale', '0.7 0.7 0.7');
    text.setAttribute('position', '0 0.017 0');
    klavesa.appendChild(text);
    klavesa.addEventListener('dotyk', function () { scena.emit('pismeno', { pismeno: pismeno }); });
    this.el.appendChild(klavesa);
    this.klavesy[pismeno] = klavesa;
  }
});

// Šibenice: na entitě s dílky (třída "cast", v pořadí hlava, tělo, ruce, nohy) ukazuje tolik dílků, kolik je chyb.
AFRAME.registerComponent('sibenice', {
  init: function () {
    var el = this.el;
    el.sceneEl.addEventListener('stav', function (e) {
      var casti = el.querySelectorAll('.cast');
      for (var i = 0; i < casti.length; i++) {
        casti[i].setAttribute('visible', i < e.detail.chyby);
      }
    });
  }
});

// Stav hry: na a-text ukazuje počet chyb, použitá písmena a výsledek; tlačítko NOVA začne novou hru.
AFRAME.registerComponent('stav-hry', {
  schema: {
    maxChyb: { default: 6 }
  },
  init: function () {
    var self = this;
    this.el.sceneEl.addEventListener('stav', function (e) {
      var d = e.detail;
      var text = 'Chyby: ' + d.chyby + ' / ' + self.data.maxChyb + '\nPouzita: ' + d.pouzita.split('').join(' ');
      if (d.konec === 'vyhra') { text = 'VYHRAL JSI!\n' + text; }
      if (d.konec === 'prohra') { text = 'PROHRAL JSI! Slovo: ' + d.slovo + '\n' + text; }
      self.el.setAttribute('value', text);
    });
  }
});

// Tlačítko NOVA: po události "dotyk" pošle scéně "nova-hra".
AFRAME.registerComponent('nova-hra-tlacitko', {
  init: function () {
    var el = this.el;
    el.addEventListener('dotyk', function () { el.sceneEl.emit('nova-hra'); });
  }
});
