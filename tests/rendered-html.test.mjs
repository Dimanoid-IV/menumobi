import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the MenuMobi concept and all purchase paths", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>MenuMobi demo · Trilingual QR menu for cafés<\/title>/i);
  assert.match(html, /Kontseptsiooni-demo · mitte ametlik menüü/);
  assert.match(html, />ET<\/button>/);
  assert.match(html, />RU<\/button>/);
  assert.match(html, />EN<\/button>/);
  assert.match(html, /https:\/\/buy\.stripe\.com\/aFadR8872epdcz719y2Ry02/);
  assert.match(html, /https:\/\/buy\.stripe\.com\/aFa6oG8725SH0QpcSg2Ry01/);
  assert.match(html, /https:\/\/buy\.stripe\.com\/00wbJ04UQ4OD7eN4lK2Ry03/);
  assert.match(html, /3-punkti audit · alates 1 €/);
  assert.match(html, /Broneeri piloot · 1 €/);
  assert.match(html, /Maksa kohe · 19 €/);
});

test("publishes share and search metadata", async () => {
  const response = await render();
  const html = await response.text();

  assert.match(html, /property="og:title" content="MenuMobi · A trilingual mobile menu for €19"/);
  assert.match(html, /name="twitter:card" content="summary"/);
  assert.match(html, /name="robots" content="index, follow"/);
  assert.match(
    html,
    /rel="canonical" href="https:\/\/menumobi-seitse-c-demo\.popartee\.chatgpt\.site\/"/,
  );
  assert.match(html, /rel="icon"[^>]+icon\.svg/);
});
