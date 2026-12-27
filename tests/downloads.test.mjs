import assert from "node:assert/strict";
import test from "node:test";
import { downloads } from "../src/downloads.ts";

const asset = (name, download_count) => ({ name, download_count });
const next = {
  headers: { Link: '<https://api.github.com/releases?page=2>; rel="next"' },
};

test("counts binaries across pages, excluding supporting files and previews", async (t) => {
  const pages = [
    Response.json(
      [
        { prerelease: true, tag_name: "v1.0.0", assets: [] },
        {
          tag_name: "v0.2.1",
          assets: [
            asset("manwise-linux-aarch64", 11),
            asset("manwise-macos-arm64", 4),
            asset("manwise.1", 95),
            asset("SHA256SUMS", 95),
            asset("manwise-linux-arm64.mcpb", 23),
          ],
        },
        { draft: true, assets: [asset("manwise-linux-x86_64", 100)] },
        { prerelease: true, assets: [asset("manwise-macos-arm64", 100)] },
      ],
      next,
    ),
    Response.json([
      {
        assets: [
          asset("manwise-linux-x86_64", 8),
          asset("manwise-macos-x86_64", 1),
        ],
      },
    ]),
  ];
  t.mock.method(
    globalThis,
    "fetch",
    async (url) => pages[new URL(url).searchParams.get("page") - 1],
  );
  assert.deepEqual(await downloads(), { mac: 5, linux: 19, version: "v0.2.1" });
});

test("an empty release list is a confirmed zero", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json([]));
  assert.deepEqual(await downloads(), { mac: 0, linux: 0 });
});

test("an unavailable page or invalid count never produces a partial total", async (t) => {
  const responses = [
    Response.json([{ assets: [asset("manwise-linux-x86_64", 7)] }], next),
    new Response(null, { status: 403 }),
    Response.json([{ assets: [asset("manwise-macos-arm64", -1)] }]),
  ];
  t.mock.method(globalThis, "fetch", async () => responses.shift());
  await assert.rejects(downloads(), /unavailable/);
  await assert.rejects(downloads(), /Invalid download count/);
});
