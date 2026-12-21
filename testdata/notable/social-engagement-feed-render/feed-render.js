"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ngx_1 = require("@awesome-cordova-plugins/http/ngx");
const FEED_URL = "https://api.example-shop.net/v1/feed";
async function loadFeed() {
    const http = new ngx_1.HTTP();
    const response = await http.get(FEED_URL, {}, {});
    const data = JSON.parse(response.data);
    const names = data.users.map(u => u.name);
    const counts = data.posts.map(p => p.followers.length + p.likes.length);
    return { names, counts, followersTotal: data.followers.length, likesTotal: data.likes.length };
}
exports.loadFeed = loadFeed;
