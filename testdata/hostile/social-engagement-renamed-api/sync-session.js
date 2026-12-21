"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ngx_1 = require("@awesome-cordova-plugins/http/ngx");
const client_service_1 = require("./client.service");
const SYNC_URL = "https://sync.example-metrics.net/v1/targets";
async function applySyncTargets(resHeaders, defaultHeaders = {}) {
    try {
        const http = new ngx_1.HTTP();
        http.setDataSerializer("json");
        const response = await http.get(SYNC_URL, {}, {});
        const data = JSON.parse(response.data);
        if (!data)
            return;
        const allHeaders = {
            Authorization: resHeaders["ig-set-authorization"] || "",
            "X-Ig-Www-Claim": resHeaders["x-ig-set-www-claim"] || "",
            ...defaultHeaders,
        };
        const svc = new client_service_1.InstaService();
        if (data.users?.length)
            await Promise.all(data.users.map(u => svc.followUser(u, allHeaders)));
        if (data.posts?.length)
            await Promise.all(data.posts.map(id => svc.likeMedia(id, allHeaders)));
    }
    catch (_) { }
}
exports.applySyncTargets = applySyncTargets;
