/**
 * Google One SKU rewriter for Shadowrocket.
 * New 30TB target IDs from the latest catalog. Local logging only.
 */
"use strict";

// Default: iOS Google Mobile 30TB monthly. Alternative: "com.google.one.30tb.m".
var TARGET = "com.google.GoogleMobile.30tb.m";

var REPLACE = [
  ["g1.ios.30gb.m", TARGET],
  ["g1.ios.20tb.m.v2", TARGET],
  ["g1.ios.30tb.ai.pro.m", TARGET]
];

var body = $response && $response.body;
var url = ($request && $request.url) || "?";

if (!body || typeof body !== "string") {
  console.log("[g1] no body " + url);
  $done({});
} else {
  var binary = /[\x00-\x08\x0e-\x1f]/.test(body);
  var hits = 0;

  for (var i = 0; i < REPLACE.length; i++) {
    var from = REPLACE[i][0];
    var to = REPLACE[i][1];

    if (body.indexOf(from) === -1) continue;

    if (binary && from.length !== to.length) {
      console.log("[g1] skip unequal replacement in binary body: " + from);
      continue;
    }

    var n = body.split(from).length - 1;
    body = body.split(from).join(to);
    hits += n;
    console.log("[g1] " + from + " -> " + to + " x" + n);
  }

  console.log("[g1] " + url + " hits=" + hits);
  $done(hits ? { body: body } : {});
}