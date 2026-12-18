/**
 * Client entry of dsh-qwenplan-usage.
 *
 * Registers one module-loader factory that wires the usage page, composer
 * credit ring, sidebar settings, and the provider model picker additions.
 */
import { attachProviderUi, ProviderKeyCard, ProviderSettings } from './provider.js';
import { createUsageModule } from './usage.js';

window.__ModuleLoader__.load({
  id: 'dsh-qwenplan-usage',
  factory: (require) => {
    const usage = createUsageModule({
      react: require('react'),
      reactDom: require('react-dom'),
      attachProviderUi,
      ProviderSettings,
      ProviderKeyCard,
    });
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
    exports.apply = usage.apply;
    exports.inject = usage.inject;
    return module.exports;
  },
});
