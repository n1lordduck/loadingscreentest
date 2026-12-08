var Duck = window.Duck || {};
window.Duck = Duck;

Duck.Bar = (function () {
    var BAR_H = 10;
    var SKY_H = 16;
    var CELL = 5;
    var MAX_PARTICLES = 90;

    var particles = [];
    var wasFinished = false;
    var burstAt = 0;
    var src = null;

    function rect(ctx, color, x, y, w, h, alpha) {
        if (w <= 0 || h <= 0) return;
        ctx.globalAlpha = alpha === undefined ? 1 : alpha;
        ctx.fillStyle = color;
        ctx.fillRect(Math.floor(x), Math.floor(y), Math.ceil(w), h);
        ctx.globalAlpha = 1;
    }

    function colors() {
        return Duck.Theme.current().bar || ["#c98f16", "#ffd23f", "#ffe98a"];
    }

    function emit(x, y, vx, vy, life, color) {
        if (particles.length >= MAX_PARTICLES) particles.shift();
        particles.push({ x: x, y: y, vx: vx, vy: vy, life: life, max: life, color: color });
    }

    function trail(headX, palette) {
        var count = 1 + Math.floor(Math.random() * 2);
        for (var i = 0; i < count; i++) {
            var color = [palette[2], "#ffffff", palette[1]][Math.floor(Math.random() * 3)];
            emit(headX, SKY_H + 2 + Math.random() * 5, -0.35 - Math.random() * 0.3, -0.25 - Math.random() * 0.5, 16 + Math.floor(Math.random() * 10), color);
        }
    }

    function burst(headX, palette) {
        var all = [palette[1], palette[2], "#ffffff", "#ff6b6b", "#7cf06a", "#6fd3ff"];
        for (var i = 0; i < 46; i++) {
            var angle = Math.random() * Math.PI;
            var speed = 0.6 + Math.random() * 1.6;
            emit(headX, SKY_H + 4, Math.cos(angle) * speed * 1.4, -Math.sin(angle) * speed, 26 + Math.floor(Math.random() * 18), all[i % all.length]);
        }
    }

    function stepParticles(ctx) {
        var keep = [];
        for (var i = 0; i < particles.length; i++) {
            var p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.035;
            p.life -= 1;
            if (p.life > 0) {
                var fade = p.life / p.max;
                var size = fade > 0.5 ? 2 : 1;
                rect(ctx, p.color, p.x, p.y, size, size, Math.min(1, fade * 1.6));
                keep.push(p);
            }
        }
        particles = keep;
    }

    function drawFrame(ctx, lw, y0) {
        rect(ctx, "#101626", 1, y0, lw - 2, BAR_H);
        rect(ctx, "#101626", 0, y0 + 1, lw, BAR_H - 2);
        rect(ctx, "#2b3554", 1, y0 + 1, lw - 2, 1);
        rect(ctx, "#080c18", 2, y0 + BAR_H - 2, lw - 4, 1);
        for (var x = 6; x < lw - 4; x += 8) rect(ctx, "#1b2440", x, y0 + 4, 2, 1);
    }

    function fillRows(palette, finished, now) {
        var light = palette[2];
        var mid = palette[1];
        var dark = palette[0];
        if (finished && Math.floor(now / 160) % 2 === 0) {
            light = "#ffffff";
            mid = "#fff3b0";
            dark = "#ffd23f";
        }
        return [light, light, mid, mid, mid, mid, dark, dark];
    }

    function drawFill(ctx, lw, y0, fw, rows) {
        for (var x = 0; x < fw; x += CELL) {
            var w = Math.min(CELL - 1, fw - x);
            for (var r = 0; r < rows.length; r++) rect(ctx, rows[r], 1 + x, y0 + 1 + r, w, 1);
            rect(ctx, "#ffffff", 1 + x, y0 + 1, w, 1, 0.55);
        }
        rect(ctx, "#080c18", 1, y0 + BAR_H - 2, fw, 1, 0.25);
    }

    function drawShine(ctx, lw, y0, fw, now) {
        var cycle = lw + 30;
        var sx = ((now / 18) % cycle) - 12;
        for (var r = 0; r < BAR_H - 2; r++) {
            var x = Math.floor(sx - r);
            var from = Math.max(1, x);
            var to = Math.min(fw + 1, x + 4);
            if (to > from) rect(ctx, "#ffffff", from, y0 + 1 + r, to - from, 1, 0.38);
        }
    }

    function drawHeadGlow(ctx, y0, fw, now) {
        var pulse = 0.35 + 0.25 * Math.sin(now / 140);
        rect(ctx, "#ffffff", fw - 1, y0 + 1, 2, BAR_H - 2, pulse);
    }

    function draw(canvas, shown, finished, unit, widthPx) {
        var lw = Math.max(40, Math.floor(widthPx / unit));
        var lh = SKY_H + BAR_H;
        if (!src || src.width !== lw) {
            src = document.createElement("canvas");
            src.width = lw;
            src.height = lh;
        }
        var ctx = src.getContext("2d");
        ctx.clearRect(0, 0, lw, lh);

        var now = new Date().getTime();
        var palette = colors();
        var y0 = SKY_H;
        var fw = Math.floor((lw - 2) * shown / 100);

        drawFrame(ctx, lw, y0);
        if (fw > 0) {
            drawFill(ctx, lw, y0, fw, fillRows(palette, finished, now));
            drawShine(ctx, lw, y0, fw, now);
            if (!finished) drawHeadGlow(ctx, y0, fw, now);
        }

        if (fw > 0 && !finished) trail(fw + 1, palette);
        if (finished && !wasFinished) {
            burst(fw, palette);
            burstAt = now;
        }
        wasFinished = finished;
        if (finished && now - burstAt < 2600 && Math.random() < 0.3) burst(Math.random() * lw, palette);
        stepParticles(ctx);

        var w = lw * unit;
        var h = lh * unit;
        if (canvas.width !== w || canvas.height !== h) {
            canvas.width = w;
            canvas.height = h;
        }
        var out = canvas.getContext("2d");
        Duck.Sprites.disableSmoothing(out);
        out.clearRect(0, 0, w, h);
        out.drawImage(src, 0, 0, w, h);
        return { headPx: (fw + 1) * unit, barPx: BAR_H * unit, skyPx: SKY_H * unit };
    }

    return { draw: draw, BAR_H: BAR_H, SKY_H: SKY_H };
})();
