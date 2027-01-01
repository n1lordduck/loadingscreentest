var Duck = window.Duck || {};
window.Duck = Duck;

Duck.Background = (function () {
    var SECONDS = 9;

    function path(index) {
        var number = index + 1;
        return "assets/fundos/" + (number < 10 ? "0" : "") + number + ".jpg";
    }

    function paint(index) {
        Duck.Dom.byId("background").style.backgroundImage = "url(" + path(index) + ")";
    }

    function takeNext() {
        return Duck.Queue.next(Duck.Data.backgrounds);
    }

    function scheduleNext() {
        setTimeout(showNext, SECONDS * 1000);
    }

    function showNext() {
        var index = takeNext();
        var image = new Image();
        image.onload = function () {
            paint(index);
            scheduleNext();
        };
        image.onerror = scheduleNext;
        image.src = path(index);
    }

    function start() {
        paint(takeNext());
        scheduleNext();
    }

    return { start: start };
})();
