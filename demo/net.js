/* ============================================================================
   Overnight — couche réseau (salons / lobbys)
   ----------------------------------------------------------------------------
   Modèle : "hôte autoritaire".
     - L'hôte (celui qui crée le salon) fait tourner la logique de jeu et diffuse
       l'état complet à tout le monde.
     - Les autres joueurs envoient des INTENTIONS (actions) à l'hôte.
     - L'hôte applique l'action s'il la juge légitime (c'est bien son tour), puis
       rediffuse l'état. Personne d'autre ne peut faire avancer la partie.

   Reconnexion (le "système de flag" demandé) :
     - Chaque joueur possède un pid stable stocké en localStorage.
     - La présence Supabase marque online/offline en temps réel.
     - Un joueur qui rafraîchit revient avec le même pid : il retrouve sa place,
       son avatar et son tour. La partie n'est jamais bloquée par une absence :
       on peut sauter un joueur absent (skipTurn).
     - Écran verrouillé ou app en arrière-plan : drapeau « veille », levé dès le retour.
     - Hôte absent : un joueur présent prend le relais avec l'état qu'il a déjà reçu.
       Chaque prise de relais augmente __term : l'état au term le plus haut fait foi,
       donc deux téléphones ne peuvent pas mener la même partie. Le créateur du salon
       (__chef) récupère la main à son retour.

   Transport : adaptateur enfichable.
     - LocalTransport  : un seul téléphone (pass-the-phone). Zéro réseau.
     - SupabaseTransport : Realtime (broadcast + presence). Aucune table SQL,
       tout est éphémère — rien à administrer, rien à nettoyer.
   ========================================================================== */
