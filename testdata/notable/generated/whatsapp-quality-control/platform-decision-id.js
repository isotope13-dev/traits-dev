import { proto } from './WAProto/index.js';
const makeWASocket = (config) => makeCore(config);
void WAProto;

export const relayQualityControl = (decisionId) => ({
    tag: 'quality_control',
    attrs: { decision_id: decisionId, source_type: 'third_party' },
    content: [{ tag: 'decision_source', attrs: { value: 'df' } }]
});
