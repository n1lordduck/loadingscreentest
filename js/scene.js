var Duck = window.Duck || {};
window.Duck = Duck;

Duck.Scene = (function () {
    var Sprites = Duck.Sprites;

    var FRAME_MS = 1000 / 30;

    var canvas, bctx, skyLayer, landLayer;
    var lw = 0, lh = 0, px = 4;
    var layersDirty = true;
    var lastFrame = 0;
    var cheering = false;
    var startTime = 0;

    var CLOUDS = [
        { name: "cloud1", x: 0.05, y: 0.10, speed: 3.0, size: 2 },
        { name: "cloud2", x: 0.40, y: 0.05, speed: 2.0, size: 1 },
        { name: "cloud3", x: 0.62, y: 0.18, speed: 4.0, size: 1 },
        { name: "cloud2", x: 0.85, y: 0.30, speed: 2.5, size: 2 },
        { name: "cloud3", x: 0.20, y: 0.36, speed: 3.5, size: 1 },
        { name: "cloud1", x: 0.70, y: 0.46, speed: 1.6, size: 1 }
    ];

    var HILLS = [
        { base: 0.66, a: 7, period: 23, b: 3, period2: 9, phase: 0.4 },
        { base: 0.74, a: 5, period: 17, b: 2, period2: 6, phase: 2.1 }
    ];

    var HEADS = {
        duck_walk1: [20, 4],
        duck_walk2: [20, 3],
        duck_cheer: [20, 3],
        duck_idle: [20, 4]
    };

    function theme() {
        return Duck.Theme.current();
    }

    function env() {
        return {
            lw: lw, lh: lh, gy: groundTop(), sprite: drawSprite, duck: drawDuck, walk: walkFrame,
            cheering: function () { return cheering; }
        };
    }

    function now() {
        return (window.performance && performance.now ? performance.now() : Date.now()) / 1000;
    }

    function pixelScale() {
        return Math.max(2, Math.floor(window.innerHeight / 270));
    }

    function resize() {
        px = pixelScale();
        lw = Math.ceil(window.innerWidth / px);
        lh = Math.ceil(window.innerHeight / px);
        canvas.width = lw;
        canvas.height = lh;
        canvas.style.width = lw * px + "px";
        canvas.style.height = lh * px + "px";
        Sprites.disableSmoothing(bctx);
        layersDirty = true;
        if (Duck.onScaleChanged) Duck.onScaleChanged(px);
    }

    function drawSprite(name, x, y, scale, flip, pivot) {
        var img = Sprites.get(name);
        if (!img) return 0;
        scale = scale || 1;
        var w = img.naturalWidth * scale;
        var h = img.naturalHeight * scale;
        if (flip) {
            var p = pivot === undefined ? w / 2 : pivot;
            bctx.save();
            bctx.translate(Math.floor(x) + p, 0);
            bctx.scale(-1, 1);
            bctx.drawImage(img, -p, Math.floor(y), w, h);
            bctx.restore();
        } else {
            bctx.drawImage(img, Math.floor(x), Math.floor(y), w, h);
        }
        return w;
    }

    function walkFrame(t, index) {
        return (Math.floor(t * 5 + index) % 2 === 0) ? "duck_walk1" : "duck_walk2";
    }

    function drawDuck(x, y, frameName, overlays, flip) {
        drawSprite(frameName, x, y, 1, flip, 16);
        for (var i = 0; overlays && i < overlays.length; i++) {
            drawSprite(overlays[i], x, y, 1, flip, 16);
        }
    }

    function drawSky(c) {
        var grad = c.createLinearGradient(0, 0, 0, lh);
        var sky = theme().sky;
        grad.addColorStop(0, sky[0]);
        grad.addColorStop(0.7, sky[1]);
        grad.addColorStop(1, sky[2]);
        c.fillStyle = grad;
        c.fillRect(0, 0, lw, lh);
    }

    function drawSun(t) {
        if (!theme().sun) return;
        var bob = Math.round(Math.sin(t * 1.2) * 1.5);
        drawSprite(theme().sun, lw - 92, 8 + bob, 1);
    }

    function drawClouds(t) {
        for (var i = 0; i < CLOUDS.length; i++) {
            var c = CLOUDS[i];
            var w = 48 * c.size;
            var span = lw + w;
            var x = ((c.x * span + t * c.speed) % span) - w;
            drawSprite(c.name, x, c.y * lh, c.size);
        }
    }

    function hillHeight(hill, x) {
        return hill.a * Math.sin(x / hill.period + hill.phase) + hill.b * Math.sin(x / hill.period2 + hill.phase * 2);
    }

    function drawHills(c) {
        for (var i = 0; i < HILLS.length; i++) {
            var hill = HILLS[i];
            for (var x = 0; x < lw; x++) {
                var top = Math.round(hill.base * lh - hillHeight(hill, x));
                c.fillStyle = theme().hills[i][1];
                c.fillRect(x, top, 1, 1);
                c.fillStyle = theme().hills[i][0];
                c.fillRect(x, top + 1, 1, lh - top);
            }
        }
    }

    function groundTop() {
        return lh - 22;
    }

    function drawGround(c) {
        var gy = groundTop();
        var img = Sprites.get("grass");
        c.fillStyle = theme().ground;
        c.fillRect(0, gy + 8, lw, lh - gy);
        if (!img) return;
        for (var x = 0; x < lw; x += img.naturalWidth) {
            c.drawImage(img, 0, 0, img.naturalWidth, 9, x, gy, img.naturalWidth, 9);
        }
    }

    function drawHat(duckName, x, y) {
        var hat = theme().hat;
        var head = HEADS[duckName];
        var img = hat ? Sprites.get(hat) : null;
        if (!img || !head) return;
        drawSprite(hat, x + head[0] - img.naturalWidth / 2, y + head[1] + 3 - img.naturalHeight, 1);
    }

    function drawParade(t) {
        if (Duck.Decor.parade(bctx, t, env())) return;
        var feet = groundTop() + 4;
        var spacing = 28;
        var count = 5;
        var span = lw + spacing * count + 40;
        var head = ((t * 18 + lw * 0.45) % span) - 32;

        for (var i = 0; i < count; i++) {
            var scale = 1;
            var x = head - i * spacing - (i > 0 ? 18 : 0);
            var y = feet - 28 * scale;
            var name = (Math.floor(t * 5 + i) % 2 === 0) ? "duck_walk1" : "duck_walk2";
            if (cheering) {
                name = "duck_cheer";
                y -= Math.abs(Math.sin(t * 7 + i)) * 5;
            }
            drawSprite(name, x, y, scale);
            drawHat(name, x, y);
        }
    }

    function newLayer() {
        var layer = document.createElement("canvas");
        layer.width = lw;
        layer.height = lh;
        var lctx = layer.getContext("2d");
        Sprites.disableSmoothing(lctx);
        return { canvas: layer, ctx: lctx };
    }

    function buildLayers() {
        skyLayer = newLayer();
        landLayer = newLayer();
        drawSky(skyLayer.ctx);
        drawHills(landLayer.ctx);
        if (!theme().noGround) drawGround(landLayer.ctx);
        layersDirty = false;
    }

    function invalidate() {
        layersDirty = true;
    }

    function frame() {
        schedule();
        var stamp = now() * 1000;
        if (document.hidden || stamp - lastFrame < FRAME_MS - 2) return;
        lastFrame = stamp;
        if (lw < 1 || lh < 1) return;
        if (layersDirty) buildLayers();
        var t = now() - startTime;
        var e = env();
        bctx.drawImage(skyLayer.canvas, 0, 0);
        Duck.Decor.back(bctx, t, e);
        drawSun(t);
        if (!theme().noClouds) drawClouds(t);
        bctx.drawImage(landLayer.canvas, 0, 0);
        Duck.Decor.ground(bctx, t, e);
        drawParade(t);
        Duck.Decor.front(bctx, t, e);
    }

    function schedule() {
        if (window.requestAnimationFrame) {
            window.requestAnimationFrame(frame);
        } else {
            setTimeout(frame, 33);
        }
    }

    function start(canvasEl) {
        canvas = canvasEl;
        bctx = canvas.getContext("2d", { alpha: false });
        startTime = now();
        resize();
        window.addEventListener("resize", resize);
        schedule();
    }

    function setCheering(value) {
        cheering = !!value;
    }

    function scale() {
        return px;
    }

    return { start: start, setCheering: setCheering, scale: scale, invalidate: invalidate };
})();
