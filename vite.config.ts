import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { defineConfig } from "vite";
import { Page } from "./src/Page";

export default defineConfig({
  plugins: [
    {
      name: "static-installer",
      transformIndexHtml: {
        order: "pre",
        handler(html) {
          // Ship the layout, book and commands in the first response. Vite
          // still resolves the font URL and minifies the inline stylesheet.
          const css = readFileSync("src/style.css", "utf8");
          const logo =
            "data:image/svg+xml;base64," +
            readFileSync("public/book.svg", "base64");
          return html
            .replace("<!--styles-->", () => `<style>${css}</style>`)
            .replace("<!--installer-->", () =>
              renderToStaticMarkup(createElement(Page, { logo })),
            );
        },
      },
    },
  ],
});
