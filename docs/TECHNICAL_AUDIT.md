# Technical audit: Bruce BJS and ZIM feasibility

## Confirmed from Bruce source inspection

The current Bruce firmware source contains a lightweight JavaScript interpreter (mquickjs) and a script launcher. The launcher accepts `.js`, `.bjs` and `.bin` scripts from SD/LittleFS. The script browser checks `/scripts`, `/BruceScripts` and `/BruceJS`.

The interpreter allocates a bounded JavaScript heap. On a device without PSRAM, the source currently caps the engine arena at about 100,000 bytes (and may allocate less depending on available heap). This is a hard design constraint: do not build large in-memory indexes or load whole article databases into JS values.

The BJS storage implementation exposes directory listing and whole-file reads (`storageRead`). The inspected implementation calls `readBigFile`, then creates a JS string or Uint8Array copy. This is not suitable for reading large article chunks or a large ZIM file directly. We must locate/verify any seek/stream API before depending on it.

The display bindings expose drawing primitives, text, sprites, and image/JPEG/GIF-related functions. Exact touch/input bindings and text encoding/font behavior still need inspection on the Bruce version installed on the target CYD.

## Implications

- A direct ZIM reader written only in BJS is not yet proven feasible.
- A preprocessed data layout is a strong candidate: compact title index, article records stored in bounded chunks, and separate image assets.
- Even with preprocessing, random-access reads are important. If BJS cannot seek/read ranges efficiently, a small native Bruce binding may be needed.
- Do not load a complete title index into JS RAM. Use a sparse index or a compact binary search structure, with bounded reads.
- The article renderer should support a deliberately small HTML subset and internal-link mapping rather than a full browser engine.
- Images must be decoded one at a time, with dimension/size limits and a fallback when an image is unsupported or too large.

## UTF-8 and Portuguese

UTF-8 support must be tested independently at three layers:
1. File bytes are preserved correctly on SD.
2. BJS strings preserve UTF-8 bytes/code points as expected.
3. Bruce's font/rendering path actually contains glyphs for á, é, í, ó, ú, â, ê, ô, ã, õ and ç.

If the default font lacks glyphs, we need a compact font/glyph strategy or a supported native text-rendering path. Replacing accents with ASCII is not an acceptable final solution.

## Prototype gates

1. BJS smoke test: draw the Wikipedia-inspired white/blue layout.
2. Input test: tap navigation controls and read touch coordinates.
3. SD test: read a small file and a bounded binary sample without large allocations.
4. UTF-8 test: render Portuguese sample text correctly.
5. Image test: render a small supported image from SD.
6. Data test: open one preprocessed article and follow an internal link.
7. ZIM test: convert a real small ZIM archive and verify article text, images, and links end-to-end.

No full compatibility claim until all relevant gates pass on the target CYD and Bruce version.
