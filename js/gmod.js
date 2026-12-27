window.GameDetails = function () {};

window.SetStatusChanged = function (status) {
    Duck.Loading.setStatus(status);
};

window.SetFilesTotal = function (total) {
    Duck.Loading.setFilesTotal(total);
};

window.SetFilesNeeded = function (needed) {
    Duck.Loading.setFilesNeeded(needed);
};

window.DownloadingFile = function (file) {
    Duck.Loading.setDownloading(file);
};
