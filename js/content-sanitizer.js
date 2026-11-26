/**
 * ContentSanitizer - Security utility for sanitizing HTML and URLs
 * Prevents XSS attacks and validates external content
 */
class ContentSanitizer {
  /**
   * Escapes HTML special characters to prevent XSS
   * @param {string} text - Text to escape
   * @returns {string} - Escaped HTML-safe text
   */
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  /**
   * Sanitizes URLs to allow only safe protocols
   * @param {string} url - URL to sanitize
   * @returns {string} - Sanitized URL or '#' if invalid
   */
  sanitizeUrl(url) {
    if (typeof url !== 'string') return '#';

    const trimmed = url.trim();
    if (!trimmed) return '#';

    // Rechazar URLs protocol-relativas (//evil.com) y esquemas peligrosos
    if (trimmed.startsWith('//')) return '#';

    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
      try {
        const parsed = new URL(trimmed);
        if (!['http:', 'https:', 'mailto:'].includes(parsed.protocol)) {
          return '#';
        }
      } catch {
        return '#';
      }
    }

    // Las rutas relativas del portafolio son seguras
    return trimmed;
  }

  /**
   * Strips all HTML tags from a string
   * @param {string} html - HTML string
   * @returns {string} - Plain text without tags
   */
  stripTags(html) {
    const div = document.createElement('div');
    div.innerHTML = html;
    return div.textContent || div.innerText || '';
  }
}
