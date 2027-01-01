import { chromium } from "playwright-core";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";

export async function inspect(base, url, callback) {
  let context;
  try {
    context = await chromium.launchPersistentContext("", {
      channel: "chromium",
      headless: true,
      args: [
        "--disable-extensions-except=" + base,
        "--load-extension=" + base,
        "--auto-open-devtools-for-tabs",
      ],
    });
    const page = context.pages()[0];
    await page.goto(url);
    await page.waitForTimeout(1400);
    const cdp = await context.newCDPSession(page);
    const targets = async () =>
      (await cdp.send("Target.getTargets", { filter: [{}] })).targetInfos;
    const dt = (await targets()).find((t) => t.url.startsWith("devtools://"));
    let { sessionId } = await cdp.send("Target.attachToTarget", {
      targetId: dt.targetId,
      flatten: false,
    });
    let seq = 0;
    const rpc = (method, params = {}) =>
      new Promise((res, rej) => {
        const id = ++seq;
        const on = (ev) => {
          const m = JSON.parse(ev.message);
          if (m.id === id) {
            cdp.off("Target.receivedMessageFromTarget", on);
            m.error ? rej(m.error) : res(m.result);
          }
        };
        cdp.on("Target.receivedMessageFromTarget", on);
        cdp
          .send("Target.sendMessageToTarget", {
            sessionId,
            message: JSON.stringify({ id, method, params }),
          })
          .catch(rej);
      });
    const run = async (expression, contextId) => {
      const r = await rpc("Runtime.evaluate", {
        expression,
        contextId,
        returnByValue: true,
        awaitPromise: true,
      });
      if (r.exceptionDetails)
        throw Error(r.exceptionDetails.exception?.description);
      return r.result.value;
    };
    const errors = [];
    cdp.on("Target.receivedMessageFromTarget", (ev) => {
      const m = JSON.parse(ev.message);
      if (m.method === "Runtime.exceptionThrown")
        errors.push(m.params.exceptionDetails.exception?.description);
    });
    await rpc("Runtime.enable");
    const pane =
      '(await import("./ui/legacy/legacy.js")).InspectorView.InspectorView.instance().tabbedPane';
    const frontend = sessionId;
    let id;
    for (let i = 0; i < 50 && !id; i++) {
      const tabs = await run("(async()=>" + pane + ".tabIds())()");
      id = tabs.find((x) => x.endsWith("Nexus"));
      if (!id) await page.waitForTimeout(100);
    }
    assert.ok(id, "Nexus tab registration timed out");
    await run(
      "(async()=>" + pane + ".selectTab(" + JSON.stringify(id) + "))()",
    );
    let pt;
    for (let i = 0; i < 50 && !pt; i++) {
      pt = (await targets()).find((t) => t.url.endsWith("/panel.html"));
      if (!pt) await page.waitForTimeout(100);
    }
    assert.ok(pt, "Chrome did not show the Nexus tab");
    ({ sessionId } = await cdp.send("Target.attachToTarget", {
      targetId: pt.targetId,
      flatten: false,
    }));
    await rpc("Runtime.enable");
    const wait = async (check) => {
      for (let i = 0; i < 60; i++) {
        if (await check()) return;
        await page.waitForTimeout(100);
      }
      throw Error(
        "Timeout: " +
          check +
          " " +
          (await run("document.body.innerText.slice(0,200)")),
      );
    };
    const click = (selector) =>
      run("document.querySelector(" + JSON.stringify(selector) + ").click()");
    const panel = sessionId;
    return await callback({
      page,
      cdp,
      rpc,
      run,
      errors,
      wait,
      click,
      pane,
      showHost: () => {
        sessionId = frontend;
      },
      showPanel: () => {
        sessionId = panel;
      },
    });
  } finally {
    await context?.close();
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const [, , folder, address, selector] = process.argv;
  assert(
    folder && address,
    "Usage: node inspect-local.mjs <extension directory> <loopback URL> [button selector]",
  );
  const url = new URL(address);
  assert(
    ["http:", "https:"].includes(url.protocol) &&
      ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname),
    "Use a local development server",
  );
  await inspect(
    resolve(folder),
    url.href,
    async ({ page, wait, click, run, errors }) => {
      const local = () =>
        assert.equal(
          new URL(page.url()).origin,
          url.origin,
          "Unexpected navigation",
        );
      local();
      await wait(() => run('!document.querySelector(".primary").hidden'));
      await click(".primary");
      await wait(() =>
        run('document.querySelector(".status").innerText==="Recording"'),
      );
      local();
      await click(".updates-tab");
      if (selector) {
        await page.locator(selector).click({ timeout: 5000 });
        await page.waitForTimeout(600);
        local();
      }
      const updates = await run(
        'document.querySelector(".updates-view").innerText.slice(0,4000)',
      );
      await click(".primary");
      assert.deepEqual(errors, []);
      console.log(JSON.stringify({ connected: true, updates }));
    },
  );
}
