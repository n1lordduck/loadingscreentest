var Duck = window.Duck || {};
window.Duck = Duck;

(function () {
    var Sprites = Duck.Sprites;

    function paintStatic(px) {
        var small = Math.max(1, Math.floor(px / 2));
        Sprites.paintInto(document.getElementById("title-duck"), "duck_idle", px);
        Sprites.paintInto(document.getElementById("sound-icon"), Duck.Music.isMuted() ? "speaker_off" : "speaker_on", small);
        document.documentElement.style.fontSize = Math.round(px * 5) + "px";
    }

    function fillText(id, text) {
        var el = document.getElementById(id);
        el.innerHTML = "";
        el.appendChild(document.createTextNode(text));
    }

    function bindSound() {
        var button = document.getElementById("sound-button");
        button.onclick = function () {
            Duck.Music.toggleMute();
            paintStatic(Duck.Scene.scale());
        };
    }

    function unlockAudioOnInput() {
        var events = ["mousedown", "keydown", "mousemove", "touchstart"];
        function unlock() {
            Duck.Music.resume();
            for (var i = 0; i < events.length; i++) {
                document.removeEventListener(events[i], unlock);
            }
        }
        for (var i = 0; i < events.length; i++) {
            document.addEventListener(events[i], unlock);
        }
    }

    Duck.onScaleChanged = function (px) {
        paintStatic(px);
        if (Duck.Rules.ready) Duck.Rules.layout(px);
        if (Duck.Update.ready) Duck.Update.layout(px);
        if (Duck.Notice.ready) Duck.Notice.layout();
        if (Duck.Partner.ready) Duck.Partner.layout();
        if (Duck.Loading.ready) Duck.Loading.repaint();
    };

    function step(fn) {
        try {
            fn();
        } catch (error) {
            if (window.DuckLog) window.DuckLog.push("boot: " + (error && error.message ? error.message : error));
        }
    }

    function boot() {
        step(function () {
            fillText("title-sub", Duck.Theme.current().subtitle);
            fillText("discord", Duck.Data.discord);
        });
        step(function () { Duck.Scene.start(document.getElementById("scene")); });
        step(function () { Duck.Rules.start(); Duck.Rules.ready = true; });
        step(function () { Duck.Update.start(); Duck.Update.ready = true; Duck.Update.layout(Duck.Scene.scale()); });
        step(function () { Duck.Notice.start(); Duck.Notice.ready = true; Duck.Notice.layout(); });
        step(function () { Duck.Partner.start(); Duck.Partner.ready = true; Duck.Partner.layout(); });
        step(function () { Duck.Loading.start(); Duck.Loading.ready = true; });
        step(function () { bindSound(); unlockAudioOnInput(); });
        step(function () { Duck.Music.start(); });
        step(function () { paintStatic(Duck.Scene.scale()); });
    }

    boot();

    Sprites.load(function () {
        Sprites.applyTints(Duck.Theme.current().tints);
        Sprites.applyAliases(Duck.Theme.current().aliases || {});
        Duck.Scene.invalidate();
        Duck.onScaleChanged(Duck.Scene.scale());
    });
})();
