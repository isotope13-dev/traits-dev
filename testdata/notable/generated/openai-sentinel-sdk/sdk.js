/* OpenAI Sentinel anti-abuse SDK script context. */
var SentinelSDK = function () {};
var endpoint = "https://chatgpt.com/backend-api/sentinel/";
var proof = { cachedProof: null };
var guard = "(((.+)+)+)+$";
