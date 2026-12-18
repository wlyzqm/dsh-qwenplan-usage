/**
 * UI/model-display naming rules only. Always pass the original id to the
 * endpoint; display names and versions never identify a model in requests.
 */

const QwenModelNames = (() => {
  function token(word) {
    if (/^(?:[a-z]?\d+(?:\.\d+)*[a-z]?|vl|mt|ai|ocr)$/i.test(word)) return word.toUpperCase();
    if (/^moe$/i.test(word)) return 'MoE';
    return word.charAt(0).toUpperCase() + word.slice(1);
  }

  function splitVersion(id) {
    // MMDD, YYYYMMDD and YYYY-MM-DD. Keep all leading zeros as text.
    const match = /^(.+)[_-](\d{4}|(?:19|20)\d{6}|(?:19|20)\d{2}-\d{2}-\d{2})$/.exec(id);
    if (!match) return [id, ''];
    const ver = match[2];
    const digits = ver.replace(/-/g, '');
    const year = digits.length === 8 ? Number(digits.slice(0, 4)) : 2000;
    const month = Number(digits.slice(-4, -2));
    const day = Number(digits.slice(-2));
    if (month < 1 || month > 12 || day < 1 || day > new Date(Date.UTC(year, month, 0)).getUTCDate()) {
      return [id, ''];
    }
    return [match[1], ver];
  }

  const defaults = Object.freeze([
    Object.freeze({ prefix: 'qwen', label: 'Qwen', style: 'space' }),
    Object.freeze({ prefix: 'glm', label: 'GLM', style: 'dash' }),
    Object.freeze({ prefix: 'deepseek', label: 'DeepSeek', style: 'dash' }),
  ]);

  function brandFor(id, custom = []) {
    if (/^auto$/i.test(id)) return defaults[0];
    const lower = id.toLowerCase();
    return [...defaults, ...custom]
      .sort((a, b) => b.prefix.length - a.prefix.length)
      .find((b) => lower.startsWith(b.prefix) && /^(?:$|[-_\d])/.test(lower.slice(b.prefix.length)));
  }

  function suggest(id, custom = [], brandLabel = '') {
    const blank = { name: '', version: '' };
    if (typeof id !== 'string' || !id.trim()) return blank;
    const [base, version] = splitVersion(id.trim());
    if (/^auto$/i.test(base)) return { name: 'Auto', version };
    // Structure first. Brand-specific capitalization is optional, never an eligibility test.
    const rule = brandFor(base, custom);
    const raw = rule?.prefix || /^[a-z]+/i.exec(base)?.[0];
    if (!raw) return blank;
    const key = raw.toLowerCase();
    const rest = base.slice(raw.length);
    const match = /^([-_]?)([a-z]?\d+(?:\.\d+)*)(?:[-_]([a-z0-9]+(?:[-_][a-z0-9]+)*))?$/i.exec(rest);
    const family = rule && /^[-_]([a-z][a-z0-9]*(?:[-_][a-z0-9]+)*)$/i.exec(rest);
    if (!match && !family) return blank;
    const branded = typeof brandLabel === 'string' && brandLabel.toLowerCase() === key ? brandLabel : token(raw);
    const brand = rule?.label || branded;
    const suffix = match ? match[3] : family[1];
    const sep = rule?.style === 'space' ? ' ' : '-';
    const series = match ? (key === 'qwen' || !match[1] ? '' : sep) + match[2].toUpperCase() : '';
    const tail = suffix ? sep + suffix.split(/[-_]/).map(token).join(sep) : '';
    return { name: brand + series + tail, version };
  }

  function resolve(id, overrides = {}, custom = []) {
    const guess = suggest(id, custom);
    const name = typeof overrides.displayName === 'string' ? overrides.displayName.trim() : guess.name;
    // Missing version means recommend. The empty string explicitly hides the badge.
    const version = typeof overrides.displayVersion === 'string' ? overrides.displayVersion.trim() : guess.version;
    return { id, name, version };
  }

  function diff(id, name, version, custom = []) {
    const guess = suggest(id, custom);
    const values = {};
    if (name.trim() !== guess.name) values.displayName = name.trim();
    if (version.trim() !== guess.version) values.displayVersion = version.trim();
    return values;
  }

  return Object.freeze({ defaults, brandFor, suggest, resolve, diff });
})();

export default QwenModelNames;
export const { defaults, brandFor, suggest, resolve, diff } = QwenModelNames;
