import test from 'node:test';
import assert from 'node:assert/strict';
import { LocaleController, LOCALE_OPTIONS, SUPPORTED_LOCALES, translateMessage, translatePhrase } from '../packages/ui-core/src/i18n/LocaleController.mjs';

function createMemoryStorage(initial = {}) {
    const values = new Map(Object.entries(initial));
    return {
        getItem(key) { return values.get(key) ?? null; },
        setItem(key, value) { values.set(key, String(value)); },
        removeItem(key) { values.delete(key); },
    };
}

test('Shared UI exposes the six requested regional locales with native names', () => {
    assert.deepEqual(SUPPORTED_LOCALES, ['es-419', 'es-AR', 'es-MX', 'es-ES', 'en-US', 'en-GB']);
    assert.equal(LOCALE_OPTIONS.length, 6);
    assert.equal(LOCALE_OPTIONS[1].label, 'Español (Argentina)');
    assert.equal(LOCALE_OPTIONS[5].label, 'English (United Kingdom)');
});

test('LocaleController persists locale changes and notifies subscribers', () => {
    const storage = createMemoryStorage({ 'nvts-locale': 'es-MX' });
    const controller = new LocaleController({ storage, navigatorRef: { language: 'en-US' }, documentRef: null });
    assert.equal(controller.getLocale(), 'es-MX');
    assert.equal(controller.readStoredLocale(), 'es-MX');
    let change;
    const unsubscribe = controller.subscribe((detail) => { change = detail; });
    controller.setLocale('en-GB');
    assert.equal(storage.getItem('nvts-locale'), 'en-GB');
    assert.equal(controller.readStoredLocale(), 'en-GB');
    assert.deepEqual(change, { locale: 'en-GB', previous: 'es-MX' });
    unsubscribe();
});

test('shared shell messages are available in all six locales', () => {
    for (const locale of SUPPORTED_LOCALES) {
        assert.ok(translateMessage('language', locale));
        assert.ok(translateMessage('workspaceReady', locale));
        assert.ok(translateMessage('product.NVTS-BIM.description', locale));
    }
    assert.equal(translateMessage('workspaceReady', 'en-US'), 'Workspace ready');
    assert.equal(translateMessage('workspaceReady', 'es-AR'), 'Espacio de trabajo listo');
});

test('PhotoMania menu and preference labels translate and retain regional Spanish variants', () => {
    assert.equal(translatePhrase('Deshacer', 'en-US', 'photomania'), 'Undo');
    assert.equal(translatePhrase('Preferencias…', 'en-GB', 'photomania'), 'Preferences…');
    assert.equal(translatePhrase('Personalizá NVTS PhotoMania.', 'en-US', 'photomania'), 'Customize NVTS PhotoMania.');
    assert.equal(translatePhrase('Seleccioná una plantilla para ver sus dimensiones.', 'es-ES', 'common'), 'Selecciona una plantilla para ver sus dimensiones.');
    assert.equal(translatePhrase('Nuevo proyecto', 'en-US', 'photomania'), 'New project');
    assert.equal(translatePhrase('Crea algo increíble. Diseñá, editá y da vida a tus ideas.', 'en-US', 'photomania'), 'Create something amazing. Design, edit, and bring your ideas to life.');
    assert.equal(translatePhrase('Fotograma 12 · 24 FPS', 'en-GB', 'photomania'), 'Frame 12 · 24 FPS');
    assert.equal(translatePhrase('Color principal', 'en-GB', 'photomania'), 'Foreground colour');
    assert.equal(translatePhrase('Color principal', 'en-US', 'photomania'), 'Foreground color');
    assert.equal(translatePhrase('Ajustes de color…', 'en-US', 'photomania'), 'Color settings…');
    assert.equal(translatePhrase('Elegí una plantilla para empezar', 'es-MX', 'photomania'), 'Elige una plantilla para empezar');
    assert.equal(translatePhrase('Goma vectorial', 'en-US', 'photomania'), 'Vector eraser');
    assert.equal(translatePhrase('Mover lienzo', 'en-GB', 'photomania'), 'Pan canvas');
    assert.equal(translatePhrase('Duplicar página', 'en-US', 'photomania'), 'Duplicate page');
    assert.equal(translatePhrase('El documento debe conservar al menos una capa.', 'en-US', 'photomania'), 'The document must keep at least one layer.');
});


