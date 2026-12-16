/*
 * Třídění kuliček – komponenty aplikace (podle PLAN.md).
 * Události na scéně: "ulozeno" (kulička dosedla do správné misky),
 * "vyndano" (hráč ji z misky vzal) a "znovu" (hra se vrátila na začátek).
 */

// Kulička: po puštění zkontroluje, zda je u misky své barvy, a případně do ní přisedne.
AFRAME.registerComponent('kulicka', {
  schema: {
    miska: { type: 'selector' },        // miska stejné barvy
    dosah: { default: 0.12 }            // jak blízko musí být (m), aby se kulička uložila
  },
  init: function () {
    var self = this;
    var el = this.el;
    // Výchozí poloha (pro tlačítko "Znovu").
    var p = el.getAttribute('position');
    if (typeof p === 'string') { p = AFRAME.utils.coordinates.parse(p); }
    this.start = new THREE.Vector3(p.x, p.y, p.z);
    this.ulozeno = false;
    this.pustena = false;               // kontrola polohy proběhne až v dalším snímku
    this.pozice = new THREE.Vector3();
    this.pozice2 = new THREE.Vector3();

    el.addEventListener('uchopeno', function () {
      self.pustena = false;
      if (self.ulozeno) {
        self.ulozeno = false;
        el.sceneEl.emit('vyndano');
      }
    });
    el.addEventListener('pusteno', function () {
      self.pustena = true;
    });
  },
  tick: function () {
    if (!this.pustena || !this.data.miska) { return; }
    this.pustena = false;
    var o = this.el.object3D;
    var miska = this.data.miska.object3D;
    o.getWorldPosition(this.pozice);
    miska.getWorldPosition(this.pozice2);
    if (this.pozice.distanceTo(this.pozice2) <= this.data.dosah) {
      // Přisedne doprostřed misky (kulička i miska jsou přímo ve scéně).
      o.position.set(this.pozice2.x, this.pozice2.y + 0.065, this.pozice2.z);
      this.ulozeno = true;
      this.el.sceneEl.emit('ulozeno');
    }
  },
  // Vrátí kuličku na výchozí místo (volá tlačítko "Znovu").
  vrat: function () {
    this.ulozeno = false;
    this.pustena = false;
    this.el.object3D.position.copy(this.start);
  }
});

// Počítadlo: text ve scéně, který ukazuje, kolik kuliček je ve správné misce.
AFRAME.registerComponent('pocitadlo', {
  schema: {
    celkem: { default: 3 }
  },
  init: function () {
    var self = this;
    var scena = this.el.sceneEl;
    this.pocet = 0;
    this.aktualizuj();
    scena.addEventListener('ulozeno', function () { self.pocet++; self.aktualizuj(); });
    scena.addEventListener('vyndano', function () { self.pocet = Math.max(0, self.pocet - 1); self.aktualizuj(); });
    scena.addEventListener('znovu', function () { self.pocet = 0; self.aktualizuj(); });
  },
  aktualizuj: function () {
    var hotovo = this.pocet >= this.data.celkem;
    this.el.setAttribute('value', hotovo ? 'Hotovo!' : 'Spravne: ' + this.pocet + ' / ' + this.data.celkem);
  }
});

// Tlačítko "Znovu": po události "dotyk" vrátí všechny kuličky na začátek a vynuluje skóre.
AFRAME.registerComponent('znovu-tlacitko', {
  init: function () {
    var el = this.el;
    el.addEventListener('dotyk', function () {
      var kulicky = el.sceneEl.querySelectorAll('[kulicka]');
      for (var i = 0; i < kulicky.length; i++) {
        var k = kulicky[i].components.kulicka;
        if (k) { k.vrat(); }
      }
      el.sceneEl.emit('znovu');
    });
  }
});
