// Test bootstrap: keep unit/integration tests out of the production media cache.
// Without this, PreparedMediaStore defaults to %LOCALAPPDATA%\Ulanzi\PluginMediaCache\...,
// whose PID owner lock collides with a running Studio plugin process and rejects GIF slides.
// SLIDEIMG_CACHE_ROOT is further namespaced per-process by PreparedMediaStore itself.
import { tmpdir } from "node:os";
import { join } from "node:path";

if (!process.env.SLIDEIMG_CACHE_ROOT) {
  process.env.SLIDEIMG_CACHE_ROOT = join(tmpdir(), "slideimg-tests");
}
