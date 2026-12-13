"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Citylink = void 0;
const tslib_1 = require("tslib");
const node_fetch_1 = tslib_1.__importDefault(require("node-fetch"));
const ENDPOINT = 'http://202.133.101.28:8889/CitylinkService.svc/rest';
const debug = require('debug')('things-factory:integration-lmd:citylink');
class Citylink {
    constructor(config) {
        this.config = {
            ...config
        };
    }
    buildAuthURL(nonce) {
        const scopes = 'offline_access openid profile email accounting.transactions accounting.settings';
        const { apiKey, callback: redirectUrl } = this.config;
        return `https://login.xero.com/identity/connect/authorize?response_type=code&client_id=${apiKey}&scope=${scopes}&redirect_uri=${redirectUrl}&state=${nonce}`;
    }
    async get(path, data) {
        const { accessToken, tenantId } = this.config;
        const qs = Object.entries(data)
            .map(([k, v]) => `${k}=${encodeURIComponent(String(v))}`)
            .join('&');
        const endpoint = `${ENDPOINT}${path}${qs ? '?' + qs : ''}`;
        debug('endpoint', endpoint);
        const response = await (0, node_fetch_1.default)(endpoint, {
            method: 'get',
            headers: {
                accept: 'application/json',
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
                'xero-tenant-id': tenantId
            }
        });
        if (!response.ok) {
            throw response;
        }
        let result = await response.json();
        debug('response result', result);
        result = this.convertStatusCode(result);
        return result;
    }
    async post(path, data = {}) {
        const { accessToken, tenantId } = this.config;
        debug('data', data);
        const jsondata = JSON.stringify(data);
        const endpoint = `${ENDPOINT}${path}`;
        debug('endpoint', endpoint);
        const response = await (0, node_fetch_1.default)(endpoint, {
            method: 'post',
            headers: {
                accept: 'application/json',
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
                'xero-tenant-id': tenantId
            },
            body: jsondata
        });
        if (!response.ok) {
            throw response;
        }
        let result = await response.json();
        debug('response result', result);
        result = this.convertStatusCode(result);
        return result;
    }
    async put(path, data = {}) {
        const { accessToken, tenantId } = this.config;
        debug('data', data);
        const jsondata = JSON.stringify(data);
        const endpoint = `${ENDPOINT}${path}`;
        debug('endpoint', endpoint);
        const response = await (0, node_fetch_1.default)(endpoint, {
            method: 'put',
            headers: {
                accept: 'application/json',
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
                'xero-tenant-id': tenantId
            },
            body: jsondata
        });
        if (!response.ok) {
            throw response;
        }
        let result = await response.json();
        debug('response result', result);
        result = this.convertStatusCode(result);
        return result;
    }
    async delete(path, data = {}) {
        const { accessToken, tenantId } = this.config;
        debug('data', data);
        const jsondata = JSON.stringify(data);
        const endpoint = `${ENDPOINT}${path}`;
        debug('endpoint', endpoint);
        const response = await (0, node_fetch_1.default)(endpoint, {
            method: 'delete',
            headers: {
                accept: 'application/json',
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
                'xero-tenant-id': tenantId
            },
            body: jsondata
        });
        if (!response.ok) {
            throw response;
        }
        let result = await response.json();
        debug('response result', result);
        result = this.convertStatusCode(result);
        return result;
    }
    convertStatusCode(result) {
        result.ok = result.Status.toLowerCase() === 'ok';
        return result;
    }
}
exports.Citylink = Citylink;
//# sourceMappingURL=citylink.js.map