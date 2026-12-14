/**
 * Entry point for `node --import`. Installs the resolution hooks in
 * ./ts-path-hooks.mjs on the module loader thread.
 */
import { register } from "node:module";

register("./ts-path-hooks.mjs", import.meta.url);
