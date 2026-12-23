"""Configurateur : adresse installée dans la vue (page de réglage quand le widget en a une) et liens de démonstration.
Lancer un serveur à la racine (python3 -m http.server PORT), puis : PORT=… python3 tests/test_configurateur.py"""
import os, json
from playwright.sync_api import sync_playwright
ok = ko = 0
def verifier(nom, cond):
    global ok, ko
    print(('OK   ' if cond else 'ÉCHEC ') + nom); ok += bool(cond); ko += (not cond)
PORT = os.environ.get('PORT', 8781); base = f'http://localhost:{PORT}'
STUB = """
window.__actions = [];
window.grist = { ready: function(){}, docApi: {
  fetchTable: function(t){ if (t === '_grist_Views') return Promise.resolve({ id:[1,2], name:['Accueil','Suivi'] });
    if (window.__deux) { var o = JSON.stringify({customView: JSON.stringify({url: location.origin + '/index.html', mode:'url', access:'full'})});
      return Promise.resolve({ id:[7,8], parentKey:['custom','custom'], parentId:[1,2], title:['',''], options:[o,o] }); }
    if (window.__present) { var c = JSON.stringify({customView: JSON.stringify({url: location.origin + '/index.html'})}), j = JSON.stringify({customView: JSON.stringify({url: 'https://lab17bis.github.io/grist-projet/v1/'})});
      return Promise.resolve({ id:[7,9], parentKey:['custom','custom'], parentId:[1,2], title:['',''], options:[c,j] }); }
    return Promise.resolve({ id:[7], parentId:[1], parentKey:['custom'], title:[''],
    options:[JSON.stringify({customView: JSON.stringify({url: location.origin + '/index.html', mode:'url', access:'full'})})] }); },
  applyUserActions: function(a){ window.__actions.push(a); return Promise.resolve([]); } } };
"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--no-sandbox'])
    # 1. Hors de Grist : liens de démonstration
    pg = b.new_page(); err = []; pg.on('pageerror', lambda e: err.append(str(e)))
    pg.goto(base + '/index.html'); pg.wait_for_timeout(800)
    liens = pg.evaluate("() => Object.fromEntries(Array.from(document.querySelectorAll('.lw-carte')).map(c => [c.querySelector('h2').textContent, c.querySelector('a').href]))")
    verifier('démo du graphique : ?demo', liens['Graphiques et tableaux de bord'].endswith('/grist-graphique/v1/?demo'))
    verifier('démo du catalogue : ?demo', liens['Catalogue'].endswith('/grist-catalogue/v1/?demo'))
    verifier('démo du questionnaire : formulaire fictif', liens['Questionnaire'].endswith('/grist-questionnaire/v1/formulaire.html?demo'))
    verifier('démo des autres widgets inchangée', liens['Carte'].endswith('/grist-carte/v1/'))
    # 2. Dans Grist (faux Grist dans un cadre) : adresse installée
    h = b.new_page(); h.add_init_script(STUB)
    h.route('**/grist-plugin-api.js', lambda r: r.fulfill(status=200, content_type='text/javascript', body=''))
    h.route('**/host.html', lambda r: r.fulfill(status=200, content_type='text/html', body=f'<iframe id="f" src="{base}/index.html" style="width:1000px;height:900px"></iframe>'))
    h.goto(base + '/host.html'); h.wait_for_timeout(1200)
    fr = h.frame_locator('#f')
    for nom, fin in [('Graphiques et tableaux de bord', '/grist-graphique/v1/editeur.html'), ('Catalogue', '/grist-catalogue/v1/editeur.html'), ('Management visuel', '/grist-management/v1/')]:
        h.frames[1].evaluate("window.__actions = []")
        fr.locator('.lw-carte', has_text=nom).locator('button').first.click(); h.wait_for_timeout(700)
        acts = h.frames[1].evaluate("window.__actions")
        url = ''
        if acts:
            o = json.loads(acts[0][0][3]['options']); url = json.loads(o['customView'])['url']
        verifier(f'{nom} : la vue reçoit {fin}', url.endswith(fin))
        h.reload(); h.wait_for_timeout(1000)
    # Widget déjà posé dans une vue du document, et ce que l'installation crée
    verifier('rien de présent : aucun badge', fr.locator('.lw-present').count() == 0)
    verifier('chaque carte dit ce que l\'installation crée', fr.locator('.lw-cree').count() == fr.locator('.lw-carte').count())
    h.evaluate("0"); h.add_init_script("window.__present = true"); h.reload(); h.wait_for_timeout(1000)
    verifier('Déjà dans ce document : une seule carte', fr.locator('.lw-present').count() == 1 and fr.locator('.lw-carte:has(.lw-present) h2').inner_text() == 'Suivi de projets')
    # 3. Deux vues portent le configurateur : la personne choisit la page, et seule cette vue change
    h.frames[1].evaluate("window.__actions = []; window.__deux = true")
    fr.locator('[data-widget="carte"]').click(); h.wait_for_timeout(500)
    verifier('deux vues : rien n\'est modifié avant le choix', h.frames[1].evaluate("window.__actions.length") == 0 and fr.locator('[data-vue]').count() == 2)
    fr.locator('[data-vue]', has_text='Suivi').click(); h.wait_for_timeout(500)
    acts = h.frames[1].evaluate("window.__actions")
    verifier('deux vues : la vue choisie reçoit le widget', len(acts) == 1 and acts[0][0][2] == 8 and '/grist-carte/v1/' in acts[0][0][3]['options'])
    verifier('aucune erreur JavaScript', not err)
    b.close()
print(f'{ok} OK, {ko} échec(s)'); raise SystemExit(1 if ko else 0)
