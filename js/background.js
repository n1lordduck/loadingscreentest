var Duck = window.Duck || {};
window.Duck = Duck;

Duck.Background = (function () {
    var SECONDS = 9;
    var queue = [];
    var current = -1;

    function path(index) {
        var number = index + 1;
        return "assets/fundos/" + (number < 10 ? "0" : "") + number + ".jpg";
    }

    function paint(index) {
        Duck.Dom.byId("background").style.backgroundImage = "url(" + path(index) + ")";
    }

    function shuffle(list) {
        for (var i = list.length - 1; i > 0; i--) {
            var other = Math.floor(Math.random() * (i + 1));
            var kept = list[i];
            list[i] = list[other];
            list[other] = kept;
        }
        return list;
    }

    function newRound() {
        var list = [];
        for (var i = 0; i < Duck.Data.backgrounds; i++) list.push(i);
        shuffle(list);
        if (list[list.length - 1] === current) list.reverse();
        return list;
    }

    function takeNext() {
        if (!queue.length) queue = newRound();
        current = queue.pop();
        return current;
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
