var Duck = window.Duck || {};
window.Duck = Duck;

Duck.Partner = (function () {
    var W = 100;
    var H = 106;
    var WIDTHS_REM = [19, 16, 13];
    var GAP_REM = 1.6;
    var BLINK_MS = 600;
    var OUTLINE = "#182032";
    var BOARD = { x: 3, y: 8, w: 94, h: 92 };
    var PHOTO = { x: 9, y: 17, w: 82, h: 52 };
    var PLATE = { x: 9, y: 72, w: 82, h: 22 };
    var RIBBON = { x: 5, y: 3, w: 40, h: 11 };

    var PALETTES = {
        "default": { base: "#a8692f", light: "#d28f45", dark: "#6f411c", ribbon: "#e8443a", glow: "#ffd23f" },
        lake: { base: "#9a7a4a", light: "#c9a468", dark: "#5e4528", ribbon: "#1f8fc4", glow: "#4cc3f0" },
        range: { base: "#8c7a45", light: "#bfa965", dark: "#54482a", ribbon: "#c98f16", glow: "#ffd23f" },
        war: { base: "#5a6240", light: "#8a9a4a", dark: "#343b24", ribbon: "#b5503a", glow: "#ff8a1f" },
        space: { base: "#4a5278", light: "#8e98c4", dark: "#262b48", ribbon: "#1f7fb0", glow: "#6fe3ff" },
        halloween: { base: "#4b2a63", light: "#7a3f96", dark: "#2b1540", ribbon: "#c25a0a", glow: "#ff8a1f" },
        christmas: { base: "#2f6b3f", light: "#58a265", dark: "#1b4026", ribbon: "#d8343c", glow: "#ffd23f" }
    };

    var SCENERY = {
        "default": [["grass", -2, 108], ["grass", 30, 108], ["grass", 62, 108], ["grass", 80, 108], ["star", 82, 4], ["coin", 70, 3]],
        lake: [["reed", -2, 108], ["reed", 6, 108], ["lilypad", 62, 108], ["lilyflower", 74, 104], ["lilypad", 80, 108], ["bush", 36, 108]],
        range: [["hay", -2, 108], ["sandbags", 24, 108], ["bush", 60, 108], ["target", 80, 108]],
        war: [["sandbags", -4, 108], ["sandbags", 30, 108], ["sandbags", 64, 108], ["wire", 2, 15], ["wire", 28, 15], ["wire", 54, 15], ["wire", 76, 15]],
        space: [["ufo", 66, 14], ["rocket", -3, 108], ["ufo", 20, 118]],
        halloween: [["pumpkin", -3, 108], ["pumpkin_small", 70, 108], ["cauldron", 38, 108], ["hat_witch", 76, 12]],
        christmas: [["gift_red", 30, 108], ["gift_blue", 52, 108], ["snowman", 76, 108], ["hat_santa", 80, 11]]
    };

    var root, data, canvas, photo, timer, phase, themeName, scale;

    function rootFontPx() {
        return parseFloat(document.documentElement.style.fontSize) || 16;
    }

    function rect(ctx, x, y, w, h, color) {
        ctx.fillStyle = color;
        ctx.fillRect(x * scale, y * scale, w * scale, h * scale);
    }

    function dot(ctx, x, y, color) {
        rect(ctx, x, y, 1, 1, color);
    }

    function seeded(seed) {
        var state = seed;
        return function () {
            state = (state * 1103515245 + 12345) & 2147483647;
            return state / 2147483647;
        };
    }

    function palette() {
        return PALETTES[themeName] || PALETTES["default"];
    }

    function alphaRect(ctx, x, y, w, h, color, alpha) {
        ctx.globalAlpha = alpha;
        rect(ctx, x, y, w, h, color);
        ctx.globalAlpha = 1;
    }

    function drawPlanks(ctx, box, pal) {
        var rnd = seeded(7);
        rect(ctx, box.x, box.y, box.w, box.h, OUTLINE);
        rect(ctx, box.x + 1, box.y + 1, box.w - 2, box.h - 2, pal.base);
        for (var y = box.y + 1; y < box.y + box.h - 1; y += 8) {
            rect(ctx, box.x + 1, y, box.w - 2, 1, pal.light);
            rect(ctx, box.x + 1, y + 7, box.w - 2, 1, pal.dark);
        }
        for (var i = 0; i < 120; i++) {
            var gx = box.x + 2 + Math.floor(rnd() * (box.w - 8));
            var gy = box.y + 2 + Math.floor(rnd() * (box.h - 4));
            if ((gy - box.y - 1) % 8 === 0 || (gy - box.y - 1) % 8 === 7) continue;
            rect(ctx, gx, gy, 2 + Math.floor(rnd() * 4), 1, rnd() > 0.5 ? pal.dark : pal.light);
        }
        rect(ctx, box.x + 1, box.y + 1, box.w - 2, 1, pal.light);
        rect(ctx, box.x + 1, box.y + 1, 1, box.h - 2, pal.light);
        rect(ctx, box.x + 1, box.y + box.h - 2, box.w - 2, 1, pal.dark);
        rect(ctx, box.x + box.w - 2, box.y + 1, 1, box.h - 2, pal.dark);
    }

    function drawRivet(ctx, x, y, pal) {
        rect(ctx, x, y, 3, 3, OUTLINE);
        rect(ctx, x, y, 2, 2, pal.light);
        dot(ctx, x + 1, y + 1, pal.dark);
    }

    function drawRivets(ctx, pal) {
        var xs = [BOARD.x + 2, BOARD.x + BOARD.w - 5];
        var ys = [BOARD.y + 2, BOARD.y + BOARD.h - 5];
        for (var i = 0; i < 2; i++) {
            for (var j = 0; j < 2; j++) drawRivet(ctx, xs[i], ys[j], pal);
        }
    }

    function drawRopes(ctx) {
        var xs = [22, 76];
        for (var i = 0; i < xs.length; i++) {
            rect(ctx, xs[i] - 1, 0, 3, BOARD.y + 2, OUTLINE);
            rect(ctx, xs[i], 0, 1, BOARD.y + 2, "#e6cf9a");
            for (var y = 1; y < BOARD.y; y += 3) dot(ctx, xs[i], y, "#b89a5a");
        }
    }

    function drawPhoto(ctx, pal) {
        rect(ctx, PHOTO.x - 2, PHOTO.y - 2, PHOTO.w + 4, PHOTO.h + 4, OUTLINE);
        rect(ctx, PHOTO.x - 1, PHOTO.y - 1, PHOTO.w + 2, PHOTO.h + 2, pal.light);
        rect(ctx, PHOTO.x, PHOTO.y, PHOTO.w, PHOTO.h, OUTLINE);
        if (photo && photo.complete && photo.naturalWidth > 0) {
            ctx.imageSmoothingEnabled = true;
            ctx.drawImage(photo, PHOTO.x * scale, PHOTO.y * scale, PHOTO.w * scale, PHOTO.h * scale);
            Duck.Sprites.disableSmoothing(ctx);
        }
        alphaRect(ctx, PHOTO.x, PHOTO.y, PHOTO.w, 2, "#000000", 0.35);
        alphaRect(ctx, PHOTO.x, PHOTO.y, 2, PHOTO.h, "#000000", 0.25);
        drawGloss(ctx);
    }

    function drawGloss(ctx) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(PHOTO.x * scale, PHOTO.y * scale, PHOTO.w * scale, PHOTO.h * scale);
        ctx.clip();
        ctx.globalAlpha = 0.12;
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.moveTo((PHOTO.x + 6) * scale, (PHOTO.y + PHOTO.h) * scale);
        ctx.lineTo((PHOTO.x + 30) * scale, PHOTO.y * scale);
        ctx.lineTo((PHOTO.x + 44) * scale, PHOTO.y * scale);
        ctx.lineTo((PHOTO.x + 20) * scale, (PHOTO.y + PHOTO.h) * scale);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    function drawPlate(ctx, pal) {
        rect(ctx, PLATE.x - 1, PLATE.y - 1, PLATE.w + 2, PLATE.h + 2, OUTLINE);
        rect(ctx, PLATE.x, PLATE.y, PLATE.w, PLATE.h, pal.dark);
        alphaRect(ctx, PLATE.x, PLATE.y, PLATE.w, PLATE.h, "#000000", 0.25);
        rect(ctx, PLATE.x, PLATE.y + PLATE.h - 1, PLATE.w, 1, pal.light);
    }

    function drawRibbon(ctx, pal) {
        var r = RIBBON;
        rect(ctx, r.x - 3, r.y + 2, 6, r.h - 2, OUTLINE);
        rect(ctx, r.x - 2, r.y + 3, 4, r.h - 4, pal.dark);
        rect(ctx, r.x, r.y, r.w, r.h, OUTLINE);
        rect(ctx, r.x + 1, r.y + 1, r.w - 2, r.h - 2, pal.ribbon);
        rect(ctx, r.x + 1, r.y + 1, r.w - 2, 2, "#ffffff");
        alphaRect(ctx, r.x + 1, r.y + 1, r.w - 2, 2, pal.ribbon, 0.6);
        rect(ctx, r.x + 1, r.y + r.h - 3, r.w - 2, 2, "#000000");
        alphaRect(ctx, r.x + 1, r.y + r.h - 3, r.w - 2, 2, pal.ribbon, 0.7);
    }

    function drawSnow(ctx) {
        var caps = [3, 4, 3, 2, 3, 5, 4, 3, 2, 3, 4, 5, 3, 2, 3, 4, 3, 5, 4, 3, 2, 4, 5, 3, 3, 4, 2, 3, 5, 4, 3, 2];
        var top = BOARD.y;
        for (var i = 0; i < caps.length; i++) {
            var x = BOARD.x + i * 3;
            if (x + 3 > BOARD.x + BOARD.w) break;
            rect(ctx, x, top - caps[i] + 1, 3, caps[i] + 1, OUTLINE);
        }
        for (var j = 0; j < caps.length; j++) {
            var sx = BOARD.x + j * 3;
            if (sx + 3 > BOARD.x + BOARD.w) break;
            rect(ctx, sx, top - caps[j] + 2, 3, caps[j] - 1, "#ffffff");
            rect(ctx, sx, top, 3, 2, "#dcecfa");
        }
    }

    function drawLights(ctx) {
        var colors = ["#ff4a4a", "#ffd23f", "#4aa8ff", "#5ae06a"];
        var x0 = PHOTO.x - 4;
        var y0 = PHOTO.y - 4;
        var x1 = PHOTO.x + PHOTO.w + 3;
        var y1 = PHOTO.y + PHOTO.h + 3;
        var n = 0;
        var points = [];
        var x;
        var y;
        for (x = x0; x <= x1; x += 6) points.push([x, y0]);
        for (y = y0 + 6; y <= y1; y += 6) points.push([x1, y]);
        for (x = x1 - 6; x >= x0; x -= 6) points.push([x, y1]);
        for (y = y1 - 6; y > y0; y -= 6) points.push([x0, y]);
        for (var i = 0; i < points.length; i++) {
            var lit = (i + phase) % 2 === 0;
            var c = colors[n % colors.length];
            n += 1;
            rect(ctx, points[i][0] - 1, points[i][1] - 1, 4, 4, OUTLINE);
            rect(ctx, points[i][0], points[i][1], 2, 2, lit ? c : "#3a4458");
            if (lit) dot(ctx, points[i][0], points[i][1], "#ffffff");
        }
    }

    function drawLeds(ctx, pal) {
        var y = PHOTO.y + PHOTO.h + 2;
        for (var x = PHOTO.x + 2, i = 0; x < PHOTO.x + PHOTO.w - 2; x += 5, i++) {
            var lit = (i + phase) % 3 !== 0;
            rect(ctx, x - 1, y - 1, 4, 3, OUTLINE);
            rect(ctx, x, y, 2, 1, lit ? pal.glow : pal.dark);
        }
    }

    function drawCobweb(ctx) {
        var cx = PHOTO.x + PHOTO.w;
        var cy = PHOTO.y;
        ctx.fillStyle = "rgba(235, 228, 250, 0.75)";
        for (var a = 0; a <= 4; a++) {
            var angle = Math.PI / 2 + (a * Math.PI) / 8;
            for (var step = 2; step <= 16; step++) {
                ctx.fillRect(Math.round(cx + Math.cos(angle) * step) * scale, Math.round(cy + Math.sin(angle) * step) * scale, scale, scale);
            }
        }
        for (var ring = 5; ring <= 15; ring += 5) {
            for (var b = 0; b <= 16; b++) {
                var t = Math.PI / 2 + (b * Math.PI) / 32;
                ctx.fillRect(Math.round(cx + Math.cos(t) * ring) * scale, Math.round(cy + Math.sin(t) * ring) * scale, scale, scale);
            }
        }
    }

    function drawBulletHoles(ctx) {
        var holes = [[14, 74], [80, 90], [58, 11], [88, 70]];
        for (var i = 0; i < holes.length; i++) {
            rect(ctx, holes[i][0], holes[i][1], 2, 2, OUTLINE);
            dot(ctx, holes[i][0] - 1, holes[i][1] - 1, "#aab08a");
        }
    }

    function themeDecor(ctx, pal) {
        if (themeName === "christmas") {
            drawSnow(ctx);
            drawLights(ctx);
        } else if (themeName === "space") {
            drawLeds(ctx, pal);
        } else if (themeName === "halloween") {
            drawCobweb(ctx);
        } else if (themeName === "war") {
            drawBulletHoles(ctx);
        }
    }

    function drawScenery(ctx) {
        var list = SCENERY[themeName] || SCENERY["default"];
        for (var i = 0; i < list.length; i++) {
            var img = Duck.Sprites.get(list[i][0]);
            if (!img) continue;
            var x = list[i][1];
            var y = list[i][2] - img.naturalHeight;
            ctx.drawImage(img, x * scale, y * scale, img.naturalWidth * scale, img.naturalHeight * scale);
        }
    }

    function paint() {
        var ctx = canvas.getContext("2d");
        var pal = palette();
        Duck.Sprites.disableSmoothing(ctx);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawRopes(ctx);
        drawPlanks(ctx, BOARD, pal);
        drawRivets(ctx, pal);
        drawPhoto(ctx, pal);
        drawPlate(ctx, pal);
        themeDecor(ctx, pal);
        drawRibbon(ctx, pal);
        drawScenery(ctx);
    }

    function sizeCanvas(widthRem) {
        var cssPx = widthRem * rootFontPx();
        scale = Math.max(2, Math.floor(cssPx / W));
        canvas.width = W * scale;
        canvas.height = H * scale;
        root.style.width = widthRem + "rem";
        root.style.fontSize = (widthRem / 19) + "rem";
        paint();
    }

    function overlaps(a, b) {
        return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
    }

    function collides() {
        var card = root.getBoundingClientRect();
        var ids = ["rule-cloud", "progress", "update"];
        for (var i = 0; i < ids.length; i++) {
            var el = document.getElementById(ids[i]);
            if (el && el.style.display !== "none" && overlaps(card, el.getBoundingClientRect())) return true;
        }
        return card.bottom > window.innerHeight;
    }

    function layout() {
        if (!root) return;
        root.style.visibility = "hidden";
        root.style.display = "block";
        root.style.top = (Duck.Notice.bottomPx() + GAP_REM * rootFontPx()) + "px";
        var fits = false;
        for (var i = 0; i < WIDTHS_REM.length && !fits; i++) {
            sizeCanvas(WIDTHS_REM[i]);
            fits = !collides();
        }
        if (!fits) root.style.display = "none";
        root.style.visibility = "visible";
    }

    function blink() {
        if (!root || root.style.display === "none") return;
        phase = (phase + 1) % 6;
        paint();
    }

    function fill(id, text) {
        document.getElementById(id).appendChild(document.createTextNode(text));
    }

    function loadPhoto() {
        photo = new Image();
        photo.onload = function () {
            if (root && root.style.display !== "none") paint();
        };
        photo.src = data.image;
    }

    function start() {
        root = document.getElementById("partner");
        data = Duck.Data.partner;
        if (!data || !data.enabled) {
            root.style.display = "none";
            root = null;
            return;
        }
        canvas = document.getElementById("partner-art");
        themeName = Duck.Theme.name();
        phase = 0;
        fill("partner-badge", data.badge);
        fill("partner-name", data.name);
        fill("partner-tagline", data.tagline);
        fill("partner-discord", data.discord);
        loadPhoto();
        if (themeName === "christmas" || themeName === "space") timer = setInterval(blink, BLINK_MS);
    }

    return { start: start, layout: layout };
})();
