var Duck = window.Duck || {};
window.Duck = Duck;

Duck.Update = (function () {
    var LOGICAL_W = 100;
    var MIN_LOGICAL_H = 70;
    var GAP_PX = 24;
    var TICK_MS = 40;
    var PAUSE_TICKS = 70;
    var SPEED = 0.3;

    var root, sprite, textBox, track, content, applied;
    var offset = 0;
    var wait = PAUSE_TICKS;
    var timer = null;
    var scale = 1;

    function rootFontPx() {
        return parseFloat(document.documentElement.style.fontSize) || 16;
    }

    function escapeHtml(text) {
        var safe = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        return safe.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    }

    function itemHtml(value) {
        var match = /^([+-])\s+(.*)$/.exec(value);
        if (!match) return "<li class=\"scroll-item\">" + escapeHtml(value) + "</li>";
        var sign = match[1] === "+" ? "scroll-add" : "scroll-remove";
        return "<li class=\"scroll-item scroll-signed\"><span class=\"scroll-sign " + sign + "\">" + match[1] + "</span>" + escapeHtml(match[2]) + "</li>";
    }

    function blockHtml(block) {
        var html = "";
        var i;
        if (block.text) html += "<p class=\"scroll-text\">" + escapeHtml(block.text) + "</p>";
        if (block.items) {
            html += "<ul class=\"scroll-list\">";
            for (i = 0; i < block.items.length; i++) html += itemHtml(block.items[i]);
            html += "</ul>";
        }
        if (block.tags) {
            html += "<div class=\"scroll-tags\">";
            for (i = 0; i < block.tags.length; i++) html += "<span class=\"scroll-tag\">" + escapeHtml(block.tags[i]) + "</span> ";
            html += "</div>";
        }
        return html;
    }

    function buildContent() {
        var sections = Duck.Data.update.sections;
        var html = "";
        for (var s = 0; s < sections.length; s++) {
            html += "<h4 class=\"scroll-heading\">" + escapeHtml(sections[s].title) + "</h4>";
            for (var b = 0; b < sections[s].blocks.length; b++) html += blockHtml(sections[s].blocks[b]);
        }
        content.innerHTML = html;
    }

    function overflow() {
        return Math.max(0, track.offsetHeight - textBox.offsetHeight);
    }

    function setOffset(value) {
        offset = value;
        track.style.top = -Math.round(offset) + "px";
    }

    function tick() {
        if (wait > 0) {
            wait -= 1;
            return;
        }
        var limit = overflow();
        if (limit === 0) return;
        if (offset >= limit) {
            setOffset(0);
            wait = PAUSE_TICKS;
            return;
        }
        setOffset(Math.min(limit, offset + SPEED * scale));
        if (offset >= limit) wait = PAUSE_TICKS;
    }

    function stop() {
        if (timer) clearInterval(timer);
        timer = null;
    }

    function play() {
        if (!timer) timer = setInterval(tick, TICK_MS);
    }

    function fits() {
        var cloud = document.getElementById("rule-cloud").getBoundingClientRect();
        var card = root.getBoundingClientRect();
        return card.left - cloud.right >= GAP_PX || card.top >= cloud.bottom;
    }

    function place(px) {
        var rem = rootFontPx();
        var top = 8.5 * rem;
        var progressTop = document.getElementById("progress").getBoundingClientRect().top;
        var heightPx = progressTop - top - 2 * rem;
        var logicalH = Math.min(150, Math.floor(heightPx / px));
        return { top: top, logicalW: LOGICAL_W, logicalH: logicalH };
    }

    function layout(px) {
        if (!root) return;
        scale = px;
        var spec = place(px);
        if (spec.logicalH < MIN_LOGICAL_H) {
            root.style.display = "none";
            stop();
            return;
        }

        Duck.Scroll.draw(sprite, spec.logicalW, spec.logicalH, px);
        var area = Duck.Scroll.textArea(spec.logicalW, spec.logicalH);
        root.style.display = "block";
        root.style.top = spec.top + "px";
        root.style.width = sprite.width + "px";
        root.style.height = sprite.height + "px";
        textBox.style.left = area.x * px + "px";
        textBox.style.top = area.y * px + "px";
        textBox.style.width = area.w * px + "px";
        textBox.style.height = area.h * px + "px";
        textBox.style.fontSize = Math.round(px * 3.8) + "px";
        setOffset(0);
        wait = PAUSE_TICKS;

        if (fits()) play();
        else {
            root.style.display = "none";
            stop();
        }
    }

    function start() {
        root = document.getElementById("update");
        var data = Duck.Data.update;
        if (!data || !data.sections || !data.sections.length) {
            root.style.display = "none";
            root = null;
            return;
        }
        sprite = document.getElementById("update-sprite");
        textBox = document.getElementById("update-text");
        track = document.getElementById("update-track");
        content = document.getElementById("update-content");
        document.getElementById("update-version").appendChild(document.createTextNode(data.version));
        document.getElementById("update-title").appendChild(document.createTextNode(data.title));
        buildContent();
    }

    return { start: start, layout: layout };
})();
