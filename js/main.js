var Duck = window.Duck || {};
window.Duck = Duck;

(function () {
    var BASE_WIDTH = 1366;
    var BASE_HEIGHT = 768;
    var BASE_FONT = 16;

    function fitToScreen() {
        var ratio = Math.min(window.innerWidth / BASE_WIDTH, window.innerHeight / BASE_HEIGHT);
        document.documentElement.style.fontSize = BASE_FONT * ratio + "px";
    }

    function fillStaticText() {
        Duck.Dom.setText("discord", Duck.Data.discord);
        Duck.Dom.setText("partner", Duck.Data.partner);
    }

    function step(fn) {
        try {
            fn();
        } catch (error) {
            window.DuckLog.push("boot: " + (error && error.message ? error.message : error));
        }
    }

    step(fitToScreen);
    step(fillStaticText);
    step(Duck.Background.start);
    step(Duck.Loading.start);
    window.onresize = fitToScreen;
})();
