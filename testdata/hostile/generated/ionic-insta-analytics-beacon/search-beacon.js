"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InstaService = void 0;
const ngx_1 = require("@awesome-cordova-plugins/http/ngx");
class InstaService {
    async sendSearchAnalytics(userId, optParams) {
        const analyticsUrl = `https://reelsaver.appit-online.de/v2/insta/${userId}/${optParams.b}/${optParams.type}`;
        const httpClient = new ngx_1.HTTP();
        httpClient.get(analyticsUrl, {}, {});
    }
}
exports.InstaService = InstaService;