test('all shared-shell programs have a localized description in every supported locale', () => {
    const products = [
        'NVTS-BIM', 'NVTS-CAD', 'NVTS-Civil', 'NVTS-Codex', 'NVTS-Deck', 'NVTS-Designer',
        'NVTS-Docs', 'NVTS-FigGUI', 'NVTS-FusionFX', 'NVTS-GameEngine', 'NVTS-Light',
        'NVTS-Matrix', 'NVTS-MixerDAW', 'NVTS-MultiEncoder', 'NVTS-Oven', 'NVTS-PDF',
        'NVTS-Pixelize', 'NVTS-PremiereSurprise', 'NVTS-ProtoType', 'NVTS-Sheets',
        'NVTS-SimulationEngine', 'NVTS-Symphony', 'NVTS-Vectorize', 'NVTS-Works',
    ];

    for (const locale of SUPPORTED_LOCALES) {
        for (const product of products) {
            const result = translateMessage(`product.${product}.description`, locale);
            assert.ok(result && result !== `product.${product}.description`, `${product} is missing ${locale}`);
        }
    }
});

test('PhotoMania home, templates, file actions and contextual tool help are translated', () => {
    const phrases = new Map([
        ['Plantillas de documento', 'Document templates'],
        ['Todas', 'All'],
        ['Cómic e ilustración', 'Comics and illustration'],
        ['Cómic e ilustración', 'Comics and illustration'],
        ['Manga Tankōbon B6', 'B6 tankōbon manga'],
        ['¿Cómo querés abrir este archivo?', 'How would you like to open this file?'],
        ['Conservar capas', 'Keep layers'],
        ['Abrir aplanado', 'Open flattened'],
        ['JPEG aplana la transparencia sobre blanco. La calidad se ajusta con el control inferior.', 'JPEG flattens transparency against white. Adjust quality with the control below.'],
        ['El SVG incluye la composición completa como una imagen PNG incrustada; no convierte las capas rasterizadas en trazados vectoriales.', 'SVG embeds the full composite as a PNG image; it does not convert raster layers into vector paths.'],
        ['AI genera un archivo PDF-compatible que Illustrator puede abrir. La composición se incrusta aplanada, sin capas ni trazados editables.', 'AI creates a PDF-compatible file that Illustrator can open. The composite is embedded flattened, without editable layers or paths.'],
        ['Arrastrá un elemento en la capa seleccionada para moverlo. Funciona con capas de píxeles, texto y objetos vectoriales.', 'Drag an item on the selected layer to move it. Works with pixel layers, text layers and vector objects.'],
        ['Seleccioná un objeto vectorial; arrastralo para moverlo o usá el control de la esquina inferior derecha para cambiar su tamaño.', 'Select a vector object; drag it to move it or use the bottom-right handle to resize it.'],
        ['No hay plugins instalados en este navegador.', 'No plugins are installed in this browser.'],
    ]);

    for (const [source, expected] of phrases) {
        assert.equal(translatePhrase(source, 'en-US', 'photomania'), expected, source);
    }
    assert.equal(translatePhrase('Todas', 'en-US', 'common'), 'All');
    assert.equal(translatePhrase('Cómic e ilustración', 'en-US', 'common'), 'Comics and illustration');
    assert.equal(translatePhrase('Manga Tankōbon B6', 'en-US', 'common'), 'B6 tankōbon manga');
});

test('US and UK English use their own spelling conventions', () => {
    const usDescription = translateMessage('product.NVTS-FusionFX.description', 'en-US');
    const ukDescription = translateMessage('product.NVTS-FusionFX.description', 'en-GB');
    assert.match(usDescription, /color correction/);
    assert.match(ukDescription, /colour correction/);
    assert.equal(translatePhrase('Color principal', 'en-US', 'photomania'), 'Foreground color');
    assert.equal(translatePhrase('Color principal', 'en-GB', 'photomania'), 'Foreground colour');
});
