var Duck = window.Duck || {};
window.Duck = Duck;

Duck.Qr = (function () {
    var QUIET_MODULES = 2;
    var PLACEHOLDER_SIZE = 25;

    function rootFontPx() {
        return parseFloat(document.documentElement.style.fontSize) || 16;
    }

    function finderRows() {
        var rows = [];
        for (var y = 0; y < PLACEHOLDER_SIZE; y++) {
            var line = "";
            for (var x = 0; x < PLACEHOLDER_SIZE; x++) {
                line += inFinder(x, y) ? "1" : (inCross(x, y) ? "1" : "0");
            }
            rows.push(line);
        }
        return rows;
    }

    function inFinder(x, y) {
        var corners = [[0, 0], [PLACEHOLDER_SIZE - 7, 0], [0, PLACEHOLDER_SIZE - 7]];
        for (var i = 0; i < corners.length; i++) {
            var dx = x - corners[i][0];
            var dy = y - corners[i][1];
            if (dx < 0 || dy < 0 || dx > 6 || dy > 6) continue;
            var ring = dx === 0 || dy === 0 || dx === 6 || dy === 6;
            var core = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4;
            return ring || core;
        }
        return false;
    }

    function inCross(x, y) {
        return (x + y) % 2 === 0 && x > 8 && x < 16 && y > 8 && y < 16;
    }

    function rows(list) {
        return list && list.length ? list : finderRows();
    }

    function draw(canvas, list, remSize) {
        var data = rows(list);
        var total = data.length + QUIET_MODULES * 2;
        var cell = Math.max(2, Math.floor(remSize * rootFontPx() / total));
        canvas.width = canvas.height = total * cell;
        var ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#101828";
        for (var y = 0; y < data.length; y++) {
            for (var x = 0; x < data[y].length; x++) {
                if (data[y].charAt(x) === "1") ctx.fillRect((x + QUIET_MODULES) * cell, (y + QUIET_MODULES) * cell, cell, cell);
            }
        }
    }

    return { draw: draw, rows: rows };
})();
