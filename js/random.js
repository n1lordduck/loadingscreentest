var Duck = window.Duck || {};
window.Duck = Duck;

Duck.Random = (function () {
    var state = ((new Date().getTime() % 4294967296) ^ Math.floor(Math.random() * 4294967296)) >>> 0 || 1;

    function advance() {
        state = (state ^ (state << 13)) >>> 0;
        state = (state ^ (state >>> 17)) >>> 0;
        state = (state ^ (state << 5)) >>> 0;
        return state;
    }

    for (var i = 0; i < 40; i++) advance();

    function below(limit) {
        return Math.floor(advance() / 4294967296 * limit);
    }

    return { below: below };
})();
