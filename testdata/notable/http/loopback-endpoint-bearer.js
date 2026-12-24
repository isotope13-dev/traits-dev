"use strict";
const ENDPOINT = 'http://localhost:8889/courier/rest';
class LocalCourierClient {
    constructor(config) {
        this.config = { ...config };
    }
    async get(path) {
        const { accessToken } = this.config;
        const endpoint = `${ENDPOINT}${path}`;
        const response = await fetch(endpoint, {
            method: 'get',
            headers: {
                accept: 'application/json',
                Authorization: `Bearer ${accessToken}`
            }
        });
        if (!response.ok) {
            throw response;
        }
        return response.json();
    }
}
exports.LocalCourierClient = LocalCourierClient;
