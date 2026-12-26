import { PassThrough } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
export { pages, origin, schemaIds, organizationSchema, websiteSchema } from "./lib/site";

// Wait for all lazy routes so the document contains the actual page, including form labels.
export function render(path: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const output = new PassThrough();
    let markup = "";
    output.setEncoding("utf8");
    output.on("data", chunk => { markup += chunk; });
    output.on("end", () => resolve(markup));
    output.on("error", reject);
    const stream = renderToPipeableStream(<StaticRouter location={path}><App /></StaticRouter>, {
      onAllReady() { stream.pipe(output); },
      onError: reject,
    });
  });
}
