const fileConfig = require('../config.json');

function parseBool(value, fallback) {
    if (value === undefined || value === null || String(value).trim() === '') return fallback;
    const normalized = String(value).trim().toLowerCase();
    if (normalized === '1' || normalized === 'true') return true;
    if (normalized === '0' || normalized === 'false') return false;
    return fallback;
}

function parseList(value, fallback) {
    if (value === undefined || value === null || String(value).trim() === '') return fallback;
    const list = String(value).split(',').map(v => v.trim()).filter(Boolean);
    return list.length ? list : fallback;
}

function parsePort(value, fallback) {
    if (value === undefined || value === null || String(value).trim() === '') return fallback;
    const parsed = Number(value);
    return Number.isInteger(parsed) && parsed > 0 && parsed <= 65535 ? parsed : fallback;
}

function parseURL(value, fallback) {
    const raw = (value !== undefined && value !== null && String(value).trim() !== '') ? String(value).trim() : fallback;
    return typeof raw === 'string' ? raw.replace(/\/+$/, '') : raw;
}

module.exports = {
    ...fileConfig,
    test_server_ids: parseList(process.env.TEST_SERVER_IDS, fileConfig.test_server_ids),
    developer_ids: parseList(process.env.DEVELOPER_IDS, fileConfig.developer_ids),
    lockBotToDevOnly: parseBool(process.env.LOCK_BOT_TO_DEV_ONLY, fileConfig.lockBotToDevOnly),
    enableWebServer: parseBool(process.env.ENABLE_WEB_SERVER, fileConfig.enableWebServer),
    serverPort: parsePort(process.env.SERVER_PORT || process.env.PORT, fileConfig.serverPort),
    siteURL: parseURL(process.env.SITE_URL, fileConfig.siteURL),
    changelogURL: parseURL(process.env.CHANGELOG_URL, fileConfig.changelogURL),
    supportURL: parseURL(process.env.SUPPORT_URL, fileConfig.supportURL),
};
