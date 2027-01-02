import { start } from "./app/start";
import "./styles/tokens.css";
import "./styles/base.css";

const container = document.getElementById("root");
if (container) {
  await start(container);
}
