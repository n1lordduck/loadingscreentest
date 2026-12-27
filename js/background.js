var Duck = window.Duck || {};
window.Duck = Duck;

Duck.Background = (function () {
    var SECONDS = 9;
    var current = 0;

    function path(index) {
        var number = index + 1;
        return "assets/fundos/" + (number < 10 ? "0" : "") + number + ".jpg";
    }

    function paint(index) {
        Duck.Dom.byId("background").style.backgroundImage = "url(" + path(index) + ")";
    }

    function scheduleNext() {
        setTimeout(showNext, SECONDS * 1000);
    }

    function showNext() {
        var index = (current + 1) % Duck.Data.backgrounds;
        var image = new Image();
        image.onload = function () {
            current = index;
            paint(current);
            scheduleNext();
        };
        image.onerror = function () {
            current = index;
            scheduleNext();
        };
        image.src = path(index);
    }

    function start() {
        current = Math.floor(Math.random() * Duck.Data.backgrounds);
        paint(current);
        scheduleNext();
    }

    return { start: start };
})();
