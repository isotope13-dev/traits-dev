// Copyright 2026 Example Org

import { SystemServiceLayer } from '../system/index.ts';
import { LicenseStore } from '../../license/store.ts';

export const layers = [SystemServiceLayer, LicenseStore];
