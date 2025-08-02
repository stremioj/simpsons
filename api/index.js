
const { addonBuilder } = require("stremio-addon-sdk");
const builder = new addonBuilder({
    id: "simpsons.addon",
    version: "1.0.0",
    name: "Simpsons Stream",
    description: "Live stream for Simpsons",
    resources: ["stream"],
    types: ["movie"],
    catalogs: []
});

const streamUrl = "https://5nhp186eg31fofnc.chinese-restaurant-api.site/v3/variant/VE1AO1NTbu8mbv12LxEWM21ycrNWYyR3LwQ2M3ITOxEDNiRDMtUjZiFWLiF2N00CZ5gTZtYmNyUGO0IGO/master.m3u8";

builder.defineStreamHandler((args) => {
    return Promise.resolve({
        streams: [
            { title: "Simpsons Live", url: streamUrl }
        ]
    });
});

module.exports = (req, res) => {
    const url = require('url').parse(req.url).pathname;
    if (url === "/manifest.json") {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(builder.getManifest()));
    } else if (url.startsWith("/stream/")) {
        builder.getInterface().get(req, res);
    } else {
        res.statusCode = 404;
        res.end("Not Found");
    }
};
