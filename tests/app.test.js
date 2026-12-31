const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");

test("HTML contains dashboard heading", () => {
    const html = fs.readFileSync("index.html", "utf8");
    assert.match(html, /DevOps Dashboard/);
});

test("CSS contains body styling", () => {
    const css = fs.readFileSync("style.css", "utf8");
    assert.match(css, /font-family/);
});

test("JavaScript contains deployment functionality", () => {
    const js = fs.readFileSync("script.js", "utf8");
    assert.match(js, /Deployment status/);
});
