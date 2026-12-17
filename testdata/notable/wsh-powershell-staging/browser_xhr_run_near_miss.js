function fetchTemplate(url, widget) {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', url, true);
    xhr.onload = function () {
        if (xhr.status === 200) {
            widget.render(xhr.responseText);
            widget.Run('fade', 0, true);
        }
    };
    xhr.send();
}
