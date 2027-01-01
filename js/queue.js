var Duck = window.Duck || {};
window.Duck = Duck;

Duck.Queue = (function () {
    var KEY = "duckFundos";
    var waiting = null;
    var last = -1;

    function shuffle(list) {
        for (var i = list.length - 1; i > 0; i--) {
            var other = Duck.Random.below(i + 1);
            var kept = list[i];
            list[i] = list[other];
            list[other] = kept;
        }
        return list;
    }

    function newRound(total) {
        var list = [];
        for (var i = 0; i < total; i++) list.push(i);
        shuffle(list);
        if (list[list.length - 1] === last) list.reverse();
        return list;
    }

    function restore(total) {
        try {
            var saved = JSON.parse(window.localStorage.getItem(KEY));
            if (saved.total !== total) return [];
            last = saved.last;
            return saved.waiting;
        } catch (error) {
            return [];
        }
    }

    function save(total) {
        try {
            window.localStorage.setItem(KEY, JSON.stringify({ total: total, last: last, waiting: waiting }));
        } catch (error) {
            return;
        }
    }

    function next(total) {
        if (!waiting) waiting = restore(total);
        if (!waiting.length) waiting = newRound(total);
        last = waiting.pop();
        save(total);
        return last;
    }

    return { next: next };
})();
