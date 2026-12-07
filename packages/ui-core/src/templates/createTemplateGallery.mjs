import { getLocaleController, translatePhrase } from '../i18n/LocaleController.mjs';

function createNode(documentRef, tagName, className) {
        const element = documentRef.createElement(tagName);
        if (className) element.className = className;
        return element;
}

function getTemplateLabel(template) {
        return template.title ?? template.name ?? template.id;
}

function createTemplateCard(documentRef, template, selectedId, onSelect, localeController) {
        const button = createNode(documentRef, 'button', 'nvts-template-card');
        const preview = createNode(documentRef, 'span', `nvts-template-card__preview nvts-template-card__preview--${template.preview ?? 'landscape'}`);
        const paper = createNode(documentRef, 'span', 'nvts-template-card__paper');
        const icon = createNode(documentRef, 'span', 'nvts-template-card__icon');
        const title = createNode(documentRef, 'strong', 'nvts-template-card__title');
        const dimensions = createNode(documentRef, 'small', 'nvts-template-card__dimensions');

        button.type = 'button';
        button.dataset.templateId = template.id;
        button.setAttribute('aria-pressed', String(template.id === selectedId));
        preview.appendChild(paper);
        icon.textContent = template.icon ?? '';
        title.textContent = translatePhrase(getTemplateLabel(template), localeController.getLocale(), 'common');
        dimensions.textContent = `${template.width} × ${template.height} ${template.unit ?? 'px'}`;
        button.append(preview, icon, title, dimensions);
        button.addEventListener('click', () => onSelect(template));
        return button;
}

/**
    * Reusable, framework-free template selector. It accepts plain definitions or
    * immutable Template instances and delegates document creation to its consumer.
    */
export function createTemplateGallery(options = {}) {
        const documentRef = options.documentRef ?? globalThis.document;
        if (!documentRef?.createElement) {
                throw new Error('Template gallery requires a browser document.');
        }

        let templates = [...(options.templates ?? [])];
        let selectedId = options.selectedId ?? null;
        let selectedTemplate = templates.find((template) => template.id === selectedId) ?? null;
        let activeCategory = '';
        const localeController = options.localeController ?? getLocaleController();
        const labels = {
                label: options.label ?? 'Template gallery',
                filterLabel: options.filterLabel ?? 'Category',
                allCategoriesLabel: options.allCategoriesLabel ?? 'All categories',
                emptyMessage: options.emptyMessage ?? 'There are no templates in this category.',
        };

        const element = createNode(documentRef, 'section', `nvts-template-gallery ${options.className ?? ''}`.trim());
        element.setAttribute('aria-label', translatePhrase(labels.label, localeController.getLocale(), 'common'));
        const toolbar = createNode(documentRef, 'div', 'nvts-template-gallery__toolbar');
        const filterLabel = createNode(documentRef, 'label', 'nvts-template-gallery__filter-label');
        const filter = createNode(documentRef, 'select', 'nvts-template-gallery__filter');
        const grid = createNode(documentRef, 'div', 'nvts-template-gallery__grid');
        const emptyState = createNode(documentRef, 'p', 'nvts-template-gallery__empty');

        const filterText = createNode(documentRef, 'span', 'nvts-template-gallery__filter-text');
        filterText.textContent = translatePhrase(labels.filterLabel, localeController.getLocale(), 'common');
        filterLabel.append(filterText, filter);
        filter.setAttribute('aria-label', translatePhrase('Filter templates by category', localeController.getLocale(), 'common'));
        emptyState.textContent = translatePhrase(labels.emptyMessage, localeController.getLocale(), 'common');
        toolbar.appendChild(filterLabel);
        element.append(toolbar, grid, emptyState);

        function renderFilter() {
                const categories = [...new Set(templates.map((template) => template.category))]
                        .filter(Boolean)
                        .sort((a, b) => a.localeCompare(b));
                const allOption = createNode(documentRef, 'option');
                allOption.value = '';
                allOption.textContent = translatePhrase(labels.allCategoriesLabel, localeController.getLocale(), 'common');
                filter.replaceChildren(allOption);

                for (const category of categories) {
                        const option = createNode(documentRef, 'option');
                        option.value = category;
                        option.textContent = translatePhrase(category, localeController.getLocale(), 'common');
                        filter.appendChild(option);
                }

                if (categories.includes(activeCategory)) filter.value = activeCategory;
                else activeCategory = '';
        }

        function renderGrid() {
                const visible = templates.filter((template) => !activeCategory || template.category === activeCategory);
                grid.replaceChildren(...visible.map((template) => createTemplateCard(
                        documentRef,
                        template,
                        selectedId,
                        selectTemplate,
                        localeController,
                )));
                emptyState.hidden = visible.length > 0;
        }

        function selectTemplate(template, notify = true) {
                selectedTemplate = template;
                selectedId = template?.id ?? null;
                renderGrid();
                if (notify && selectedTemplate) options.onSelect?.(selectedTemplate);
                return selectedTemplate;
        }

        function setTemplates(nextTemplates) {
                templates = [...(nextTemplates ?? [])];
                selectedTemplate = templates.find((template) => template.id === selectedId) ?? null;
                if (!selectedTemplate) selectedId = null;
                renderFilter();
                renderGrid();
        }

        filter.addEventListener('change', () => {
                activeCategory = filter.value;
                renderGrid();
        });

        renderFilter();
        renderGrid();
        const unsubscribeLocale = localeController.subscribe(() => {
                element.setAttribute('aria-label', translatePhrase(labels.label, localeController.getLocale(), 'common'));
                filterText.textContent = translatePhrase(labels.filterLabel, localeController.getLocale(), 'common');
                filter.setAttribute('aria-label', translatePhrase('Filter templates by category', localeController.getLocale(), 'common'));
                emptyState.textContent = translatePhrase(labels.emptyMessage, localeController.getLocale(), 'common');
                renderFilter();
                renderGrid();
        });

        return {
                element,
                getSelectedTemplate: () => selectedTemplate,
                selectTemplate: (id, notify = true) => {
                        const template = templates.find((item) => item.id === id);
                        return template ? selectTemplate(template, notify) : null;
                },
                setTemplates,
                setLabels(nextLabels = {}) {
                        Object.assign(labels, nextLabels);
                        element.setAttribute('aria-label', translatePhrase(labels.label, localeController.getLocale(), 'common'));
                        filterText.textContent = translatePhrase(labels.filterLabel, localeController.getLocale(), 'common');
                        filter.setAttribute('aria-label', translatePhrase('Filter templates by category', localeController.getLocale(), 'common'));
                        emptyState.textContent = translatePhrase(labels.emptyMessage, localeController.getLocale(), 'common');
                        renderFilter();
                        renderGrid();
                },
                destroy() { unsubscribeLocale(); element.remove(); },
        };
}
