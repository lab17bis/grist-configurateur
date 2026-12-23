/*
 * grist-configurateur : une seule adresse pour ajouter n'importe quel widget du Lab 17 bis dans Grist.
 *
 * Dans une vue Grist, le configurateur affiche la liste des widgets (widgets.json). Au choix d'un widget, il remplace
 * l'adresse de sa propre vue par celle du widget choisi : la vue devient exactement celle qu'on aurait obtenue en
 * collant l'adresse du widget à la main. Aucun cadre dans un cadre, aucune option ajoutée : le configurateur disparaît.
 *
 * Pour retrouver sa vue parmi celles du document, le configurateur cherche les vues personnalisées qui portent sa propre
 * adresse. S'il y en a une seule, c'est la sienne. S'il y en a plusieurs, il demande dans quelle page installer le widget.
 * Il faut l'accès complet au document.
 * Hors de Grist (page ouverte directement), la liste propose d'ouvrir la démonstration de chaque widget.
 */
(function () {
  'use strict';
  var DEMO = window.self === window.top;
  var liste = document.getElementById('lw-liste'), zoneMessage = document.getElementById('lw-message');
  var catalogue = null;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function message(type, html) {
    zoneMessage.innerHTML = html ? '<div class="fr-alert fr-alert--sm fr-alert--' + type + ' fr-mb-3w" role="' + (type === 'error' ? 'alert' : 'status') + '"><p>' + html + '</p></div>' : '';
  }
  function adresseSure(u) {
    try { var x = new URL(u); return x.protocol === 'https:' && x.hostname === 'lab17bis.github.io' ? x.href : ''; } catch (e) { return ''; }
  }
  // Adresse du configurateur sans paramètres ni « index.html », pour la comparer à celle des vues.
  function normale(u) {
    try { var x = new URL(u, location.href); return (x.origin + x.pathname).replace(/index\.html$/, '').replace(/\/?$/, '/'); } catch (e) { return ''; }
  }
  // Dépôt d'une adresse de widget (grist-carte, grist-budget…), ou '' si ce n'est pas un widget de la liste.
  function depotDe(u) { u = adresseSure(u); return u ? new URL(u).pathname.split('/')[1] || '' : ''; }
  // Widgets déjà posés dans une vue du document : { 'grist-carte': true }
  var presents = {};
  function urlDe(s) {
    try { var o = JSON.parse(s.options || '{}'), v = typeof o.customView === 'string' ? JSON.parse(o.customView) : (o.customView || {}); return v.url || ''; } catch (e) { return ''; }
  }
  function relever(sections) {
    presents = {};
    lignes(sections).forEach(function (s) { var d = s.parentKey === 'custom' && depotDe(urlDe(s)); if (d) presents[d] = true; });
  }
  function lignes(c) {
    var ids = c.id || [], r = [];
    for (var i = 0; i < ids.length; i++) { var l = {}; Object.keys(c).forEach(function (k) { l[k] = c[k][i]; }); r.push(l); }
    return r;
  }

  function rendre() {
    var h = DEMO ? '<p>Dans Grist, ajoutez une vue <strong>Personnalisée</strong> avec l\'adresse de cette page et l\'<strong>accès complet au document</strong> : elle propose ces widgets, et le widget choisi prend sa place. Ici, hors de Grist, chaque widget s\'ouvre en démonstration, avec des données fictives.</p>' :
      '<p>Choisissez le widget à installer dans cette vue. Il remplace cette liste : la vue garde ensuite l\'adresse du widget, comme si vous l\'aviez saisie vous-même. Pour changer de widget plus tard, remettez l\'adresse de cette page dans le panneau de la vue (<em>Widget personnalisé › URL</em>).</p>';
    // Une seule grille, rangée par catégorie (l'usage principal du widget) ; la catégorie est rappelée sur chaque carte.
    var rang = function (w) { var i = (catalogue.categories || []).indexOf(w.categorie); return i < 0 ? 999 : i; };
    var ws = catalogue.widgets.map(function (w, i) { return { w: w, i: i }; })
      .sort(function (a, b) { return rang(a.w) - rang(b.w) || a.i - b.i; })
      .map(function (x) { return x.w; });
    h += '<ul class="lw-grille">';
    ws.forEach(function (w) {
      var u = adresseSure(w.adresse);
      if (!u) return;
      // Hors de Grist, une page de réglage ne montre qu'un message : la fiche peut donner une adresse de démonstration.
      var ud = adresseSure(w.demo) || u;
      h += '<li><div class="lw-carte">' + (w.categorie ? '<p class="fr-tag fr-tag--sm lw-categorie">' + esc(w.categorie) + '</p>' : '') +
        (presents[depotDe(u)] ? '<p class="fr-badge fr-badge--sm fr-badge--info fr-badge--no-icon lw-present">Déjà dans ce document</p>' : '') +
        '<h2 class="fr-h6">' + esc(w.nom) + '</h2><p class="fr-text--sm">' + esc(w.description) + '</p>' +
        (w.cree ? '<p class="fr-text--xs lw-cree">' + esc(w.cree) + '</p>' : '') +
        (DEMO ? '<a class="fr-btn fr-btn--sm fr-btn--secondary" href="' + esc(ud) + '" target="_blank" rel="noopener" title="Démonstration : ' + esc(w.nom) + ' - nouvelle fenêtre">Voir la démonstration</a>' :
          '<button type="button" class="fr-btn fr-btn--sm" data-widget="' + esc(w.id) + '">Utiliser ce widget<span class="fr-sr-only"> : ' + esc(w.nom) + '</span></button>') +
        '</div></li>';
    });
    h += '</ul>';
    liste.innerHTML = h;
  }

  // Vues du document qui portent l'adresse du configurateur, avec le nom de leur page.
  function vuesConfigurateur() {
    var moi = normale(location.href);
    return Promise.all([grist.docApi.fetchTable('_grist_Views_section'), grist.docApi.fetchTable('_grist_Views')]).then(function (t) {
      var pages = {}; lignes(t[1]).forEach(function (v) { pages[v.id] = v.name; });
      return lignes(t[0]).filter(function (s) {
        return s.parentKey === 'custom' && normale(urlDe(s)) === moi;
      }).map(function (s) { return { section: s, page: pages[s.parentId] || 'Page sans nom', titre: String(s.title || '').trim() }; });
    });
  }
  function boutons(actifs) { Array.prototype.forEach.call(liste.querySelectorAll('button[data-widget]'), function (b) { b.disabled = !actifs; }); }

  // Remplace l'adresse de la vue par celle du widget choisi. Plusieurs vues utilisent le configurateur : la personne
  // indique laquelle est devant elle (un widget ne connaît pas sa propre vue).
  function installer(w, idVue) {
    var u = adresseSure(w.adresse);
    boutons(false);
    message('info', 'Installation de « ' + esc(w.nom) + ' »…');
    return vuesConfigurateur().then(function (vues) {
      var trouvees = idVue ? vues.filter(function (v) { return v.section.id === idVue; }) : vues;
      if (trouvees.length > 1) { choisirVue(w, trouvees); return null; }
      if (!trouvees.length) throw new Error('vue introuvable');
      var s = trouvees[0].section, o = JSON.parse(s.options || '{}'), cv = {};
      try { cv = typeof o.customView === 'string' ? JSON.parse(o.customView) : (o.customView || {}); } catch (e) { cv = {}; }
      cv.url = u; cv.mode = 'url'; cv.access = w.acces || cv.access || 'full'; cv.widgetOptions = null; cv.widgetId = null; cv.widgetDef = null; cv.pluginId = ''; cv.sectionId = '';
      o.customView = JSON.stringify(cv);
      var maj = { options: JSON.stringify(o) };
      if (!String(s.title || '').trim()) maj.title = w.nom;
      // Grist recharge la vue avec la nouvelle adresse : le configurateur disparaît (sauf si la personne a choisi une autre vue).
      return grist.docApi.applyUserActions([['UpdateRecord', '_grist_Views_section', s.id, maj]]).then(function () {
        boutons(true);
        message('success', '« ' + esc(w.nom) + ' » est installé dans la page « ' + esc(trouvees[0].page) + ' ».');
      });
    }).catch(function (err) {
      boutons(true);
      var droits = /access|permission|droit|denied|blocked/i.test(String((err && err.message) || err));
      message('error', (droits ? 'Grist a refusé la modification de la vue : il faut pouvoir modifier la structure du document (propriétaire ou éditeur) et l\'accès complet au document.' :
        'La vue n\'a pas pu être modifiée automatiquement.') +
        ' Vous pouvez le faire à la main : dans le panneau de la vue (<em>Widget personnalisé</em>), remplacez l\'adresse par <code class="lw-adresse">' + esc(u) + '</code>, puis accordez l\'accès complet.');
    });
  }
  function choisirVue(w, vues) {
    boutons(true);
    zoneMessage.innerHTML = '<div class="fr-callout fr-mb-3w"><h2 class="fr-callout__title fr-h6" tabindex="-1" id="lw-choix">Où installer « ' + esc(w.nom) + ' » ?</h2>' +
      '<p class="fr-callout__text fr-text--sm">Plusieurs vues de ce document utilisent le configurateur. Choisissez la page où vous êtes.</p><ul class="fr-btns-group fr-btns-group--sm fr-btns-group--inline fr-mt-2w">' +
      vues.map(function (v, i) {
        var meme = vues.filter(function (x) { return x.page === v.page; }).length > 1;
        return '<li><button type="button" class="fr-btn fr-btn--secondary" data-vue="' + v.section.id + '" data-pour="' + esc(w.id) + '">' + esc(v.page) + (v.titre ? ' : ' + esc(v.titre) : meme ? ' (vue ' + (i + 1) + ')' : '') + '</button></li>';
      }).join('') + '</ul></div>';
    var t = document.getElementById('lw-choix'); if (t) t.focus();
  }
  zoneMessage.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-vue]');
    if (!b || !catalogue) return;
    var w = catalogue.widgets.filter(function (x) { return x.id === b.getAttribute('data-pour'); })[0];
    if (w) installer(w, Number(b.getAttribute('data-vue')));
  });

  liste.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-widget]');
    if (!b || !catalogue) return;
    var w = catalogue.widgets.filter(function (x) { return x.id === b.getAttribute('data-widget'); })[0];
    if (w) installer(w);
  });

  fetch('widgets.json').then(function (r) { return r.json(); }).then(function (j) {
    catalogue = j;
    if (DEMO) { rendre(); return; }
    grist.ready({ requiredAccess: 'full' });
    // Sans accès complet, Grist refuse la lecture des vues : le configurateur le dit au lieu d'échouer au clic.
    return grist.docApi.fetchTable('_grist_Views_section').then(function (t) { relever(t); rendre(); }, function () {
      liste.innerHTML = '';
      message('warning', 'Le configurateur a besoin de l\'<strong>accès complet au document</strong> pour installer un widget dans cette vue. Accordez-le dans le panneau de droite (<em>Widget personnalisé › Accès</em>).');
    });
  }).catch(function () { liste.innerHTML = ''; message('error', 'Liste des widgets illisible. Rechargez la page.'); });
})();
