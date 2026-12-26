// Used only at build time to write the page's text into index.html, so search
// engines and AI crawlers can read it without running JavaScript.
import { renderToString } from "react-dom/server";
import App from "./App";

export const render = () => renderToString(<App />);
