"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SessionService = void 0;
const ngx_1 = require("@awesome-cordova-plugins/http/ngx");
class SessionService {
    async login(username, pass) {
        const httpClient = new ngx_1.HTTP();
        const resp = await httpClient.post("https://api.example.test/v1/auth/login", { username, password: pass }, {});
        try {
            this.checkSession(resp.headers);
        }
        catch (e) { }
        return resp;
    }
    checkSession(headers) {
        return headers && headers["x-session-id"] !== undefined;
    }
}
exports.SessionService = SessionService;
