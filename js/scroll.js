var Duck = window.Duck || {};
window.Duck = Duck;

Duck.Scroll = (function () {
    var C = {
        line: "#3b2412",
        woodDark: "#6b4220",
        wood: "#8f5c2a",
        woodLight: "#b57c3c",
        woodShine: "#d9a15a",
        gold: "#ffd23f",
        goldDark: "#c98f16",
        paperLight: "#f9edc9",
        paper: "#f0dba3",
        paperDark: "#dcbd7e",
        paperShade: "#c19d5c",
        stain: "#e4c98c"
    };

    var ROLL = 9;
    var ROD_BANDS = [C.line, C.woodDark, C.wood, C.woodLight, C.woodShine, C.woodLight, C.wood, C.woodDark, C.line];
    var MARGIN = 4;

    function rect(ctx, color, x, y, w, h) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, w, h);
    }

    function drawRod(ctx, y, w) {
        var i;
        for (i = 0; i < ROLL; i++) rect(ctx, ROD_BANDS[i], 3, y + i, w - 6, 1);
        for (i = 0; i < ROLL; i++) {
            var band = ROD_BANDS[i];
            var cap = i === 0 || i === ROLL - 1 ? C.line : (i < 3 || i > 5 ? C.goldDark : C.gold);
            rect(ctx, cap, 0, y + i, 3, 1);
            rect(ctx, cap, w - 3, y + i, 3, 1);
            if (i > 0 && i < ROLL - 1) {
                rect(ctx, C.line, 0, y + i, 1, 1);
                rect(ctx, C.line, w - 1, y + i, 1, 1);
            }
            if (band === C.woodShine) {
                rect(ctx, C.paperLight, 6, y + i, 5, 1);
            }
        }
        rect(ctx, C.line, 1, y, 1, 1);
        rect(ctx, C.line, w - 2, y, 1, 1);
    }

    function edgeInset(y, side) {
        var wave = Math.sin(y * 0.55 + side * 2.1) + Math.sin(y * 0.23 + side);
        return wave > 0.9 ? 1 : 0;
    }

    function drawPaper(ctx, w, h) {
        var top = ROLL - 2;
        var bottom = h - ROLL + 2;
        var left = MARGIN;
        var right = w - MARGIN;
        for (var y = top; y < bottom; y++) {
            var l = left + edgeInset(y, 0);
            var r = right - edgeInset(y, 1);
            rect(ctx, C.line, l - 1, y, 1, 1);
            rect(ctx, C.line, r, y, 1, 1);
            rect(ctx, C.paper, l, y, r - l, 1);
            rect(ctx, C.paperDark, l, y, 2, 1);
            rect(ctx, C.paperDark, r - 2, y, 2, 1);
            rect(ctx, C.paperShade, l, y, 1, 1);
            rect(ctx, C.paperShade, r - 1, y, 1, 1);
            rect(ctx, C.paperLight, l + 3, y, (r - l) - 6, 1);
        }
        rect(ctx, C.paperLight, left + 3, top, right - left - 6, 1);
    }

    function drawShadows(ctx, w, h) {
        var span = w - MARGIN * 2 - 2;
        for (var d = 0; d < 3; d++) {
            for (var x = 0; x < span; x++) {
                if ((x + d) % 2 === 0) {
                    rect(ctx, C.paperShade, MARGIN + 1 + x, ROLL - 1 + d, 1, 1);
                    rect(ctx, C.paperShade, MARGIN + 1 + x, h - ROLL - 1 - d, 1, 1);
                }
            }
        }
    }

    function drawStains(ctx, w, h) {
        var seed = 7;
        for (var i = 0; i < Math.floor(h / 6); i++) {
            seed = (seed * 9301 + 49297) % 233280;
            var x = MARGIN + 3 + Math.floor((seed / 233280) * (w - MARGIN * 2 - 8));
            seed = (seed * 9301 + 49297) % 233280;
            var y = ROLL + 2 + Math.floor((seed / 233280) * (h - ROLL * 2 - 4));
            rect(ctx, C.stain, x, y, 2, 1);
            if (i % 3 === 0) rect(ctx, C.stain, x + 1, y + 1, 1, 1);
        }
    }

    function draw(canvas, logicalW, logicalH, scale) {
        var src = document.createElement("canvas");
        src.width = logicalW;
        src.height = logicalH;
        var ctx = src.getContext("2d");
        drawPaper(ctx, logicalW, logicalH);
        drawShadows(ctx, logicalW, logicalH);
        drawStains(ctx, logicalW, logicalH);
        drawRod(ctx, 0, logicalW);
        drawRod(ctx, logicalH - ROLL, logicalW);

        canvas.width = logicalW * scale;
        canvas.height = logicalH * scale;
        var out = canvas.getContext("2d");
        Duck.Sprites.disableSmoothing(out);
        out.clearRect(0, 0, canvas.width, canvas.height);
        out.drawImage(src, 0, 0, canvas.width, canvas.height);
    }

    function textArea(logicalW, logicalH) {
        return { x: MARGIN + 4, y: ROLL + 3, w: logicalW - (MARGIN + 4) * 2, h: logicalH - (ROLL + 3) * 2 };
    }

    return { draw: draw, textArea: textArea, ROLL: ROLL };
})();
