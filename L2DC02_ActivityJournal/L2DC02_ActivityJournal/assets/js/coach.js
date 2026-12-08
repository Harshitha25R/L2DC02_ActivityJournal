/* Audio narration player using pre-generated TTS MP3s in assets/audio/ with Web Speech fallback.
   Locks stage interaction until the current VO finishes playing. */
'use strict';
window.Coach = (function () {
  var voiceOn = true;
  var currentAudio = null;
  var playing = false;
  var voLocked = false;
  var playToken = 0;
  var safetyTimer = null;
  var guardBound = false;

  function stage() {
    return document.getElementById('stage');
  }

  function ensureCoachEl() {
    var st = stage();
    if (!st) return null;
    var el = document.getElementById('coach');
    if (!el) {
      el = document.createElement('div');
      el.id = 'coach';
      st.appendChild(el);
    }
    return el;
  }

  function hideGate() {
    var el = document.getElementById('coach');
    if (el) {
      el.className = '';
      el.innerHTML = '';
    }
  }

  function blockEvent(e) {
    if (!voLocked) return;
    if (e.target && e.target.closest && e.target.closest('#coach .gate')) return;
    if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
    var st = stage();
    if (st && e.target && st.contains(e.target)) {
      e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    }
  }

  function bindGuard() {
    if (guardBound) return;
    guardBound = true;
    ['pointerdown', 'mousedown', 'touchstart', 'click', 'keydown'].forEach(function (ev) {
      document.addEventListener(ev, blockEvent, true);
    });
  }

  function setLocked(on) {
    voLocked = !!on;
    var st = stage();
    if (st) {
      st.classList.toggle('vo-playing', voLocked);
      if (voLocked) st.setAttribute('aria-busy', 'true');
      else st.removeAttribute('aria-busy');
    }
    if (voLocked) bindGuard();
  }

  function clearSafety() {
    if (safetyTimer) {
      clearTimeout(safetyTimer);
      safetyTimer = null;
    }
  }

  function showGate(entry, token) {
    var el = ensureCoachEl();
    if (!el) {
      setLocked(false);
      return;
    }
    setLocked(true);
    el.className = 'on';
    el.innerHTML = '<div class="shade"></div><div class="gate"><button type="button" id="vo-gate-btn">Tap to Begin</button></div>';
    var btn = document.getElementById('vo-gate-btn');
    if (btn) {
      btn.addEventListener('click', function () {
        if (token !== playToken) return;
        hideGate();
        playEntry(entry, token);
      });
      try { btn.focus(); } catch (e) {}
    }
  }

  function finish(token) {
    if (token !== playToken) return;
    clearSafety();
    playing = false;
    currentAudio = null;
    hideGate();
    setLocked(false);
  }

  function speakFallback(text, token) {
    try {
      if (!voiceOn || !text || !window.speechSynthesis || token !== playToken) {
        finish(token);
        return;
      }
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.rate = 0.98;
      playing = true;
      setLocked(true);
      u.onend = function () { finish(token); };
      u.onerror = function () { finish(token); };
      safetyTimer = setTimeout(function () { finish(token); }, 15000);
      window.speechSynthesis.speak(u);
    } catch (e) {
      finish(token);
    }
  }

  function stop() {
    playToken++;
    clearSafety();
    playing = false;
    setLocked(false);
    hideGate();
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        currentAudio.onended = null;
        currentAudio.onerror = null;
        currentAudio.onloadedmetadata = null;
      } catch (e) {}
      currentAudio = null;
    }
    try {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    } catch (e) {}
  }

  function playEntry(entry, token) {
    if (!voiceOn || !entry || token !== playToken) {
      finish(token);
      return;
    }
    if (typeof Audio === 'undefined' || !entry.audio) {
      speakFallback(entry.text, token);
      return;
    }
    try {
      var a = new Audio(entry.audio);
      currentAudio = a;
      playing = true;
      setLocked(true);

      a.onloadedmetadata = function () {
        if (token !== playToken) return;
        if (a.duration && isFinite(a.duration) && a.duration > 0) {
          clearSafety();
          safetyTimer = setTimeout(function () { finish(token); }, Math.ceil((a.duration + 1.5) * 1000));
        }
      };
      a.onended = function () { finish(token); };
      a.onerror = function () {
        if (token !== playToken) return;
        currentAudio = null;
        speakFallback(entry.text, token);
      };

      var p = a.play();
      if (p && typeof p.catch === 'function') {
        p.catch(function () {
          if (token !== playToken) return;
          clearSafety();
          playing = false;
          currentAudio = null;
          showGate(entry, token);
        });
      }
    } catch (e) {
      currentAudio = null;
      speakFallback(entry.text, token);
    }
  }

  function playScene(sceneId) {
    stop();
    if (!voiceOn || !sceneId) return;
    var map = window.NARRATION || {};
    var entry = map[sceneId];
    if (!entry) return;
    var token = ++playToken;
    playEntry(entry, token);
  }

  return {
    preload: function () {},
    play: function (lines, o) { if (o && o.done) o.done(); },
    playScene: playScene,
    hear: function (sceneId) { playScene(sceneId); },
    stop: stop,
    active: function () { return playing; },
    locked: function () { return voLocked; },
    skip: stop,
    setVoice: function (v) { voiceOn = !!v; if (!voiceOn) stop(); }
  };
})();
