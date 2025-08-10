import { App, staticFiles } from "fresh";
import { define, type State } from "./utils.ts";
import { startTracker } from "./utils/tracker.ts";

export const app = new App<State>();

app.use(staticFiles());

// Include file-system based routes here
app.fsRoutes();

// Start the background tracker
startTracker();
