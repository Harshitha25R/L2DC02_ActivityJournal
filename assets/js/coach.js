/* Coach stub: character and voice-overs removed per project specification. */
'use strict';
window.Coach = (function () {
  var voiceOn = false;
  return {
    preload: function () {},
    play: function (lines, o) { if (o && o.done) o.done(); },
    hear: function () {},
    stop: function () {},
    active: function () { return false; },
    skip: function () {},
    setVoice: function (v) { voiceOn = !!v; }
  };
})();
