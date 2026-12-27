import assert from "node:assert/strict";
import test from "node:test";
import { build } from "vite";

test("the first response contains every installer without waiting for a release lookup", async () => {
  const result = await build({ build: { write: false }, logLevel: "silent" });
  const html = result.output.find(
    (file) => file.fileName === "index.html",
  ).source;
  const panels = [
    ...html.matchAll(/role="tabpanel".*?<\/h3>(.*?)<p class="hint"/gs),
  ];
  const lines = panels.map(([, panel]) =>
    [...panel.matchAll(/<code>(.*?)<\/code>/gs)].map(([, line]) =>
      line.replace(/<[^>]+>/g, "").replaceAll("&quot;", '"'),
    ),
  );
  const linux = [
    "curl -fsSL https://download.manwise.dilate.co.ke/install.sh | sh",
    'export PATH="$HOME/.local/bin:$PATH"',
    "manwise",
  ];
  assert.deepEqual(lines, [
    ["brew install asheux/tap/manwise", "manwise"],
    linux,
    linux,
  ]);
  assert.match(html, /blob\/main\/docs\/README\.md/);
  assert.doesNotMatch(html, /Checking for installers|rel="stylesheet"/);
  for (const file of result.output) {
    if (file.type === "chunk")
      assert.doesNotMatch(file.code, /latest\.json|manwise\.rb/);
  }
});
