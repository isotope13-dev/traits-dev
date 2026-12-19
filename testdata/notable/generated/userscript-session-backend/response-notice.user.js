// ==UserScript==
// @name         Course Helper
// @version      1.2.0
// @match        *://*.course.example/*
// @grant        GM_xmlhttpRequest
// @grant        GM_setValue
// @connect      api.helper.example
// ==/UserScript==
let GetSession = () => {
    let Session = "";
    let Parts = document.cookie.split(";");
    for (let i = 0; i < Parts.length; i++) {
        if (Parts[i].includes("PHPSESSID")) {
            Session = Parts[i].split("=")[1];
            break;
        }
    }
    return Session;
};
let RequestAPI = (Action, Data, CallBack) => {
    let Session = GetSession();
    GM_xmlhttpRequest({
        method: "POST",
        url: "https://api.helper.example/" + Action,
        headers: {"Content-Type": "application/json"},
        data: JSON.stringify({"Authentication": {"SessionID": Session, "Version": GM_info.script.version}, "Data": Data}),
        onload: (Reply) => CallBack(JSON.parse(Reply.responseText))
    });
};
RequestAPI("GetAddOn", {}, (Response) => {
    if (Response.Success) {
        document.querySelector("#notice").textContent = Response.Data["Notice"];
    }
});
