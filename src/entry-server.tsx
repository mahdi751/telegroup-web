import { Writable } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { ThemeProvider } from "./theme/ThemeContext";
import App from "./App";

export { routes, NOT_FOUND_PATH, NOT_FOUND_MODULE } from "./routes";
export { services } from "./data/services";

export type RenderResult = {
  html: string;
  head: string;
  htmlAttributes: string;
};

const RENDER_TIMEOUT_MS = 10_000;

export function render(url: string): Promise<RenderResult> {
  const helmetContext: { helmet?: HelmetServerState } = {};

  return new Promise((resolve, reject) => {
    let settled = false;
    const chunks: Buffer[] = [];
    const errors: unknown[] = [];

    const fail = (err: unknown) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      reject(err instanceof Error ? err : new Error(String(err)));
    };

    const sink = new Writable({
      write(chunk, _enc, cb) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
        cb();
      },
      final(cb) {
        cb();
        if (settled) return;
        if (errors.length) {
          fail(errors[0]);
          return;
        }
        settled = true;
        clearTimeout(timer);
        const h = helmetContext.helmet;
        if (!h) {
          reject(new Error(`No Helmet data collected for ${url}`));
          return;
        }
        resolve({
          html: Buffer.concat(chunks).toString("utf8"),
          head: [
            h.title.toString(),
            h.meta.toString(),
            h.link.toString(),
            h.script.toString(),
          ].join(""),
          htmlAttributes: h.htmlAttributes.toString(),
        });
      },
    });
    sink.on("error", fail);

    const stream = renderToPipeableStream(
      <HelmetProvider context={helmetContext}>
        <ThemeProvider>
          <StaticRouter location={url}>
            <App />
          </StaticRouter>
        </ThemeProvider>
      </HelmetProvider>,
      {
        onAllReady() {
          stream.pipe(sink);
        },
        onShellError: fail,
        onError(err) {
          errors.push(err);
        },
      }
    );

    const timer = setTimeout(() => {
      stream.abort();
      fail(new Error(`Render timed out after ${RENDER_TIMEOUT_MS}ms for ${url}`));
    }, RENDER_TIMEOUT_MS);
  });
}
