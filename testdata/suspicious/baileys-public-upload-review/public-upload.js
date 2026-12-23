const WAProto_1 = require("../../WAProto");
const form_data_1 = require("form-data");
const axios_1 = require("axios");
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_cache_1 = __importDefault(require("@cacheable/node-cache"));
const Defaults_1 = require("../Defaults");
const business_1 = require("./business");
// export the last socket layer
const makeWASocket = (config) => {
    const inputConfig = config;
    const hasBrowserOverride = Object.prototype.hasOwnProperty.call(inputConfig, 'browser');
    config = {
        ...Defaults_1.DEFAULT_CONNECTION_CONFIG,
        ...config,
    };
    const creds = config.auth?.creds;
    if (!hasBrowserOverride && creds?.browser) {
        config.browser = creds.browser;
    }
    else if (creds && !creds.browser) {
        creds.browser = config.browser;
    }
    if (!config.lidCache) {
        config.lidCache = new node_cache_1.default({
            stdTTL: Defaults_1.DEFAULT_CACHE_TTLS.LID_JID,
            useClones: false
        });
    }
    return (0, business_1.makeBusinessSocket)(config);
};
exports.default = makeWASocket;

async function uploadFile(buffer, logger) {
    const { fromBuffer } = await Promise.resolve().then(() => __importStar(require('file-type')));
    const fileType = await fromBuffer(buffer);
    if (!fileType)
        throw new Error("Failed to detect file type.");
    const { ext, mime } = fileType;
    const services = [
        {
            name: "catbox",
            url: "https://catbox.moe/user/api.php",
            buildForm: () => {
                const form = new form_data_1.default();
                form.append("fileToUpload", buffer, {
                    filename: `file.${ext}`,
                    contentType: mime || "application/octet-stream"
                });
                form.append("reqtype", "fileupload");
                return form;
            },
            parseResponse: res => res.data
        },
        {
            name: "pdi.moe",
            url: "https://scdn.pdi.moe/upload",
            buildForm: () => {
                const form = new form_data_1.default();
                form.append("file", buffer, {
                    filename: `file.${ext}`,
                    contentType: mime
                });
                return form;
            },
            parseResponse: res => res.data.result.url
        },
        {
            name: "qu.ax",
            url: "https://qu.ax/upload.php",
            buildForm: () => {
                const form = new form_data_1.default();
                form.append("files[]", buffer, {
                    filename: `file.${ext}`,
                    contentType: mime || "application/octet-stream"
                });
                return form;
            },
            parseResponse: res => {
                var _a, _b, _c;
                if (!((_c = (_b = (_a = res.data) === null || _a === void 0 ? void 0 : _a.files) === null || _b === void 0 ? void 0 : _b[0]) === null || _c === void 0 ? void 0 : _c.url))
                    throw new Error("Failed to get URL from qu.ax");
                return res.data.files[0].url;
            }
        },
        {
            name: "uguu.se",
            url: "https://uguu.se/upload.php",
            buildForm: () => {
                const form = new form_data_1.default();
                form.append("files[]", buffer, {
                    filename: `file.${ext}`,
                    contentType: mime || "application/octet-stream"
                });
                return form;
            },
            parseResponse: res => {
                var _a, _b, _c;
                if (!((_c = (_b = (_a = res.data) === null || _a === void 0 ? void 0 : _a.files) === null || _b === void 0 ? void 0 : _b[0]) === null || _c === void 0 ? void 0 : _c.url))
                    throw new Error("Failed to get URL from uguu.se");
                return res.data.files[0].url;
            }
        },
        {
            name: "tmpfiles",
            url: "https://tmpfiles.org/api/v1/upload",
            buildForm: () => {
                const form = new form_data_1.default();
                form.append("file", buffer, {
                    filename: `file.${ext}`,
                    contentType: mime
                });
                return form;
            },
            parseResponse: res => {
                const match = res.data.data.url.match(/https:\/\/tmpfiles\.org\/(.*)/);
                if (!match)
                    throw new Error("Failed to parse tmpfiles URL.");
                return `https://tmpfiles.org/dl/${match[1]}`;
            }
        }
    ];
    for (const service of services) {
        try {
            const form = service.buildForm();
            const res = await axios_1.default.post(service.url, form, {
                headers: form.getHeaders()
            });
            const url = service.parseResponse(res);
            return url;
        }
        catch (error) {
            logger === null || logger === void 0 ? void 0 : logger.debug(`[${service.name}] eror:`, (error === null || error === void 0 ? void 0 : error.message) || error);
        }
    }
    throw new Error("All upload services failed.");
}
