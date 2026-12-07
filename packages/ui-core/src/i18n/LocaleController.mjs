import { DEFAULT_LOCALE, LOCALE_OPTIONS, SUPPORTED_LOCALES, translateMessage, translatePhrase } from './catalogs.mjs';

function safeStorage(storage) {
    if (storage) return storage;
    try { return globalThis.localStorage ?? null; } catch { return null; }
}

function detectBrowserLocale(navigatorRef = globalThis.navigator) {
    const candidates = navigatorRef?.languages?.length ? navigatorRef.languages : [navigatorRef?.language];
    for (const candidate of candidates) {
        if (!candidate) continue;
        if (SUPPORTED_LOCALES.includes(candidate)) return candidate;
        const normalized = String(candidate).toLowerCase();
        if (normalized.startsWith('es-ar')) return 'es-AR';
        if (normalized.startsWith('es-mx')) return 'es-MX';
        if (normalized.startsWith('es-es')) return 'es-ES';
        if (normalized.startsWith('es')) return 'es-419';
        if (normalized.startsWith('en-gb')) return 'en-GB';
        if (normalized.startsWith('en')) return 'en-US';
    }
    return DEFAULT_LOCALE;
}

export function normalizeLocale(value, fallback = DEFAULT_LOCALE) {
    return SUPPORTED_LOCALES.includes(value) ? value : fallback;
}

export class LocaleController {
    constructor(options = {}) {
        this.storage = safeStorage(options.storage);
        this.storageKey = options.storageKey ?? 'nvts-locale';
        this.documentRef = options.documentRef ?? globalThis.document ?? null;
        this.listeners = new Set();
        const storedLocale = this.readStoredLocale();
        this.locale = normalizeLocale(storedLocale ?? detectBrowserLocale(options.navigatorRef), options.defaultLocale ?? DEFAULT_LOCALE);
        this.applyDocumentLocale();
    }

    getLocale() { return this.locale; }

    setLocale(locale, options = {}) {
        const next = normalizeLocale(locale, this.locale);
        if (next === this.locale) return next;
        const previous = this.locale;
        this.locale = next;
        this.applyDocumentLocale();
        if (options.persist !== false) this.persistLocale();
        const detail = Object.freeze({ locale: next, previous });
        for (const listener of this.listeners) listener(detail);
        this.documentRef?.defaultView?.dispatchEvent?.(new this.documentRef.defaultView.CustomEvent('nvts:locale-changed', { detail }));
        return next;
    }

    subscribe(listener) {
        if (typeof listener !== 'function') throw new TypeError('Locale listener must be a function.');
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }

    translate(key) { return translateMessage(key, this.locale); }

    getOptions() { return LOCALE_OPTIONS; }

    readStoredLocale() {
        try { return this.storage?.getItem(this.storageKey) ?? null; }
        catch { return null; }
    }

    persistLocale() {
        try { this.storage?.setItem(this.storageKey, this.locale); }
        catch { /* Storage can be blocked in private or embedded contexts. */ }
    }

    applyDocumentLocale() {
        if (this.documentRef?.documentElement) {
            this.documentRef.documentElement.lang = this.locale;
            this.documentRef.documentElement.dataset.nvtsLocale = this.locale;
        }
    }
}

let sharedController;
export function getLocaleController(options = {}) {
    if (!sharedController) sharedController = new LocaleController(options);
    return sharedController;
}

export function resetLocaleControllerForTests() { sharedController = undefined; }

export function createLocaleControl(controller = getLocaleController(), options = {}) {
    const documentRef = options.documentRef ?? globalThis.document;
    const wrapper = documentRef.createElement('label');
    wrapper.className = options.className ?? 'nvts-ui-locale-control';
    const caption = documentRef.createElement('span');
    caption.textContent = translateMessage('language', controller.getLocale());
    const select = documentRef.createElement('select');
    select.setAttribute('aria-label', caption.textContent);
    select.setAttribute('data-no-translate', 'true');
    for (const locale of LOCALE_OPTIONS) {
        const option = documentRef.createElement('option');
        option.value = locale.value;
        option.textContent = locale.label;
        select.append(option);
    }
    select.value = controller.getLocale();
    select.addEventListener('change', () => controller.setLocale(select.value));
    const unsubscribe = controller.subscribe(({ locale }) => {
        caption.textContent = translateMessage('language', locale);
        select.setAttribute('aria-label', caption.textContent);
        select.value = locale;
    });
    wrapper.append(caption, select);
    return { element: wrapper, select, destroy: unsubscribe };
}

