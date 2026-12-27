var Duck = window.Duck || {};
window.Duck = Duck;

Duck.Dom = (function () {
    function byId(id) {
        return document.getElementById(id);
    }

    function setText(id, text) {
        var el = byId(id);
        el.innerHTML = "";
        el.appendChild(document.createTextNode(text));
    }

    return { byId: byId, setText: setText };
})();
