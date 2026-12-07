import { ThemeController } from '../theme/ThemeController.mjs';
import { createToolbar } from '../components/primitives.mjs';
import { createLocaleControl, getLocaleController, observeLocalizedDOM, translateMessage } from '../i18n/LocaleController.mjs';

function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
}

function createThemeControl(controller, localeController) {
    const wrapper = createElement('label', 'nvts-ui-theme-control');
    const caption = createElement('span', '', '');
    const select = document.createElement('select');
    select.setAttribute('aria-label', '');
    const options = [
        ['system', 'automatic'],
        ['light', 'light'],
        ['dark', 'dark'],
    ];
    options.forEach(([value, key]) => {
        const option = document.createElement('option');
        option.value = value;
        option.dataset.messageKey = key;
        select.append(option);
    });
    const update = () => {
        const locale = localeController.getLocale();
        caption.textContent = translateMessage('theme', locale);
        select.setAttribute('aria-label', translateMessage('colorTheme', locale));
        for (const option of select.options) option.textContent = translateMessage(option.dataset.messageKey, locale);
    };
    select.value = controller.getPreference();
    select.addEventListener('change', () => controller.setPreference(select.value));
    const unsubscribe = localeController.subscribe(update);
    update();
    wrapper.append(caption, select);
    return { element: wrapper, destroy: unsubscribe };
}

function productDescriptionKey(productName) {
    return `product.${productName}.description`;
}

export function mountProductShell(root, options) {
    if (!root) throw new TypeError('A product shell root element is required.');
    const productName = options.productName ?? 'NVTS Application';
    const localeController = getLocaleController();
    const controller = new ThemeController({
        storageKey: options.themeStorageKey ?? `nvts-theme:${productName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        defaultPreference: options.initialTheme ?? 'system',
    });

    const shell = createElement('div', 'nvts-product-shell');
    const header = createElement('header', 'nvts-product-header');
    const brand = createElement('div', 'nvts-product-brand');
    if (options.iconUrl) {
        const icon = document.createElement('img');
        icon.src = options.iconUrl;
        icon.alt = '';
        icon.width = 36;
        icon.height = 36;
        brand.append(icon);
    }
    const identity = createElement('div', 'nvts-product-identity');
    const productLabel = createElement('strong', '', productName);
    const studioLabel = createElement('span', '', 'NamuVT Studios');
    identity.append(productLabel, studioLabel);
    brand.append(identity);
    const localeControl = createLocaleControl(localeController);
    const themeControl = createThemeControl(controller, localeController);
    const headerControls = createElement('div', 'nvts-product-header__controls');
    headerControls.append(localeControl.element, themeControl.element);
    header.append(brand, headerControls);

    const toolbar = createToolbar({ label: '', className: 'nvts-product-toolbar' });
    const toolbarLabel = createElement('span', 'nvts-product-toolbar__label', '');
    toolbar.append(toolbarLabel);

    const workspace = createElement('main', 'nvts-product-workspace');
    const sidebar = createElement('aside', 'nvts-product-sidebar');
    const sidebarTitle = createElement('strong', '', '');
    const sidebarDescription = createElement('p', '', '');
    sidebar.append(sidebarTitle, sidebarDescription);
    const stage = createElement('section', 'nvts-product-stage');
    const title = createElement('h1', '', '');
    title.id = 'nvts-product-title';
    const description = createElement('p', 'nvts-product-description', '');
    stage.setAttribute('aria-labelledby', 'nvts-product-title');
    stage.append(title, description);
    const status = createElement('footer', 'nvts-product-status', '');
    workspace.append(sidebar, stage);
    shell.append(header, toolbar, workspace, status);
    root.replaceChildren(shell);

    const updateLocale = () => {
        const locale = localeController.getLocale();
        document.documentElement.lang = locale;
        toolbar.setAttribute('aria-label', translateMessage('workspaceToolbar', locale));
        toolbarLabel.textContent = translateMessage('workspace', locale);
        sidebar.setAttribute('aria-label', translateMessage('workspaceNavigation', locale));
        sidebarTitle.textContent = translateMessage('workspace', locale);
        sidebarDescription.textContent = translateMessage('modulesPlaceholder', locale);
        title.textContent = translateMessage('workspaceReady', locale);
        description.textContent = translateMessage(productDescriptionKey(productName), locale) || options.description || '';
        status.textContent = translateMessage('shellStatus', locale);
    };
    const unsubscribe = localeController.subscribe(updateLocale);
    const stopDomTranslation = observeLocalizedDOM(root, { controller: localeController, namespace: 'common' });
    updateLocale();

    return {
        themeController: controller,
        localeController,
        destroy() {
            unsubscribe();
            themeControl.destroy();
            localeControl.destroy();
            stopDomTranslation();
            controller.destroy();
            root.replaceChildren();
        },
    };
}
