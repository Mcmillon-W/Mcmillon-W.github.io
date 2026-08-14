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

test("server-renders the Mcmillon Walton portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Mcmillon Walton — Android Developer<\/title>/i);
  assert.match(html, /Hello, I&#x27;m Mcmillon Walton/);
  assert.match(html, /Based in Noida/);
  assert.match(html, /Working in Gurugram/);
  assert.match(html, /Zomato \/ District \(Eternal\)/);
  assert.match(html, /Indian Institute of Technology Ropar/);
  assert.match(html, /Equalizer: Sound and Video/);
  assert.match(html, /Paamalai: Tamil church hymns/);
  assert.match(html, /Money Manager: Expense Tracker/);
  assert.match(html, /Voyager/);
  assert.match(html, /53M/);
  assert.match(html, /Compose Multiplatform/);
  assert.match(html, /CGPA of 8\.6/);
  assert.match(html, /mcmillon12watson@gmail\.com/);
  assert.match(html, /Capabilities/);
  assert.match(html, /Let&#x27;s make something useful/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});
