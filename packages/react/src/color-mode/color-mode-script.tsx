import {
  colorModeAttribute,
  defaultColorModeStorageKey,
  isColorMode,
  type ColorMode
} from './color-mode'

export interface ColorModeScriptProps {
  /** Mode used until the user picks one. Defaults to `system`. */
  defaultMode?: ColorMode
  /** `localStorage` key of the chosen mode. Defaults to `polaris-color-mode`. */
  storageKey?: string
  /** Nonce for the `<script>` tag, for a Content Security Policy. */
  nonce?: string
}

/** JSON that is also safe inside a `<script>` tag. */
function toScriptLiteral(value: string) {
  return JSON.stringify(value).replaceAll('<', '\\u003c')
}

/**
 * Sets the color mode on `<html>` before the page paints, so it doesn't
 * flash in the wrong mode. Render it in `<head>`.
 *
 * Reads the mode chosen with `useColorMode` from `localStorage`, or follows
 * the system, and writes it to `data-color-mode` and `color-scheme`. While the
 * mode is `system`, it keeps following the system as it changes.
 *
 * React runs this script only when it is rendered on the server. In an app
 * rendered in the browser alone, `useColorMode` applies the stored mode when
 * it mounts.
 */
export function ColorModeScript({
  defaultMode = 'system',
  storageKey = defaultColorModeStorageKey,
  nonce
}: ColorModeScriptProps) {
  if (!isColorMode(defaultMode)) {
    throw new Error(`[Polaris] Invalid defaultMode provided to ColorModeScript: ${defaultMode}`)
  }

  const code = `(function () {
  var root = document.documentElement;
  var query = '(prefers-color-scheme: dark)';
  function read() {
    var mode;
    try {
      mode = localStorage.getItem(${toScriptLiteral(storageKey)});
    } catch (error) {
      // Storage can be blocked; the default mode applies then.
    }
    return mode === 'light' || mode === 'dark' || mode === 'system' ? mode : ${toScriptLiteral(defaultMode)};
  }
  function show() {
    var mode = read();
    if (mode === 'system') mode = matchMedia(query).matches ? 'dark' : 'light';
    root.setAttribute(${toScriptLiteral(colorModeAttribute)}, mode);
    root.style.colorScheme = mode;
  }
  show();
  matchMedia(query).addEventListener('change', function () {
    if (read() === 'system') show();
  });
})();`

  return <script nonce={nonce} dangerouslySetInnerHTML={{ __html: code }} />
}
