import { define } from "../utils.ts";

export default define.page(function App({ Component, state }) {
  return (
    <html data-theme="dark">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{state.title ?? "GitHub Tracker"}</title>
        <link rel="stylesheet" href="/styles.css" />
      </head>
      <body class="bg-base-100">
        <div class="flex h-screen">
          {/* The sidebar will be rendered by the index page, so we don't put it here directly */}
          <main class="flex-1 p-4 overflow-y-auto">
            <Component />
          </main>
        </div>
      </body>
    </html>
  );
});
