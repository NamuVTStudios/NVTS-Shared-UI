import { getLocaleController, translatePhrase } from '../i18n/LocaleController.mjs';
import { createTemplateGallery } from './createTemplateGallery.mjs';

function createNode(documentRef, tagName, className, text) {
    const element = documentRef.createElement(tagName);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
}

/** Mounts a generic catalogue in a product shell without coupling Shared UI to Shared Core. */
export function mountTemplateGallery(root, templates, options = {}) {
    if (!root?.querySelector) throw new TypeError('A product root element is required.');
    if (!Array.isArray(templates) || templates.length === 0) return null;

    const documentRef = options.documentRef ?? root.ownerDocument ?? globalThis.document;
    const localeController = options.localeController ?? getLocaleController();
    const target = options.target ?? root.querySelector(options.targetSelector ?? '.nvts-product-stage');
    if (!documentRef?.createElement || !target?.appendChild) return null;

    const section = createNode(documentRef, 'section', 'nvts-shared-template-section');
    const heading = createNode(documentRef, 'h2', 'nvts-shared-template-section__title', translatePhrase(options.title ?? 'Shared templates', localeController.getLocale(), 'common'));
    const description = createNode(
        documentRef,
        'p',
        'nvts-shared-template-section__description',
        translatePhrase(options.description ?? 'Reusable templates provided by NVTS-Shared-Core.', localeController.getLocale(), 'common'),
    );
    const selection = createNode(
        documentRef,
        'p',
        'nvts-shared-template-section__selection',
        translatePhrase(options.initialSelectionMessage ?? 'Select a template to view its dimensions.', localeController.getLocale(), 'common'),
    );
    selection.setAttribute('aria-live', 'polite');

    const gallery = createTemplateGallery({
        templates,
        documentRef,
        label: options.label ?? 'Shared template gallery',
        localeController,
        filterLabel: options.filterLabel ?? 'Category',
        allCategoriesLabel: options.allCategoriesLabel ?? 'All categories',
        emptyMessage: options.emptyMessage ?? 'There are no templates in this category.',
        onSelect(template) {
            selection.textContent = `${template.title ?? template.name} · ${template.width} × ${template.height} ${template.unit ?? 'px'}`;
            options.onSelect?.(template);
        },
    });

    section.append(heading, description, selection, gallery.element);
    target.appendChild(section);
    const unsubscribeLocale = localeController.subscribe(({ locale }) => {
        heading.textContent = translatePhrase(options.title ?? 'Shared templates', locale, 'common');
        description.textContent = translatePhrase(options.description ?? 'Reusable templates provided by NVTS-Shared-Core.', locale, 'common');
        selection.textContent = translatePhrase(options.initialSelectionMessage ?? 'Select a template to view its dimensions.', locale, 'common');
    });

    return {
        element: section,
        gallery,
        destroy() {
            unsubscribeLocale();
            gallery.destroy();
            section.remove();
        },
    };
}
