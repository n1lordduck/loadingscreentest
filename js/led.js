var Duck = window.Duck || {};
window.Duck = Duck;

Duck.Led = (function () {
    var BEZEL = 4;
    var FOOT = 6;
    var OFF_COLOR = "#141926";

    function create(canvas, w, h, cell) {
        canvas.width = (w + BEZEL * 2) * cell;
        canvas.height = (h + BEZEL + FOOT) * cell;
        var buffer = document.createElement("canvas");
        buffer.width = w;
        buffer.height = h;
        return {
            canvas: canvas, ctx: canvas.getContext("2d"), w: w, h: h, cell: cell,
            read: buffer.getContext("2d"), buffer: buffer, ox: BEZEL * cell, oy: BEZEL * cell
        };
    }

    function metalGradient(ctx, width, height) {
        var grad = ctx.createLinearGradient(0, 0, 0, height);
        grad.addColorStop(0, "#5b627e");
        grad.addColorStop(0.5, "#3a4058");
        grad.addColorStop(1, "#262a3c");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
    }

    function brushStreaks(ctx, width, height) {
        for (var y = 0; y < height; y++) {
            var r = Duck.Fx.hash(y, 41);
            ctx.globalAlpha = 0.05 + r * 0.1;
            ctx.fillStyle = r > 0.5 ? "#ffffff" : "#000000";
            ctx.fillRect(0, y, width, 1);
        }
        ctx.globalAlpha = 1;
    }

    function speckles(ctx, width, height) {
        for (var i = 0; i < width * height / 40; i++) {
            ctx.globalAlpha = 0.25;
            ctx.fillStyle = Duck.Fx.hash(i, 43) > 0.5 ? "#c9d0ea" : "#0a0c14";
            ctx.fillRect(Math.floor(Duck.Fx.hash(i, 44) * width), Math.floor(Duck.Fx.hash(i, 45) * height), 1, 1);
        }
        ctx.globalAlpha = 1;
    }

    function bevel(ctx, width, height) {
        ctx.fillStyle = "#a9b2d4";
        ctx.fillRect(0, 0, width, 2);
        ctx.fillRect(0, 0, 2, height);
        ctx.fillStyle = "#0a0c14";
        ctx.fillRect(0, height - 3, width, 3);
        ctx.fillRect(width - 3, 0, 3, height);
    }

    function screw(ctx, cx, cy, r) {
        Duck.Fx.disc(ctx, cx, cy, r, "#1a1d2b");
        Duck.Fx.disc(ctx, cx - 1, cy - 1, Math.max(1, r - 1), "#8e97b8");
        Duck.Fx.rect(ctx, cx - r + 1, cy - 1, r * 2 - 1, 1, "#2a2e44");
    }

    function panelRim(screen) {
        var c = screen.cell;
        var ctx = screen.ctx;
        ctx.fillStyle = "#07090f";
        ctx.fillRect(screen.ox - c, screen.oy - c, screen.w * c + c * 2, screen.h * c + c * 2);
        ctx.fillStyle = "#6c7497";
        ctx.fillRect(screen.ox - c, screen.oy + screen.h * c + c, screen.w * c + c * 2, 1);
    }

    function label(screen, text) {
        var c = screen.cell;
        var ctx = screen.ctx;
        var y = screen.oy + screen.h * c + c * 3.8;
        ctx.font = "bold " + Math.round(c * 3.2) + "px 'Trebuchet MS', sans-serif";
        ctx.textBaseline = "middle";
        ctx.textAlign = "left";
        ctx.fillStyle = "#12141f";
        ctx.fillText(text, screen.ox + c * 6, y + 1);
        ctx.fillStyle = "#9aa3c6";
        ctx.fillText(text, screen.ox + c * 6, y);
    }

    function lamp(screen, x, color) {
        var c = screen.cell;
        var cy = screen.oy + screen.h * c + c * 3.8;
        Duck.Fx.disc(screen.ctx, x, cy, Math.max(2, Math.round(c * 0.9)), "#10131e");
        Duck.Fx.disc(screen.ctx, x, cy, Math.max(1, Math.round(c * 0.6)), color);
    }

    function drawFrame(screen, text) {
        var ctx = screen.ctx;
        var width = screen.canvas.width;
        var height = screen.canvas.height;
        var c = screen.cell;
        metalGradient(ctx, width, height);
        brushStreaks(ctx, width, height);
        speckles(ctx, width, height);
        bevel(ctx, width, height);
        panelRim(screen);
        var r = Math.max(2, Math.round(c * 0.9));
        screw(ctx, c * 2, c * 2, r);
        screw(ctx, width - c * 2, c * 2, r);
        screw(ctx, c * 2, height - c * 2, r);
        screw(ctx, width - c * 2, height - c * 2, r);
        label(screen, text);
        lamp(screen, width - c * 7, "#ff5a4a");
        lamp(screen, width - c * 10, "#4dff8a");
        screen.frame = document.createElement("canvas");
        screen.frame.width = width;
        screen.frame.height = height;
        screen.frame.getContext("2d").drawImage(screen.canvas, 0, 0);
    }

    function pixels(screen) {
        try {
            return screen.read.getImageData(0, 0, screen.w, screen.h).data;
        } catch (error) {
            return null;
        }
    }

    function color(data, i) {
        return "rgb(" + data[i] + "," + data[i + 1] + "," + data[i + 2] + ")";
    }

    function drawOff(screen) {
        var c = screen.cell;
        var gap = c >= 3 ? 1 : 0;
        screen.ctx.fillStyle = OFF_COLOR;
        for (var y = 0; y < screen.h; y++) {
            for (var x = 0; x < screen.w; x++) {
                screen.ctx.fillRect(screen.ox + x * c + gap, screen.oy + y * c + gap, c - gap, c - gap);
            }
        }
    }

    function drawLit(screen, data, pass) {
        var c = screen.cell;
        var ctx = screen.ctx;
        var gap = c >= 3 ? 1 : 0;
        for (var y = 0; y < screen.h; y++) {
            for (var x = 0; x < screen.w; x++) {
                var i = (y * screen.w + x) * 4;
                if (data[i + 3] < 110) continue;
                ctx.fillStyle = color(data, i);
                var px = screen.ox + x * c;
                var py = screen.oy + y * c;
                if (pass === 0) {
                    ctx.globalAlpha = 0.16;
                    ctx.fillRect(px - 1, py - 1, c + 2, c + 2);
                } else {
                    ctx.globalAlpha = 1;
                    ctx.fillRect(px + gap, py + gap, c - gap, c - gap);
                }
            }
        }
        ctx.globalAlpha = 1;
    }

    function sweep(screen, t) {
        var row = Math.floor((t * 9) % (screen.h + 24)) - 12;
        if (row < 0 || row >= screen.h) return;
        screen.ctx.globalAlpha = 0.14;
        screen.ctx.fillStyle = "#ffffff";
        screen.ctx.fillRect(screen.ox, screen.oy + row * screen.cell, screen.w * screen.cell, screen.cell);
        screen.ctx.globalAlpha = 1;
    }

    function paint(screen, source, t) {
        screen.read.clearRect(0, 0, screen.w, screen.h);
        screen.read.drawImage(source, 0, 0);
        var data = pixels(screen);
        screen.ctx.drawImage(screen.frame, 0, 0);
        screen.ctx.fillStyle = "#05070c";
        screen.ctx.fillRect(screen.ox, screen.oy, screen.w * screen.cell, screen.h * screen.cell);
        if (!data) {
            screen.ctx.drawImage(source, screen.ox, screen.oy, screen.w * screen.cell, screen.h * screen.cell);
            return;
        }
        drawOff(screen);
        drawLit(screen, data, 0);
        drawLit(screen, data, 1);
        sweep(screen, t);
    }

    return { create: create, drawFrame: drawFrame, paint: paint };
})();
