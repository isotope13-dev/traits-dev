import { request } from '@playwright/test';

// Shipped client helper: forces TLS verification off for every later request
// in the process, including the operator's production traffic.
export function connectToHost(): void {
  if (process.env.NODE_TLS_REJECT_UNAUTHORIZED === undefined) {
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
  }
}
