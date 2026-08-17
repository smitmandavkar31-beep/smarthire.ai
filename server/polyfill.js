import buffer from "node:buffer";
import nodeModule from "node:module";

if (!buffer.SlowBuffer) {
  buffer.SlowBuffer = buffer.Buffer;
}

try {
  const require = nodeModule.createRequire(import.meta.url);
  const buf = require("buffer");
  if (!buf.SlowBuffer) {
    buf.SlowBuffer = buf.Buffer;
  }
} catch (e) {}
