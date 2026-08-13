/**
 * Save a blob to the user's device.
 *
 * Mobile browsers are the reason this is not a two-line helper:
 * - A multi-megabyte `data:` URL in `href` makes iOS Safari show its download
 *   prompt and then drop the download without ever writing a file, so the blob
 *   is handed over as an object URL instead.
 * - Safari only follows a programmatic click on an anchor that is in the DOM.
 * - Revoking the object URL right after the click cancels the transfer, so the
 *   revoke is deferred.
 */
export async function saveBlob(blob: Blob, filename: string): Promise<void> {
  const supportsDownloadAttr = 'download' in document.createElement('a');

  // Older iOS Safari has no `download` attribute; the share sheet ("Save to
  // Photos" / "Save to Files") is the only way to get a file out of the page.
  if (!supportsDownloadAttr && typeof navigator.share === 'function') {
    try {
      const file = new File([blob], filename, { type: blob.type });
      if (!navigator.canShare || navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file] });
        return;
      }
    } catch (err) {
      // The user dismissing the share sheet is not an error.
      if (err instanceof DOMException && err.name === 'AbortError') return;
      // Anything else: fall through to the anchor path below.
    }
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
