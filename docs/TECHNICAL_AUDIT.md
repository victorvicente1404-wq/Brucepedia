# Technical audit: Bruce BJS and ZIM feasibility

## Target version pinned

The target is Bruce **1.17**, release commit `2b6ba4d` (released 12 November 2026). Source-level checks below use that release commit, not an unpinned development branch.

Reference: https://github.com/BruceDevices/firmware/releases/tag/1.17

## Confirmed from Bruce 1.17 source inspection

- The firmware includes the mquickjs JavaScript interpreter and a script launcher for `.js`, `.bjs` and `.bin` scripts from SD/LittleFS. The launcher searches `/scripts`, `/BruceScripts` and `/BruceJS`.
- The interpreter uses a bounded JS memory arena. On devices without PSRAM, the source limits this arena to roughly 100 KB or less depending on available heap. Large in-memory indexes and whole-database loads are out of scope.
- The `display` module exposes `width()`, `height()`, `color()`, `fillScreen()`, `drawFillRect()`, `drawLine()`, `drawText()`, text color/size/alignment, JPEG/GIF helpers, and sprites.
- The `keyboard` module exposes navigation and button state functions such as `getPrevPress()`, `getSelPress()`, `getNextPress()`, `getEscPress()` and `getAnyPress()`. The bundled browser script demonstrates `display`, `keyboard`, `dialog.createTextViewer()` and `wifi.httpFetch()`.
- The `wifi` module exposes `httpFetch()`, so a future online-assisted companion mode may be possible, but it is not required for the offline reader.
- The BJS storage implementation exposes directory listing and whole-file reads (`storage.read`). The inspected `storage.read` implementation calls `readBigFile`, then creates a JS string or Uint8Array copy. It does not expose a bounded seek/read-range API through this binding. This is not suitable for direct random access into a large ZIM file.
- The generic `touchRead(pin)` binding found in the GPIO module reads ESP32 capacitive touch-sensor pins; it is not a touchscreen coordinate API. No BJS binding for CYD touchscreen x/y coordinates has been confirmed. The first prototype should use Bruce's keyboard/navigation abstraction until touchscreen input is verified.
- JPEG display support can render a file from storage; image dimensions and decoder memory limits still need hardware tests.

## Implications

- A standalone BJS reader can draw a UI and navigate using the available keyboard abstraction, but full touchscreen hit-testing is not yet established.
- Direct ZIM parsing in BJS is not proven feasible. ZIM archives commonly require compressed-cluster access and decompression; the current BJS storage binding reads whole files rather than bounded ranges.
- A preprocessed data layout remains the leading candidate: compact title lookup, small article records, and separate image assets. We need a way to access bounded records without loading a whole archive into the JS heap.
- If BJS cannot perform efficient range reads, options are a small native Bruce binding (requiring a custom Bruce build) or a preprocessor that emits small files the existing BJS API can safely read.
- Keep the first implementation inside the existing Bruce Scripts menu. Do not require reflashing or replacing Bruce for the initial prototype.

## UTF-8 and Portuguese

UTF-8 support must be tested independently at three layers:
1. File bytes are preserved correctly on SD.
2. BJS strings preserve UTF-8 bytes/code points as expected.
3. Bruce's active font/rendering path actually contains glyphs for á, é, í, ó, ú, â, ê, ô, ã, õ and ç.

If the default font lacks glyphs, we need a compact font/glyph strategy or a supported native text-rendering path. Replacing accents with ASCII is not an acceptable final solution.

## Prototype gates

1. **Drawing and font smoke test:** render the Wikipedia-inspired white/blue screen and Portuguese sample text.
2. **Input test:** confirm button/navigation input on the actual CYD; investigate touchscreen coordinate support separately.
3. **SD test:** read a small file and determine whether a safe bounded binary-read path exists.
4. **Image test:** render a small supported image from SD.
5. **Data test:** open one prepared article and follow an internal link.
6. **ZIM test:** convert a real small ZIM archive and verify article text, images, and links end-to-end.

No full compatibility claim until the relevant gates pass on the target CYD running Bruce 1.17.
