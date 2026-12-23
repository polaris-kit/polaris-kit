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
 * the system, and writes it to `data-color-mode` and `color-scheme`.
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
  try {
    var mode = localStorage.getItem(${toScriptLiteral(storageKey)});
    if (mode !== 'light' && mode !== 'dark' && mode !== 'system') mode = ${toScriptLiteral(defaultMode)};
    if (mode === 'system') mode = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute(${toScriptLiteral(colorModeAttribute)}, mode);
    document.documentElement.style.colorScheme = mode;
  } catch (error) {
    // Storage can be blocked; without the attribute the CSS follows prefers-color-scheme.
  }
})();`

  return <script nonce={nonce} dangerouslySetInnerHTML={{ __html: code }} />
}