export function observeLocalizedDOM(root, options = {}) {
    if (!root?.ownerDocument && root?.nodeType !== 9) return () => {};
    const controller = options.controller ?? getLocaleController();
    const namespace = options.namespace ?? 'common';
    const originals = new WeakMap();
    const rendered = new WeakMap();
    const attributeOriginals = new WeakMap();
    const attributeRendered = new WeakMap();
    const excluded = 'script,style,svg,canvas,textarea,[contenteditable="true"],[data-no-translate="true"],.nvts-user-content';

    const translateTextNode = (node) => {
        const parent = node.parentElement;
        if (!parent || parent.closest(excluded)) return;
        const current = node.nodeValue ?? '';
        const knownRendered = rendered.get(node);
        let original = originals.get(node);
        if (original === undefined || (knownRendered !== undefined && current !== knownRendered)) {
            original = current;
            originals.set(node, original);
        }
        if (!original.trim()) return;
        const leading = original.match(/^\s*/)?.[0] ?? '';
        const trailing = original.match(/\s*$/)?.[0] ?? '';
        const core = original.slice(leading.length, original.length - trailing.length);
        const translated = translatePhrase(core, controller.getLocale(), namespace);
        const next = `${leading}${translated}${trailing}`;
        if (next === current) { rendered.set(node, current); return; }
        rendered.set(node, next);
        node.nodeValue = next;
    };

    const translatableAttributes = ['aria-label', 'title', 'placeholder', 'alt', 'value'];
    const translateAttributes = (element) => {
        if (element.closest?.(excluded)) return;
        let originalsForElement = attributeOriginals.get(element);
        let renderedForElement = attributeRendered.get(element);
        if (!originalsForElement) { originalsForElement = new Map(); attributeOriginals.set(element, originalsForElement); }
        if (!renderedForElement) { renderedForElement = new Map(); attributeRendered.set(element, renderedForElement); }
        for (const name of translatableAttributes) {
            if (!element.hasAttribute(name)) continue;
            const current = element.getAttribute(name) ?? '';
            const last = renderedForElement.get(name);
            if (!originalsForElement.has(name) || (last !== undefined && last !== current)) originalsForElement.set(name, current);
            const original = originalsForElement.get(name);
            const translated = translatePhrase(original, controller.getLocale(), namespace);
            if (translated !== current) element.setAttribute(name, translated);
            renderedForElement.set(name, translated);
        }
    };

    const visit = (node) => {
        if (node.nodeType === 3) { translateTextNode(node); return; }
        if (node.nodeType !== 1 && node.nodeType !== 9 && node.nodeType !== 11) return;
        if (node.nodeType === 1 && node.matches(excluded)) return;
        if (node.nodeType === 1) translateAttributes(node);
        for (const child of node.childNodes) visit(child);
    };

    const apply = () => visit(root);
    apply();
    const observer = typeof MutationObserver === 'undefined' ? null : new MutationObserver((records) => {
        for (const record of records) {
            if (record.type === 'characterData') translateTextNode(record.target);
            for (const node of record.addedNodes ?? []) visit(node);
            if (record.type === 'attributes') translateAttributes(record.target);
        }
    });
    observer?.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: translatableAttributes });
    const unsubscribe = controller.subscribe(apply);
    return () => { observer?.disconnect(); unsubscribe(); };
}

export { LOCALE_OPTIONS, SUPPORTED_LOCALES, DEFAULT_LOCALE, translateMessage, translatePhrase };
