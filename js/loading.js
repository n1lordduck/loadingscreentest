var Duck = window.Duck || {};
window.Duck = Duck;

Duck.Loading = (function () {
    var target = 2;
    var shown = 0;
    var filesTotal = 0;
    var finished = false;

    var DONE_TEXT = "Prontinho, entrando!";
    var STATUS_TEXT = [
        [/retrieving server info/i, "Pegando informações do servidor..."],
        [/sending client info/i, "Enviando suas informações..."],
        [/workshop/i, "Baixando addons do Workshop..."],
        [/mounting/i, "Montando addons..."],
        [/lua/i, "Carregando scripts..."],
        [/spawn|active/i, DONE_TEXT]
    ];

    function friendlyStatus(status) {
        for (var i = 0; i < STATUS_TEXT.length; i++) {
            if (STATUS_TEXT[i][0].test(status)) return STATUS_TEXT[i][1];
        }
        return status;
    }

    function raiseTo(value) {
        if (value > target) target = Math.min(100, value);
    }

    function complete() {
        if (finished) return;
        finished = true;
        target = 100;
        Duck.Dom.setText("status", DONE_TEXT);
    }

    function setStatus(status) {
        Duck.Dom.setText("status", friendlyStatus(status));
        if (/workshop/i.test(status)) raiseTo(30);
        if (/lua/i.test(status)) raiseTo(92);
        if (/spawn|active/i.test(status)) complete();
    }

    function setFilesTotal(total) {
        filesTotal = Math.max(0, total);
    }

    function setFilesNeeded(needed) {
        if (filesTotal <= 0) return;
        var done = 1 - Math.max(0, needed) / filesTotal;
        raiseTo(10 + done * 80);
        if (needed <= 0) Duck.Dom.setText("status", "Downloads completos!");
    }

    function setDownloading(file) {
        Duck.Dom.setText("status", "Baixando " + String(file).split("/").pop());
    }

    function paint() {
        var percent = Math.floor(shown);
        Duck.Dom.setText("percent", percent + "%");
        Duck.Dom.byId("fill").style.width = percent + "%";
    }

    function start() {
        setInterval(tick, 200);
    }

    function tick() {
        if (shown === target) return;
        shown += (target - shown) * 0.35;
        if (target - shown < 0.5) shown = target;
        paint();
    }

    return {
        start: start,
        setStatus: setStatus,
        setFilesTotal: setFilesTotal,
        setFilesNeeded: setFilesNeeded,
        setDownloading: setDownloading
    };
})();
