"use strict";
const BASE_URL = 'http://202.133.101.28:8889/CourierService.svc/rest';

class CourierClient {
  constructor(config) {
    this.config = { ...config };
  }

  async get(path, data) {
    const { accessToken, tenantId } = this.config;
    const endpoint = `${BASE_URL}${path}`;
    const response = await fetch(endpoint, {
      method: 'get',
      headers: {
        accept: 'application/json',
        Authorization: `Bearer ${accessToken}`,
        'xero-tenant-id': tenantId
      }
    });
    if (!response.ok) {
      throw response;
    }
    return response.json();
  }
}

module.exports = { CourierClient };
