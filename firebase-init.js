/* שכבת חיבור: מחליפה את claude.use('db') במסד Firestore חיצוני עם כניסה בקוד גישה. */
(function () {
  'use strict';
  var cfg = window.FIREBASE_CONFIG || {};
  var configured = cfg.apiKey && cfg.apiKey.indexOf('PASTE_') !== 0;
  var resolveDb, rejectDb;
  window.__dbReady = new Promise(function (res, rej) { resolveDb = res; rejectDb = rej; });
  window.claude = { use: function (n) { return n === 'db' ? window.__dbReady : Promise.resolve(null); } };

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }

  function ui(html) {
    var o = document.getElementById('bg-login');
    if (!o) {
      o = document.createElement('div'); o.id = 'bg-login';
      o.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#f47727;display:flex;align-items:center;justify-content:center;padding:20px;font-family:Heebo,system-ui,sans-serif;direction:rtl';
      document.addEventListener('DOMContentLoaded', function () { document.body.appendChild(o); });
      if (document.body) document.body.appendChild(o);
    }
    o.innerHTML = '<div style="background:#fff;border-radius:16px;padding:24px;max-width:340px;width:100%;box-shadow:0 8px 30px rgba(0,0,0,.25);text-align:center">' +
      '<img src="icon-192.png" alt="BAGIRA" width="96" height="96" style="border-radius:20px;margin-bottom:8px">' +
      '<h2 style="margin:4px 0 14px;font-size:20px;color:#14191c">BAGIRA Command &amp; Control</h2>' + html + '</div>';
    return o;
  }
  function done() { var o = document.getElementById('bg-login'); if (o) o.remove(); }

  if (!configured) {
    ui('<p style="color:#b00020">האפליקציה עדיין לא חוברה ל-Firebase.<br>יש למלא את firebase-config.js (ראה SETUP.md).</p>');
    rejectDb(new Error('not configured'));
    return;
  }

  firebase.initializeApp(cfg);
  var auth = firebase.auth(), db = firebase.firestore();
  try { db.enablePersistence({ synchronizeTabs: true }).catch(function () {}); } catch (e) {}

  function showLogin(msg, dev) {
    var o = ui(
      '<p style="margin:0 0 10px;color:#56636c;font-size:14px">הזינו את קוד הגישה שקיבלתם</p>' +
      (dev ? '<input id="bg-mail" type="email" autocomplete="username" placeholder="אימייל מפתח" style="width:100%;box-sizing:border-box;padding:12px;margin-bottom:8px;border:1px solid #d8dee2;border-radius:10px;font-size:16px;text-align:center">' : '') +
      '<input id="bg-code" type="password" autocomplete="current-password" placeholder="' + (dev ? 'סיסמה' : 'קוד גישה') + '" style="width:100%;box-sizing:border-box;padding:12px;border:1px solid #d8dee2;border-radius:10px;font-size:16px;text-align:center">' +
      '<div id="bg-err" style="color:#b00020;font-size:13px;min-height:18px;margin:8px 0">' + (msg || '') + '</div>' +
      '<button id="bg-go" style="width:100%;padding:12px;border:0;border-radius:10px;background:#f47727;color:#fff;font-size:16px;font-weight:700;cursor:pointer">כניסה</button>' +
      '<div style="margin-top:12px"><a href="#" id="bg-dev" style="font-size:12px;color:#8a98a1">' + (dev ? 'כניסה עם קוד גישה' : 'כניסת מפתח') + '</a></div>');
    var go = function () {
      var code = o.querySelector('#bg-code').value, mail = dev ? o.querySelector('#bg-mail').value.trim() : window.BAGIRA_TEAM_EMAIL;
      if (!code || !mail) return;
      o.querySelector('#bg-go').disabled = true;
      auth.signInWithEmailAndPassword(mail, code).catch(function (e) {
        showLogin(e && e.code === 'auth/network-request-failed' ? 'אין חיבור לרשת' : 'קוד שגוי, נסו שוב', dev);
      });
    };
    o.querySelector('#bg-go').onclick = go;
    o.querySelector('#bg-code').onkeydown = function (e) { if (e.key === 'Enter') go(); };
    o.querySelector('#bg-dev').onclick = function (e) { e.preventDefault(); showLogin('', !dev); };
  }

  var resolved = false;
  auth.onAuthStateChanged(function (u) {
    if (u) { done(); if (!resolved) { resolved = true; resolveDb(db); } window.BAGIRA_USER = u.email; }
    else if (!resolved) { showLogin(''); }
    else { location.reload(); }
  });
})();