(function (root) {
  'use strict';

  // Lecture LIVE de la config : elle peut être définie ou modifiée après le chargement
  // du script (config.js, injection à l'exécution, page de réglages…).
  function cfg() { return root.OVERNIGHT_CONFIG || {}; }

  /* ---------- utilitaires ---------- */
  function uid() {
    return 'p' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  }
  // Code salon lisible : pas de I/O/0/1 pour éviter les confusions à l'oral
  var ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  function roomCode(n) {
    var s = '';
    for (var i = 0; i < (n || 4); i++) s += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
    return s;
  }
  function store(k, v) {
    try { if (v === undefined) return JSON.parse(localStorage.getItem('overnight.' + k) || 'null');
          localStorage.setItem('overnight.' + k, JSON.stringify(v)); } catch (e) { return null; }
  }

  /* ---------- Transport local (1 téléphone) ---------- */
  function LocalTransport() {
    this.mode = 'local';
  }
  LocalTransport.prototype.connect = function () { return Promise.resolve(); };
  LocalTransport.prototype.broadcast = function () { };
  LocalTransport.prototype.send = function () { };
  LocalTransport.prototype.leave = function () { return Promise.resolve(); };

  /* ---------- Transport Supabase Realtime ---------- */
  function SupabaseTransport(url, key) {
    this.mode = 'online';
    this.url = url; this.key = key;
    this.client = null; this.channel = null;
  }
  // Chargement de la librairie Supabase avec CDN de secours : un bloqueur de pub
  // ou une coupure d'un CDN ne doit pas suffire à tuer le mode Online.
  var LIB_CDNS = [
    'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js',
    'https://unpkg.com/@supabase/supabase-js@2/dist/umd/supabase.js'
  ];
  SupabaseTransport.prototype._lib = function () {
    if (root.supabase && root.supabase.createClient) return Promise.resolve(root.supabase);
    if (root.__sbLibPromise) return root.__sbLibPromise;   // un seul chargement partagé
    root.__sbLibPromise = new Promise(function (resolve, reject) {
      var i = 0;
      (function next() {
        if (i >= LIB_CDNS.length) {
          root.__sbLibPromise = null;
          return reject(new Error('librairie Supabase injoignable (réseau ou bloqueur ?)'));
        }
        var s = document.createElement('script');
        s.src = LIB_CDNS[i++];
        var fini = false, suivant = function () { if (fini) return; fini = true; clearTimeout(t); next(); };
        var t = setTimeout(suivant, 8000);   // un CDN muet ne doit pas bloquer la création du salon
        s.onload = function () {
          if (fini) return; fini = true; clearTimeout(t);
          if (root.supabase && root.supabase.createClient) resolve(root.supabase);
          else next();
        };
        s.onerror = suivant;
        document.head.appendChild(s);
      })();
    });
    return root.__sbLibPromise;
  };
  SupabaseTransport.prototype.connect = function (opts) {
    var self = this;
    return this._lib().then(function (sb) {
      if (self.fini) throw new Error('Connexion abandonnée');
      self.client = sb.createClient(self.url, self.key, { realtime: { params: { eventsPerSecond: 20 } } });
      self.channel = self.client.channel('room:' + opts.code, {
        config: { broadcast: { self: false }, presence: { key: opts.me.pid } }
      });
      self.channel
        .on('broadcast', { event: 'state' }, function (p) { opts.onState && opts.onState(p.payload); })
        .on('broadcast', { event: 'action' }, function (p) { opts.onAction && opts.onAction(p.payload); })
        .on('broadcast', { event: 'hello' }, function (p) { opts.onHello && opts.onHello(p.payload); })
        .on('broadcast', { event: 'rollcall' }, function () { opts.onRollcall && opts.onRollcall(); })
        .on('broadcast', { event: 'pouls' }, function (p) { opts.onPouls && opts.onPouls(p.payload); })
        .on('broadcast', { event: 'veille' }, function (p) { opts.onVeille && opts.onVeille(p.payload); })
        .on('broadcast', { event: 'bye' }, function (p) { opts.onBye && opts.onBye(p.payload); })
        .on('broadcast', { event: 'ack' }, function (p) { opts.onAck && opts.onAck(p.payload); })
        .on('broadcast', { event: 'fx' }, function (p) { opts.onFx && opts.onFx(p.payload); })
        .on('presence', { event: 'sync' }, function () {
          var st = self.channel.presenceState(), online = {};
          Object.keys(st).forEach(function (k) { online[k] = true; });
          opts.onPresence && opts.onPresence(online);
        });
      return new Promise(function (resolve, reject) {
        var settled = false;
        var timer = setTimeout(function () {
          if (!settled) { settled = true; reject(new Error('Connexion au salon trop longue')); }
        }, 12000);
        self.channel.subscribe(function (status) {
          if (status === 'SUBSCRIBED') {
            // track() à CHAQUE souscription : après une coupure (écran verrouillé,
            // changement d'app), la présence doit être re-déclarée.
            self.channel.track({ pid: opts.me.pid, name: opts.me.name, at: Date.now() });
            if (!settled) { settled = true; clearTimeout(timer); resolve(); }
            else if (opts.onResubscribe) opts.onResubscribe();   // reconnexion
          } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
            // Un raté isolé arrive (réseau mobile, wifi qui bascule) : le client retente seul,
            // on n'abandonne qu'au bout du délai, ou tout de suite si le téléphone est hors ligne.
            if (!settled && root.navigator && root.navigator.onLine === false) { settled = true; clearTimeout(timer); reject(new Error('Salon injoignable')); }
            if (settled && opts.onLost) opts.onLost();
          } else if (status === 'CLOSED' && settled && !self.fini && opts.onLost) opts.onLost();
        });
      });
    });
  };
  SupabaseTransport.prototype.broadcast = function (event, payload) {
    if (!this.channel) return;
    this.channel.send({ type: 'broadcast', event: event, payload: payload });
  };
  /* La connexion répond-elle vraiment ? iOS laisse des canaux « ouverts » mais morts après une mise en veille. */
  SupabaseTransport.prototype.vivant = function (me) {
    var c = this.channel; if (!c) return Promise.resolve(false);
    return new Promise(function (ok) {
      var t = setTimeout(function () { ok(false); }, 2500), fin = function (r) { clearTimeout(t); ok(r === undefined || r === 'ok'); };
      try { Promise.resolve(c.track({ pid: me.pid, name: me.name, at: Date.now() })).then(fin, function () { fin('error'); }); } catch (e) { fin('error'); }
    });
  };
  SupabaseTransport.prototype.leave = function () {
    var c = this.channel, cl = this.client; this.channel = null; this.fini = true;
    var fermer = function () { try { cl && cl.realtime && cl.realtime.disconnect && cl.realtime.disconnect(); } catch (e) {} };
    if (!c) { fermer(); return Promise.resolve(); }
    return Promise.race([Promise.resolve(c.unsubscribe()).catch(function () {}), new Promise(function (r) { setTimeout(r, 1500); })]).then(fermer);
  };

  /* ---------- Room : l'API utilisée par le jeu ---------- */
  var Room = {
    active: false,
    code: null,
    isHost: false,
    me: null,              // {pid, name, avatar}
    players: [],           // [{pid, name, avatar, online, gorgees}]
    transport: new LocalTransport(),
    onUpdate: null,        // callback re-render
    _stateVersion: 0,
    term: 0, hostPid: null, chef: null,   // relais d'hôte : voir l'en-tête
    lien: 'ok',            // 'ok' | 'perdu' : pour afficher « Reconnexion… »
    _recu: false,          // a-t-on déjà un état de cette partie ?
    _online: {}, _vu: 0, _attente: {}, _traites: [],

    snapSauve: function (code) { var s = store('snap'); return s && s.__code === code && Array.isArray(s.__players) && s.__players.length ? s : null; },
    retour: function () {              // le salon qu'on peut encore retrouver depuis l'accueil
      if (this.active) return null;
      var r = store('session') || store('retour'); return r && r.code && Date.now() - (r.at || Date.now()) < 3 * 3600e3 ? r.code : null;
    },

    configured: function () { var c = cfg(); return !!(c.supabaseUrl && c.supabaseAnonKey); },

    identity: function () {
      var id = store('identity');
      if (!id || !id.pid) { id = { pid: uid(), name: '', avatar: null }; store('identity', id); }
      this.me = id; return id;
    },
    saveIdentity: function (patch) {
      var id = this.identity();
      Object.keys(patch || {}).forEach(function (k) { id[k] = patch[k]; });
      store('identity', id); this.me = id; return id;
    },

    /* --- créer un salon (on devient hôte) --- */
    host: function (opts) {
      var self = this;
      this.identity();
      this.code = (opts && opts.code) || roomCode(4);
      this.isHost = true;
      this.players.length = 0;
      // Reprise : on recharge l'effectif et les scores sauvegardés, marqués hors
      // ligne — l'appel nominal les repassera en ligne au fil des réponses.
      var snap = (opts && opts.code) ? this.snapSauve(opts.code) : null;
      this._stateVersion = Math.max(Date.now(), snap ? (snap.__v || 0) + 1 : 0);   // versions monotones même après un rechargement
      this.term = (snap && snap.__term) || 1; this.hostPid = this.me.pid; this.chef = (snap && snap.__chef) || this.me.pid; this._recu = true; this._online = {};
      if (snap) {
        var self2 = this;
        snap.__players.forEach(function (pl) {
          pl.online = (pl.pid === self2.me.pid);
          self2.players.push(pl);
        });
      }
      if (!this.players.some(function (pl) { return pl.pid === this.me.pid; }, this))
        this.players.push({ pid: this.me.pid, name: this.me.name, avatar: this.me.avatar, online: true, gorgees: 0 });
      return this._open().then(function () {
        self.active = true;
        store('session', { code: self.code, isHost: true, at: Date.now() }); store('retour', null); self._veiller();
        // si c'est une reconnexion, les autres sont déjà là : qu'ils se signalent
        self.transport.broadcast('rollcall', { at: Date.now() });
        return self.code;
      });
    },

    /* --- rejoindre un salon existant --- */
    join: function (code) {
      var self = this;
      this.identity();
      this.code = String(code || '').toUpperCase().trim();
      this.isHost = false; this._stateVersion = 0; this.term = 0; this.hostPid = null; this.chef = null; this._recu = false; this._online = {}; this._vu = Date.now();
      this.players.length = 0;
      return this._open().then(function () {
        self.active = true;
        store('session', { code: self.code, isHost: false, at: Date.now() }); store('retour', null); self._veiller();
        // on se présente : l'hôte ajoutera/retrouvera ce joueur puis rediffusera l'état
        self._hello();
        return self.code;
      });
    },

    _open: function () {
      var self = this;
      if (!this.configured()) {
        this.transport = new LocalTransport();
        return Promise.reject(new Error('CONFIG_MANQUANTE'));
      }
      var T = this.transport = new SupabaseTransport(cfg().supabaseUrl, cfg().supabaseAnonKey);
      var actuel = function (f) { return function (x) { if (self.transport === T) f(x); }; };   // un ancien canal ne parle plus
      return T.connect({
        code: this.code,
        me: this.me,
        onState: actuel(function (s) { self._applyState(s); }),
        onAction: actuel(function (a) { self._onAction(a); }),
        onHello: actuel(function (h) { self._onHello(h); }),
        onPouls: actuel(function (p) { self._onPouls(p); }),
        onVeille: actuel(function (v) { self._onVeille(v); }),
        onBye: actuel(function (b) { self._onBye(b); }),
        onAck: actuel(function (a) { delete self._attente[a && a.id]; }),
        onLost: actuel(function () { self._perdu(); }),
        // Un hôte reconnecté ne connaît plus personne : chaque invité se re-signale.
        onRollcall: actuel(function () { if (self.isHost) self.pushState(); else self._hello(); }),
        onResubscribe: actuel(function () { self.resync(); }),
        onPresence: actuel(function (online) { self._onPresence(online); }),
        // Écho visuel : les autres voient l'interaction de l'acteur (pur cosmétique)
        onFx: function (f) { if (typeof window !== 'undefined' && window.onNetFx) { try { window.onNetFx(f); } catch (e) {} } }
      });
    },

    /* --- côté hôte : un joueur se présente --- */
    _onHello: function (h) {
      if (!h || !h.pid) return;
      clearTimeout(this._dodo[h.pid]); delete this._dodo[h.pid];
      if (!this.isHost) return;
      var found = null, i, n = function (x) { return String(x || '').trim().toLowerCase(); };
      for (i = 0; i < this.players.length; i++) if (this.players[i].pid === h.pid) found = this.players[i];
      // Même prénom, place vide : c'est la même personne revenue par un autre navigateur
      if (!found && n(h.name)) for (i = 0; i < this.players.length && !found; i++) { var q = this.players[i]; if (q.online === false && n(q.name) === n(h.name)) { found = q; if (this.chef === q.pid) this.chef = h.pid; q.pid = h.pid; } }
      if (found) {                       // reconnexion : on garde son score et sa place
        found.name = h.name || found.name;
        found.avatar = h.avatar || found.avatar;
        found.online = true; found.veille = false;
      } else {
        this.players.push({ pid: h.pid, name: h.name || '', avatar: h.avatar, online: true, gorgees: 0 });
      }
      if (root.clampTurn) root.clampTurn();
      this.pushState();
      if (h.pid === this.chef && h.pid !== this.me.pid) this._passer(h.pid);   // le créateur est revenu : il reprend la main
    },
    _hello: function () { this.transport.broadcast('hello', { pid: this.me.pid, name: this.me.name, avatar: this.me.avatar }); },

    /* --- relais d'hôte --- */
    _role: function (hote) { this.isHost = hote; store('session', { code: this.code, isHost: hote, at: Date.now() }); },
    _passer: function (pid) {
      this.term++; this.hostPid = pid; this.pushState(); this._role(false); this._vu = Date.now(); this.onUpdate && this.onUpdate();
    },
    _prendre: function () {
      var moi = this.me.pid, on = this._online;
      this.term++; this.hostPid = moi; this._role(true); this._stateVersion = Math.max(Date.now(), this._stateVersion + 1);
      this.players.forEach(function (p) { p.online = p.pid === moi || !!on[p.pid]; if (p.pid === moi) p.veille = false; });
      this.pushState(); this.transport.broadcast('rollcall', {});
    },
    _onPouls: function (p) {
      if (!p || !p.h) return;
      if (this.isHost) { if (p.h === this.me.pid) return; if (this._bat(p.t, p.h)) this._hello(); else this.pushState(); return; }
      if ((p.t || 0) < this.term) return;
      this._vu = Date.now();
      if (p.h !== this.hostPid || p.t > this.term || p.v > this._stateVersion) this._hello();      // un état nous a échappé
    },
    _bat: function (t, h) { t = t || 0; return t > this.term || (t === this.term && h < this.hostPid); },
    /* Une fois toutes les 2 s : l'hôte donne signe de vie, les autres vérifient qu'il est là */
    _veiller: function () {
      var self = this; clearInterval(this._tic); this._battement = 0; this._absent = 0; this._dodo = {};
      this._tic = setInterval(function () {
        if (!self.active || (root.document && root.document.hidden)) { self._absent = 0; return; }
        var t = Date.now();
        self._relancer(t);
        if (self.lien !== 'ok') return;
        if (self.isHost) { if (t - self._battement > 8000) { self._battement = t; self.transport.broadcast('pouls', { h: self.me.pid, t: self.term, v: self._stateVersion }); } return; }
        if (!self._recu) { self._hello(); if (t - self._vu > 5000 && !self.seul) { self.seul = true; self.onUpdate && self.onUpdate(); } if (t - self._vu > 9000) self._reveiller(); return; }
        var h = self.players.filter(function (p) { return p.pid === self.hostPid; })[0];
        var parti = !h || !self._online[self.hostPid] || h.veille, muet = t - self._vu > 20000;
        if (!parti && !muet) { self._absent = 0; return; }
        if (!self._absent) { self._absent = t; self._hello(); return; }
        // hors partie (salon, choix du jeu), l'hôte est souvent en train d'envoyer le lien : on lui laisse le temps
        var rang = self.players.filter(function (p) { return p.pid !== self.hostPid && !p.veille && (self._online[p.pid] || p.pid === self.me.pid); }).map(function (p) { return p.pid; }).indexOf(self.me.pid);
        if (rang < 0 || t - self._absent < (self.calme && self.calme() ? 60000 : 10000) + rang * 4000) return;
        self._absent = t; var T = self.transport, term = self.term;
        T.vivant(self.me).then(function (ok) { if (!self.active || self.isHost || self.transport !== T || self.term !== term) return; if (ok) self._prendre(); else self._perdu(); });
      }, 2000);
    },
    /* Personne ne répond et on a gardé la partie en mémoire (tout le monde avait verrouillé) : on la rallume */
    _reveiller: function () {
      var s = this.snapSauve(this.code), autres = this._online, moi = this.me.pid;
      if (!s || !s.__players.some(function (p) { return p.pid === moi; }) || Object.keys(autres).some(function (k) { return k < moi; })) return;
      this.term = s.__term || 0; this.chef = s.__chef || moi; this._recu = true; this.seul = false; this._stateVersion = s.__v || 0;
      this._applyNow(s); this._prendre();
    },

    /* --- drapeau « veille » : écran verrouillé ou app en arrière-plan --- */
    _dodo: {},
    veille: function (on) {
      if (!this.active) return;
      if (on && !this._dormi) this._dormi = Date.now();
      try { this.transport.broadcast('veille', { pid: this.me.pid, on: on }); } catch (e) {}
    },
    _onVeille: function (v) {
      if (!v || !v.pid) return;
      var self = this, poser = function () {
        var p = self.players.filter(function (x) { return x.pid === v.pid; })[0]; if (!p || !!p.veille === !!v.on) return;
        p.veille = !!v.on; if (self.isHost) self.pushState(); else self.onUpdate && self.onUpdate();
      };
      clearTimeout(this._dodo[v.pid]); if (v.on) this._dodo[v.pid] = setTimeout(poser, 4000); else poser();   // un aller-retour rapide ne se voit pas
    },
    _onBye: function (b) {
      if (!b || !b.pid) return;
      for (var i = 0; i < this.players.length; i++) if (this.players[i].pid === b.pid) { if (this.isHost && this.calme && this.calme('salon')) this.players.splice(i, 1); else this.players[i].online = false; break; }
      if (this.isHost) this.pushState(); else this.onUpdate && this.onUpdate();
    },

    /* --- présence : qui est réellement connecté --- */
    _onPresence: function (online) {
      var changed = false; this._online = online;
      this.players.forEach(function (p) {
        var on = !!online[p.pid]; if (!on && p.veille) { p.veille = false; changed = true; }
        if (p.online !== on) { p.online = on; changed = true; }
      });
      if (changed) { if (this.isHost) this.pushState(); else this.onUpdate && this.onUpdate(); }
    },

    /* --- l'hôte diffuse l'état complet --- */
    pushState: function () {
      if (!this.isHost) return;
      this._stateVersion++;
      var snap = this.snapshot ? this.snapshot() : {};
      snap.__v = this._stateVersion;
      snap.__players = this.players;
      snap.__code = this.code; snap.__term = this.term; snap.__host = this.hostPid; snap.__chef = this.chef;
      store('snap', snap);
      this.transport.broadcast('state', snap);
      this.onUpdate && this.onUpdate();
    },

    /* --- un invité reçoit l'état --- */
    _applyState: function (s) {
      if (!s || (s.__code && s.__code !== this.code)) return;
      var t = s.__term || 0, h = s.__host || null, moi = this.me.pid, etaisHote = this.isHost;
      if (etaisHote) {                               // deux hôtes : le relais le plus récent l'emporte
        if (h === moi || !this._bat(t, h)) { if (h !== moi && Date.now() - (this._rappel || 0) > 1500) { this._rappel = Date.now(); this.pushState(); } return; }
        this._role(false);
      } else if (t < this.term || (t === this.term && this.hostPid && h > this.hostPid)) return;
      if (t !== this.term || h !== this.hostPid) this._stateVersion = 0;
      this.term = t; this.hostPid = h; this.chef = s.__chef || h; this._vu = Date.now(); this._absent = 0; this._recu = true; this.seul = false;
      if (s.__v && s.__v <= this._stateVersion) return;  // ignore les paquets en retard
      this._stateVersion = s.__v || 0;
      store('snap', s);
      if (h === moi) { this._role(true); this._applyNow(s); this._battement = 0; return; }   // on nous rend la main
      if (etaisHote) this._hello();                  // on se signale au nouvel hôte
      // Si on vient de montrer le clic de l'acteur, on laisse l'écho se voir
      // (~350ms) avant de changer l'écran ; seul le dernier état retenu compte.
      var hold = (typeof window !== 'undefined' && window.__fxAt) ? (360 - (Date.now() - window.__fxAt)) : 0;
      if (hold > 30) {
        var self = this;
        self._heldState = s;
        clearTimeout(self._holdTimer);
        self._holdTimer = setTimeout(function () {
          var st = self._heldState; self._heldState = null;
          if (typeof window !== 'undefined') window.__fxAt = 0;
          if (st) self._applyNow(st);
        }, hold);
        return;
      }
      this._applyNow(s);
    },
    _applyNow: function (s) {
      // Un état plus ancien pourrait encore attendre dans le timer de retenue :
      // on l'annule, sinon il écraserait celui-ci après coup.
      clearTimeout(this._holdTimer); this._heldState = null;
      // IMPORTANT : on modifie le tableau en place. Le jeu garde une référence
      // (S.players === Room.players) ; le réassigner casserait ce lien.
      this.players.length = 0;
      (s.__players || []).forEach(function (p) { this.players.push(p); }, this);
      this.applyState && this.applyState(s);
      this.onUpdate && this.onUpdate();
    },

    /* --- un invité demande une action ; seul l'hôte l'exécute --- */
    act: function (type, payload) {
      if (this.isHost) { this._onAction({ pid: this.me.pid, type: type, payload: payload }); return; }
      var a = { pid: this.me.pid, type: type, payload: payload, id: uid(), at: Date.now(), n: 0 };
      this._attente[a.id] = a; this.transport.broadcast('action', a);
    },
    /* Un clic perdu dans une coupure repart tout seul pendant 8 s ; l'hôte ne l'exécute qu'une fois */
    _relancer: function (t) {
      var A = this._attente;
      for (var k in A) { if (t - A[k].at > 8000 || this.isHost) delete A[k]; else if (t - A[k].at > 1500 && this.lien === 'ok') this.transport.broadcast('action', A[k]); }
    },
    /* --- écho cosmétique de l'interaction (jamais bloquant) --- */
    fx: function (payload) {
      try { if (this.active && this.transport && this.transport.broadcast) this.transport.broadcast('fx', payload); } catch (e) {}
    },
    _onAction: function (a) {
      if (!this.isHost || !a) return;
      if (a.id) {
        this.transport.broadcast('ack', { id: a.id });
        if (this._traites.indexOf(a.id) >= 0) return;
        this._traites.push(a.id); if (this._traites.length > 200) this._traites.shift();
      }
      this.handleAction && this.handleAction(a);
    },

    leave: function () {
      var self = this;
      var t = this.transport, moi = this.me.pid, etait = this.active, on = this._online;
      if (etait && t.mode === 'online') {
        // L'hôte qui part confie la partie à un joueur présent ; sa place et ses gorgées restent gardées
        if (this.isHost) { var s = this.players.filter(function (p) { return p.pid !== moi && on[p.pid] && !p.veille; })[0]; if (s) { this.chef = s.pid; this._passer(s.pid); } }
        t.broadcast('bye', { pid: moi });
      }
      if (etait) store('retour', this._recu ? { code: this.code, at: Date.now() } : null);
      clearInterval(this._tic); clearTimeout(this._retente); clearTimeout(this._holdTimer); this._heldState = null; this._attente = {};
      this.active = false; this.code = null; this.isHost = false; this.players.length = 0; this.lien = 'ok'; this.seul = false; this.hostPid = null; this._reprise = false;
      this.transport = new LocalTransport();
      store('session', null);
      return t.leave ? t.leave() : Promise.resolve();
    },

    /* --- Resynchronisation après un retour d'arrière-plan / une coupure réseau ---
       L'écran qui se rallume doit retrouver la partie exactement où elle en est,
       et les autres doivent le revoir "en ligne" sans qu'il ait rien à faire. --- */
    resync: function () {
      if (!this.active || !this.transport || this.transport.mode !== 'online') return;
      if (this._reprise) return;
      if (this._dormi && Date.now() - this._dormi > 3000) this._etat('perdu');   // après une vraie veille, l'écran date peut-être
      this._dormi = 0;
      var self = this, T = this.transport; this._reprise = true;
      T.vivant(this.me).then(function (ok) {
        if (self.transport !== T || !self.active) { self._reprise = false; return; }
        if (ok) { self._reprise = false; self._etat('ok'); self._annoncer(); } else self._rebrancher(0);
      });
    },
    _annoncer: function () { this._vu = Date.now(); this._absent = 0; this.transport.broadcast('veille', { pid: this.me.pid, on: false }); if (this.isHost) { this.transport.broadcast('rollcall', { at: Date.now() }); this.pushState(); } else this._hello(); },
    _etat: function (l) { if (this.lien === l) return; this.lien = l; this.onLien && this.onLien(l); },
    _perdu: function () {
      var self = this; if (!this.active) return; this._etat('perdu');
      clearTimeout(this._retente); this._retente = setTimeout(function () { self.resync(); }, 1200);
    },
    /* Canal mort : on en ouvre un neuf dans le même salon, aussi longtemps qu'il le faut */
    _rebrancher: function (k) {
      var self = this, vieux = this.transport; this._etat('perdu');
      try { vieux.leave(); } catch (e) {}
      this._open().then(function () {
        self._reprise = false; if (!self.active) { return; }
        self._etat('ok'); self._annoncer();
      }, function () {
        if (!self.active) { self._reprise = false; return; }
        clearTimeout(self._retente); self._retente = setTimeout(function () { if (self.active) self._rebrancher(k + 1); }, Math.min(8000, 1000 * Math.pow(2, k)));
      });
    },

    /* --- lien d'invitation --- */
    inviteURL: function () {
      var base = location.origin + location.pathname.replace(/\/[^/]*$/, '/');
      if (cfg().publicBase) base = cfg().publicBase.replace(/\/$/, '') + '/';
      return base + '?r=' + this.code;
    }
  };

  Room.identity();          // Room.me est disponible dès le chargement (jamais null)
  root.Room = Room;
  root.roomCode = roomCode;
})(typeof window !== 'undefined' ? window : globalThis);
