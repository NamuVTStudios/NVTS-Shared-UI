export const LOCALE_OPTIONS = Object.freeze([
    { value: 'es-419', label: 'Español (Latinoamérica)' },
    { value: 'es-AR', label: 'Español (Argentina)' },
    { value: 'es-MX', label: 'Español (México)' },
    { value: 'es-ES', label: 'Español (España)' },
    { value: 'en-US', label: 'English (United States)' },
    { value: 'en-GB', label: 'English (United Kingdom)' },
]);

export const SUPPORTED_LOCALES = Object.freeze(LOCALE_OPTIONS.map(({ value }) => value));
export const DEFAULT_LOCALE = 'es-AR';

export const SHELL_MESSAGES = Object.freeze({
    language: {
        'es-419': 'Idioma', 'es-AR': 'Idioma', 'es-MX': 'Idioma', 'es-ES': 'Idioma',
        'en-US': 'Language', 'en-GB': 'Language',
    },
    theme: {
        'es-419': 'Tema', 'es-AR': 'Tema', 'es-MX': 'Tema', 'es-ES': 'Tema',
        'en-US': 'Theme', 'en-GB': 'Theme',
    },
    colorTheme: {
        'es-419': 'Tema de color', 'es-AR': 'Tema de color', 'es-MX': 'Tema de color', 'es-ES': 'Tema de color',
        'en-US': 'Colour theme', 'en-GB': 'Colour theme',
    },
    automatic: {
        'es-419': 'Automático', 'es-AR': 'Automático', 'es-MX': 'Automático', 'es-ES': 'Automático',
        'en-US': 'Automatic', 'en-GB': 'Automatic',
    },
    light: {
        'es-419': 'Claro', 'es-AR': 'Claro', 'es-MX': 'Claro', 'es-ES': 'Claro',
        'en-US': 'Light', 'en-GB': 'Light',
    },
    dark: {
        'es-419': 'Oscuro', 'es-AR': 'Oscuro', 'es-MX': 'Oscuro', 'es-ES': 'Oscuro',
        'en-US': 'Dark', 'en-GB': 'Dark',
    },
    workspace: {
        'es-419': 'Espacio de trabajo', 'es-AR': 'Espacio de trabajo', 'es-MX': 'Espacio de trabajo', 'es-ES': 'Espacio de trabajo',
        'en-US': 'Workspace', 'en-GB': 'Workspace',
    },
    workspaceToolbar: {
        'es-419': 'Barra de herramientas del espacio de trabajo', 'es-AR': 'Barra de herramientas del espacio de trabajo', 'es-MX': 'Barra de herramientas del espacio de trabajo', 'es-ES': 'Barra de herramientas del espacio de trabajo',
        'en-US': 'Workspace toolbar', 'en-GB': 'Workspace toolbar',
    },
    workspaceNavigation: {
        'es-419': 'Navegación del espacio de trabajo', 'es-AR': 'Navegación del espacio de trabajo', 'es-MX': 'Navegación del espacio de trabajo', 'es-ES': 'Navegación del espacio de trabajo',
        'en-US': 'Workspace navigation', 'en-GB': 'Workspace navigation',
    },
    modulesPlaceholder: {
        'es-419': 'Los módulos del producto aparecerán aquí a medida que se implementen sus funciones.',
        'es-AR': 'Los módulos del producto aparecerán acá a medida que se implementen sus funciones.',
        'es-MX': 'Los módulos del producto aparecerán aquí conforme se implementen sus funciones.',
        'es-ES': 'Los módulos del producto aparecerán aquí a medida que se implementen sus funciones.',
        'en-US': 'Product modules will appear here as their features are implemented.',
        'en-GB': 'Product modules will appear here as their features are implemented.',
    },
    workspaceReady: {
        'es-419': 'Espacio de trabajo listo', 'es-AR': 'Espacio de trabajo listo', 'es-MX': 'Espacio de trabajo listo', 'es-ES': 'Espacio de trabajo listo',
        'en-US': 'Workspace ready', 'en-GB': 'Workspace ready',
    },
    shellStatus: {
        'es-419': 'Aplicación · Shared UI conectado', 'es-AR': 'Aplicación · Shared UI conectado', 'es-MX': 'Aplicación · Shared UI conectado', 'es-ES': 'Aplicación · Shared UI conectado',
        'en-US': 'Application shell · Shared UI connected', 'en-GB': 'Application shell · Shared UI connected',
    },
    sharedTemplates: {
        'es-419': 'Plantillas compartidas', 'es-AR': 'Plantillas compartidas', 'es-MX': 'Plantillas compartidas', 'es-ES': 'Plantillas compartidas',
        'en-US': 'Shared templates', 'en-GB': 'Shared templates',
    },
    reusableTemplatesDescription: {
        'es-419': 'Ajustes preestablecidos reutilizables asignados a este producto por NVTS-Shared-Core.',
        'es-AR': 'Ajustes preestablecidos reutilizables asignados a este producto por NVTS-Shared-Core.',
        'es-MX': 'Ajustes preestablecidos reutilizables asignados a este producto por NVTS-Shared-Core.',
        'es-ES': 'Plantillas reutilizables asignadas a este producto por NVTS-Shared-Core.',
        'en-US': 'Reusable templates assigned to this product by NVTS-Shared-Core.',
        'en-GB': 'Reusable templates assigned to this product by NVTS-Shared-Core.',
    },
    selectTemplate: {
        'es-419': 'Selecciona una plantilla para ver sus dimensiones.',
        'es-AR': 'Seleccioná una plantilla para ver sus dimensiones.',
        'es-MX': 'Selecciona una plantilla para ver sus dimensiones.',
        'es-ES': 'Selecciona una plantilla para ver sus dimensiones.',
        'en-US': 'Select a template to view its dimensions.',
        'en-GB': 'Select a template to view its dimensions.',
    },
    category: {
        'es-419': 'Categoría', 'es-AR': 'Categoría', 'es-MX': 'Categoría', 'es-ES': 'Categoría',
        'en-US': 'Category', 'en-GB': 'Category',
    },
    allCategories: {
        'es-419': 'Todas las categorías', 'es-AR': 'Todas las categorías', 'es-MX': 'Todas las categorías', 'es-ES': 'Todas las categorías',
        'en-US': 'All categories', 'en-GB': 'All categories',
    },
    noTemplates: {
        'es-419': 'No hay plantillas en esta categoría.', 'es-AR': 'No hay plantillas en esta categoría.', 'es-MX': 'No hay plantillas en esta categoría.', 'es-ES': 'No hay plantillas en esta categoría.',
        'en-US': 'There are no templates in this category.', 'en-GB': 'There are no templates in this category.',
    },
    filterTemplates: {
        'es-419': 'Filtrar plantillas por categoría', 'es-AR': 'Filtrar plantillas por categoría', 'es-MX': 'Filtrar plantillas por categoría', 'es-ES': 'Filtrar plantillas por categoría',
        'en-US': 'Filter templates by category', 'en-GB': 'Filter templates by category',
    },
});

const productDescriptions = {
    'NVTS-BIM': 'Building-information modeling workspace for modeling, documentation, coordination and construction information.',
    'NVTS-CAD': 'Computer-aided design application for technical drawing, geometry, constraints, dimensions, modeling and documentation.',
    'NVTS-Civil': 'Civil-engineering workspace for surveying, terrain modeling, alignments, corridors and infrastructure design.',
    'NVTS-Codex': 'Code editor and development environment for editing, navigation, completion, diagnostics, debugging and version control.',
    'NVTS-Deck': 'Presentation authoring tool for slides, themes, layouts, text, charts, media, transitions and presentation modes.',
    'NVTS-Designer': 'Editorial layout suite for books, magazines, catalogs and multi-page publications with grids and preflight.',
    'NVTS-Docs': 'Word processor for documents, reports and publications with styles, tables, images, references and review workflows.',
    'NVTS-FigGUI': 'Interface design tool for wireframes, screens, reusable components, design systems, responsive layouts and prototypes.',
    'NVTS-FusionFX': 'Digital compositing and visual-effects environment for layers, node graphs, masks, tracking and colour correction.',
    'NVTS-GameEngine': 'Game and interactive-production engine for 2D, 3D and hybrid scenes, entities, assets, logic and animation.',
    'NVTS-Light': 'Photography catalog for library organization, compatible RAW development and non-destructive image editing.',
    'NVTS-Matrix': 'Technical matrix and data workspace for structured models, calculations, relationships and visual analysis.',
    'NVTS-MixerDAW': 'Digital audio workstation for recording, editing, MIDI, instruments, effects, mixing, automation and mastering.',
    'NVTS-MultiEncoder': 'Media encoding and conversion workspace for batch jobs, codecs, containers, presets, queues and quality control.',
    'NVTS-Oven': '3D creation suite for modeling, sculpting, materials, texturing, lighting, simulation and rendering.',
    'NVTS-PDF': 'PDF workspace for viewing, editing, annotating, organizing, signing and exporting PDF documents.',
    'NVTS-PhotoMania': 'Raster image-editing studio for painting, retouching, layers, masks, vector tools, colour workflows and animation.',
    'NVTS-Pixelize': 'Pixel-art editor for sprites, tiles, environments and frame-by-frame animation with palettes and spritesheet export.',
    'NVTS-PremiereSurprise': 'Non-linear video editor for multi-track editing, transitions, titles, colour correction, audio and export.',
    'NVTS-ProtoType': 'Technical prototyping environment for simulating and validating components, processes and engineering workflows.',
    'NVTS-Sheets': 'Spreadsheet application for cells, formulas, functions, references, filters, tables, charts and data analysis.',
    'NVTS-SimulationEngine': 'Interactive simulation engine for 2D and 3D physics, particles, fluids, cloth, destruction and dynamic systems.',
    'NVTS-Symphony': '2D animation production suite for frame-by-frame drawing, interpolation, symbols, rigs, scenes and compositing.',
    'NVTS-Vectorize': 'Vector illustration and design application for paths, nodes, shapes, typography, brushes, fills and gradients.',
    'NVTS-Works': 'Project and team work-management environment for workspaces, boards, tasks, issues, sprints and progress tracking.',
};

const productDescriptionsEs = {
    'NVTS-BIM': 'Espacio de modelado de información de construcción para crear modelos, documentación, coordinación y datos de obra.',
    'NVTS-CAD': 'Aplicación de diseño asistido por computadora para dibujo técnico, geometría, restricciones, cotas, modelado y documentación.',
    'NVTS-Civil': 'Entorno de ingeniería civil para topografía, modelado del terreno, trazados, corredores y diseño de infraestructura.',
    'NVTS-Codex': 'Editor de código y entorno de desarrollo con edición, navegación, autocompletado, diagnósticos, depuración y control de versiones.',
    'NVTS-Deck': 'Herramienta para crear presentaciones con diapositivas, temas, diseños, texto, gráficos, medios, transiciones y modos de exposición.',
    'NVTS-Designer': 'Suite de diseño editorial para libros, revistas, catálogos y publicaciones multipágina con retículas y revisión previa.',
    'NVTS-Docs': 'Procesador de textos para documentos, informes y publicaciones con estilos, tablas, imágenes, referencias y revisión.',
    'NVTS-FigGUI': 'Herramienta de diseño de interfaces para wireframes, pantallas, componentes reutilizables, sistemas de diseño y prototipos adaptables.',
    'NVTS-FusionFX': 'Entorno de composición digital y efectos visuales con capas, grafos de nodos, máscaras, seguimiento y corrección de color.',
    'NVTS-GameEngine': 'Motor para videojuegos y producción interactiva con escenas 2D, 3D e híbridas, entidades, recursos, lógica y animación.',
    'NVTS-Light': 'Catálogo fotográfico para organizar bibliotecas, revelar archivos RAW compatibles y editar imágenes de forma no destructiva.',
    'NVTS-Matrix': 'Entorno técnico de matrices y datos para modelos estructurados, cálculos, relaciones y análisis visual.',
    'NVTS-MixerDAW': 'Estación de trabajo de audio digital para grabación, edición, MIDI, instrumentos, efectos, mezcla, automatización y masterización.',
    'NVTS-MultiEncoder': 'Entorno de codificación y conversión multimedia con procesos por lotes, códecs, contenedores, perfiles y colas.',
    'NVTS-Oven': 'Suite de creación 3D para modelado, escultura, materiales, texturizado, iluminación, simulación y renderizado.',
    'NVTS-PDF': 'Entorno para visualizar, editar, anotar, organizar, firmar y exportar documentos PDF.',
    'NVTS-PhotoMania': 'Estudio de edición de imágenes rasterizadas para pintar, retocar y trabajar con capas, máscaras, vectores, color y animación.',
    'NVTS-Pixelize': 'Editor de pixel art para sprites, mosaicos, escenarios y animación fotograma a fotograma con paletas y exportación de hojas de sprites.',
    'NVTS-PremiereSurprise': 'Editor de video no lineal para edición multipista, transiciones, títulos, corrección de color, audio y exportación.',
    'NVTS-ProtoType': 'Entorno de prototipado técnico para simular y validar componentes, procesos y flujos de ingeniería.',
    'NVTS-Sheets': 'Aplicación de hojas de cálculo para celdas, fórmulas, funciones, referencias, filtros, tablas, gráficos y análisis de datos.',
    'NVTS-SimulationEngine': 'Motor de simulación interactiva para física 2D y 3D, partículas, fluidos, telas, destrucción y sistemas dinámicos.',
    'NVTS-Symphony': 'Suite de producción de animación 2D para dibujo fotograma a fotograma, interpolación, símbolos, rigs, escenas y composición.',
    'NVTS-Vectorize': 'Aplicación de ilustración y diseño vectorial para trazados, nodos, formas, tipografía, pinceles, rellenos y degradados.',
    'NVTS-Works': 'Entorno de gestión de proyectos y equipos con espacios de trabajo, tableros, tareas, incidencias, sprints y seguimiento.',
};

function regionalizeSpanish(value, locale) {
    if (locale === 'es-AR') return value;
    let result = value;
    const neutral = [
        [/Personalizá/g, 'Personaliza'], [/Cambiá/g, 'Cambia'], [/Elegí/g, 'Elige'], [/Podés/g, 'Puedes'],
        [/Seleccioná/g, 'Selecciona'], [/Guardá/g, 'Guarda'], [/Borrá/g, 'Borra'], [/Restaurá/g, 'Restaura'],
        [/Abrí/g, 'Abre'], [/Creá/g, 'Crea'], [/Hacé/g, 'Haz'], [/Revisá/g, 'Revisa'],
        [/Limpiá/g, 'Limpia'], [/Configurá/g, 'Configura'], [/Probá/g, 'Prueba'], [/Cerrá/g, 'Cierra'],
        [/Arrastrá/g, 'Arrastra'], [/Continuá/g, 'Continúa'], [/Diseñá/g, 'Diseña'], [/editá/g, 'edita'],
        [/Hacé/g, 'Haz'], [/Usá/g, 'Usa'], [/Elegí/g, 'Elige'], [/Seleccioná/g, 'Selecciona'],
        [/Cambiá/g, 'Cambia'], [/Guardá/g, 'Guarda'], [/Creá/g, 'Crea'], [/Abrí/g, 'Abre'],
        [/Personalizá/g, 'Personaliza'], [/acá/g, 'aquí'], [/ordenador/g, 'computadora'],
    ];
    for (const [pattern, replacement] of neutral) result = result.replace(pattern, replacement);
    if (locale === 'es-MX') {
        result = result.replace(/móvil/gi, 'celular').replace(/ordenador/gi, 'computadora');
        result = result.replace(/equipo informático/gi, 'computadora');
    }
    if (locale === 'es-ES') {
        result = result.replace(/computadora/gi, 'ordenador').replace(/celular/gi, 'móvil');
        result = result.replace(/celda de hoja de cálculo/gi, 'celda');
    }
    return result;
}

function americanEnglish(value) {
    return value
        .replace(/colourisation/gi, (word) => word[0] === 'C' ? 'Colorization' : 'colorization')
        .replace(/colourise/gi, (word) => word[0] === 'C' ? 'Colorize' : 'colorize')
        .replace(/colour/gi, (word) => word[0] === 'C' ? 'Color' : 'color')
        .replace(/organisation/gi, (word) => word[0] === 'O' ? 'Organization' : 'organization')
        .replace(/organise/gi, (word) => word[0] === 'O' ? 'Organize' : 'organize')
        .replace(/centre/gi, (word) => word[0] === 'C' ? 'Center' : 'center')
        .replace(/catalogue/gi, (word) => word[0] === 'C' ? 'Catalog' : 'catalog')
        .replace(/specialised/gi, (word) => word[0] === 'S' ? 'Specialized' : 'specialized')
        .replace(/authorise/gi, (word) => word[0] === 'A' ? 'Authorize' : 'authorize')
        .replace(/customisation/gi, (word) => word[0] === 'C' ? 'Customization' : 'customization')
        .replace(/rasterise/gi, (word) => word[0] === 'R' ? 'Rasterize' : 'rasterize')
        .replace(/rasterised/gi, (word) => word[0] === 'R' ? 'Rasterized' : 'rasterized')
        .replace(/watercolour/gi, (word) => word[0] === 'W' ? 'Watercolor' : 'watercolor')
        .replace(/grey/gi, (word) => word[0] === 'G' ? 'Gray' : 'gray')
        .replace(/modelling/gi, (word) => word[0] === 'M' ? 'Modeling' : 'modeling')
        .replace(/labelled/gi, (word) => word[0] === 'L' ? 'Labeled' : 'labeled');
}

function britishEnglish(value) {
    return value
        .replace(/color/g, 'colour').replace(/Color/g, 'Colour')
        .replace(/organize/g, 'organise').replace(/Organize/g, 'Organise')
        .replace(/organization/g, 'organisation').replace(/Organization/g, 'Organisation')
        .replace(/center/g, 'centre').replace(/Center/g, 'Centre')
        .replace(/catalog/g, 'catalogue').replace(/Catalog/g, 'Catalogue')
        .replace(/license/g, 'licence').replace(/License/g, 'Licence')
        .replace(/labeled/g, 'labelled').replace(/Labeled/g, 'Labelled')
        .replace(/modeling/g, 'modelling').replace(/Modeling/g, 'Modelling')
        .replace(/nonlinear/g, 'non-linear');
}

export function translateMessage(key, locale = DEFAULT_LOCALE) {
    const selected = SUPPORTED_LOCALES.includes(locale) ? locale : DEFAULT_LOCALE;
    const shell = SHELL_MESSAGES[key];
    if (shell?.[selected]) return shell[selected];
    const productId = key.startsWith('product.') ? key.slice('product.'.length).replace(/\.description$/, '') : null;
    if (productId && productDescriptions[productId]) {
        if (selected === 'en-US') return americanEnglish(productDescriptions[productId]);
        if (selected === 'en-GB') return britishEnglish(productDescriptions[productId]);
        return regionalizeSpanish(productDescriptionsEs[productId] ?? productDescriptions[productId], selected);
    }
    return key;
}

const PHOTOMANIA_EN = Object.freeze({
    'Archivo': 'File', 'Editar': 'Edit', 'Imagen': 'Image', 'Capa': 'Layer', 'Texto': 'Text', 'Seleccionar': 'Select',
    'Filtro': 'Filter', 'Ver': 'View', 'Ventana': 'Window', 'Ayuda': 'Help', 'Herramientas': 'Tools',
    'Deshacer': 'Undo', 'Rehacer': 'Redo', 'Alternar último estado': 'Toggle last state', 'Transición…': 'Fade…',
    'Cortar': 'Cut', 'Copiar': 'Copy', 'Copiar combinado': 'Copy merged', 'Pegar': 'Paste', 'Pegado especial': 'Paste special',
    'Pegar en contexto': 'Paste in place', 'Pegar dentro': 'Paste into', 'Pegar fuera': 'Paste outside', 'Borrar': 'Delete',
    'Buscar…': 'Find…', 'Buscar y reemplazar texto…': 'Find and replace text…', 'Rellenar…': 'Fill…', 'Contornear…': 'Stroke…',
    'Relleno según el contenido…': 'Content-aware fill…', 'Escala según el contenido': 'Content-aware scale', 'Deformación de posición libre': 'Puppet warp',
    'Deformación de perspectiva': 'Perspective warp', 'Transformación libre': 'Free transform', 'Transformar': 'Transform',
    'Repetir': 'Repeat', 'Escalar': 'Scale', 'Rotar': 'Rotate', 'Sesgar': 'Skew', 'Distorsionar': 'Distort', 'Perspectiva': 'Perspective', 'Deformar': 'Warp',
    'Dividir deformación horizontalmente': 'Split warp horizontally', 'Dividir deformación verticalmente': 'Split warp vertically',
    'Dividir deformación en cruz': 'Split warp crosswise', 'Quitar división de deformación': 'Remove warp split',
    'Rotar 180°': 'Rotate 180°', 'Rotar 90° en sentido horario': 'Rotate 90° clockwise', 'Rotar 90° en sentido antihorario': 'Rotate 90° counterclockwise',
    'Voltear horizontal': 'Flip horizontal', 'Voltear vertical': 'Flip vertical', 'Alinear capas automáticamente…': 'Auto-align layers…',
    'Fusionar capas automáticamente…': 'Auto-blend layers…', 'Definir ajuste preestablecido de pincel…': 'Define brush preset…',
    'Definir motivo…': 'Define pattern…', 'Definir forma personalizada…': 'Define custom shape…', 'Purgar': 'Purge',
    'Historial de deshacer': 'Undo history', 'Portapapeles': 'Clipboard', 'Todo': 'All', 'Ajustes preestablecidos': 'Presets',
    'Gestor de ajustes preestablecidos…': 'Preset manager…', 'Migrar ajustes preestablecidos': 'Migrate presets',
    'Exportar/importar ajustes preestablecidos…': 'Export/import presets…', 'Ajustes de color…': 'Colour settings…',
    'Asignar perfil…': 'Assign profile…', 'Convertir a perfil…': 'Convert to profile…', 'Métodos abreviados de teclado…': 'Keyboard shortcuts…',
    'Menús…': 'Menus…', 'Barra de herramientas…': 'Toolbar…', 'Preferencias…': 'Preferences…',
    'Modo': 'Mode', 'Ajustes': 'Adjustments', 'Brillo/contraste…': 'Brightness/contrast…', 'Niveles…': 'Levels…', 'Curvas…': 'Curves…',
    'Exposición…': 'Exposure…', 'Intensidad…': 'Vibrance…', 'Tono/saturación…': 'Hue/saturation…', 'Equilibrio de color…': 'Colour balance…',
    'Blanco y negro…': 'Black and white…', 'Filtro de fotografía…': 'Photo filter…', 'Mezclador de canales…': 'Channel mixer…',
    'Consulta de colores…': 'Colour lookup…', 'Invertir': 'Invert', 'Posterizar…': 'Posterize…', 'Umbral…': 'Threshold…',
    'Mapa de degradado…': 'Gradient map…', 'Corrección selectiva…': 'Selective colour…', 'Sombras/iluminaciones…': 'Shadows/highlights…',
    'Tonificación HDR…': 'HDR toning…', 'Desaturar': 'Desaturate', 'Igualar color…': 'Match colour…', 'Reemplazar color…': 'Replace colour…',
    'Ecualizar': 'Equalize', 'Tono automático': 'Auto tone', 'Contraste automático': 'Auto contrast', 'Color automático': 'Auto colour',
    'Tamaño de imagen…': 'Image size…', 'Tamaño de lienzo…': 'Canvas size…', 'Rotación de imagen': 'Image rotation',
    '180°': '180°', '90° en sentido horario': '90° clockwise', '90° en sentido antihorario': '90° counterclockwise', 'Arbitrario…': 'Arbitrary…',
    'Voltear el lienzo horizontalmente': 'Flip canvas horizontally', 'Voltear el lienzo verticalmente': 'Flip canvas vertically',
    'Recortar': 'Crop', 'Cortar…': 'Trim…', 'Descubrir todo': 'Reveal all', 'Duplicar…': 'Duplicate…', 'Aplicar imagen…': 'Apply image…',
    'Cálculos…': 'Calculations…', 'Variables': 'Variables', 'Conjuntos de datos': 'Data sets', 'Aplicar conjunto de datos…': 'Apply data set…',
    'Reventado…': 'Trapping…', 'Análisis': 'Analysis', 'Seleccionar todo': 'Select all', 'Deseleccionar': 'Deselect',
    'Volver a seleccionar': 'Reselect', 'Invertir selección': 'Invert selection', 'Convertir en forma': 'Convert to shape',
    'Todas las capas': 'All layers', 'Deseleccionar capas': 'Deselect layers', 'Buscar capas': 'Find layers', 'Aislar capas': 'Isolate layers',
    'Gama de colores…': 'Colour range…', 'Área de enfoque…': 'Focus area…', 'Sujeto': 'Subject', 'Cielo': 'Sky',
    'Selección y máscara…': 'Select and mask…', 'Modificar': 'Modify', 'Extender': 'Expand', 'Similar': 'Similar',
    'Transformar selección': 'Transform selection', 'Editar en modo de máscara rápida': 'Edit in quick mask mode',
    'Cargar selección…': 'Load selection…', 'Guardar selección…': 'Save selection…', 'Únase al Discord…': 'Join the Discord…',
    'Sitio web de NamuVT Studios': 'NamuVT Studios website', 'PhotoMania en GitHub': 'PhotoMania on GitHub',
    'Informar de un problema…': 'Report an issue…', 'Buscar actualizaciones…': 'Check for updates…',
    'Información del sistema…': 'System information…', 'Acerca de PhotoMania': 'About PhotoMania',
    'Preferencias': 'Preferences', 'Personalizá NVTS PhotoMania.': 'Customize NVTS PhotoMania.',
    'Secciones de preferencias': 'Preference sections', 'General': 'General', 'Apariencia': 'Appearance', 'Edición': 'Editing',
    'Capas y máscaras': 'Layers and masks', 'Tabletas y lápices': 'Tablets and pens', 'Guardar proyectos recientes': 'Save recent projects',
    'Recordar documentos creados o abiertos en este navegador. Se guardan copias locales para poder recuperarlos.': 'Remember documents created or opened in this browser. Local copies are saved so they can be recovered.',
    'Al desactivar esta opción, PhotoMania borra las copias y la lista guardadas para esta función.': 'When this option is disabled, PhotoMania deletes the saved copies and list for this feature.',
    'Idioma de la interfaz': 'Interface language', 'Elegí el idioma que querés usar en PhotoMania.': 'Choose the language you want to use in PhotoMania.',
    'Tema de la interfaz': 'Interface theme', 'Cambiá entre la apariencia oscura y la clara.': 'Switch between the dark and light appearance.',
    'Automático (sistema)': 'Automatic (system)', 'Tema claro': 'Light theme', 'Tema oscuro': 'Dark theme',
    'Los cambios de edición se registran en el historial del documento. Podés deshacerlos y rehacerlos desde el menú Editar.': 'Editing changes are recorded in the document history. You can undo and redo them from the Edit menu.',
    'Tecla Supr en capas': 'Delete key for layers', 'Elegí si Supr elimina la capa o solamente borra su contenido.': 'Choose whether Delete removes the layer or only clears its contents.',
    'Eliminar capa': 'Delete layer', 'Borrar contenido': 'Clear contents', 'Tecla Supr en máscaras': 'Delete key for masks',
    'Elegí si Supr elimina la máscara o restablece su contenido.': 'Choose whether Delete removes the mask or resets its contents.',
    'Compatibilidad mediante Pointer Events. La presión y la inclinación dependen del controlador, el navegador y el dispositivo. Esta sección no modifica los ajustes del controlador del fabricante.': 'Pointer Events support. Pressure and tilt depend on the driver, browser and device. This section does not change the manufacturer driver settings.',
    'La presión controla el tamaño': 'Pressure controls size', 'A mayor presión del lápiz, mayor grosor del trazo.': 'Higher pen pressure creates a thicker stroke.',
    'La presión controla la opacidad': 'Pressure controls opacity', 'A mayor presión, mayor depósito de pigmento.': 'Higher pressure applies more pigment.',
    'Usar inclinación del lápiz': 'Use pen tilt', 'Orienta la textura y las cerdas cuando el dispositivo informa inclinación.': 'Orient the texture and bristles when the device reports tilt.',
    'Curva de presión': 'Pressure curve', 'Ajusta la respuesta de presión del lápiz.': 'Adjusts the pen pressure response.',
    'Color de prueba': 'Test colour', 'Elegí un color para el trazo de prueba.': 'Choose a colour for the test stroke.',
    'Área para probar presión e inclinación del lápiz': 'Area for testing pen pressure and tilt', 'Limpiar prueba': 'Clear test',
    'Restaurar configuración de tabletas': 'Restore tablet settings', 'Cerrar': 'Close', 'Guardar preferencias': 'Save preferences',
    'Configuración de tabletas restaurada y guardada.': 'Tablet settings restored and saved.',
    'Proyectos recientes desactivados': 'Recent projects are disabled', 'Podés activarlos desde Preferencias cuando quieras guardar una lista local.': 'You can enable them in Preferences whenever you want to save a local list.',
    'Abrir preferencias': 'Open preferences', 'Seleccioná una plantilla para ver sus dimensiones.': 'Select a template to view its dimensions.',
    'No se pudo iniciar NVTS Photomania:': 'Could not start NVTS PhotoMania:',
    'Se produjo un error al guardar las preferencias.': 'An error occurred while saving preferences.',
});

const PHOTOMANIA_ES = Object.freeze({
    'Open': 'Abrir', 'Save': 'Guardar', 'Save as': 'Guardar como', 'Export': 'Exportar', 'Import': 'Importar',
    'New document': 'Nuevo documento', 'Open document': 'Abrir documento', 'Recent projects': 'Proyectos recientes',
    'Project name': 'Nombre del proyecto', 'Width': 'Ancho', 'Height': 'Alto', 'Resolution': 'Resolución',
    'Background': 'Fondo', 'Transparent': 'Transparente', 'White': 'Blanco', 'Black': 'Negro',
    'Layers': 'Capas', 'Masks': 'Máscaras', 'History': 'Historial', 'Tools': 'Herramientas', 'Brush': 'Pincel',
    'Eraser': 'Borrador', 'Selection': 'Selección', 'Transform': 'Transformar', 'Opacity': 'Opacidad',
    'Size': 'Tamaño', 'Colour': 'Color', 'Color': 'Color', 'Apply': 'Aplicar', 'Cancel': 'Cancelar',
    'Reset': 'Restablecer', 'Create': 'Crear', 'Delete': 'Eliminar', 'Rename': 'Cambiar nombre', 'Duplicate': 'Duplicar',
    'Visible': 'Visible', 'Locked': 'Bloqueada', 'Blend mode': 'Modo de fusión', 'Normal': 'Normal',
    'Export settings': 'Configuración de exportación', 'Export panel': 'Panel de exportación', 'Format': 'Formato',
    'Quality': 'Calidad', 'Location': 'Ubicación', 'Choose folder': 'Elegir carpeta', 'Choose file': 'Elegir archivo',
    'Render animation': 'Renderizar animación', 'Frame rate': 'Velocidad de fotogramas', 'Frames': 'Fotogramas',
    'Timeline': 'Línea de tiempo', 'Add frame': 'Agregar fotograma', 'Delete frame': 'Eliminar fotograma',
    'Layer styles': 'Estilos de capa', 'Fill': 'Rellenar', 'Stroke': 'Contorno', 'Outer glow': 'Resplandor exterior',
    'Drop shadow': 'Sombra paralela', 'Preferences': 'Preferencias', 'Language': 'Idioma', 'Interface language': 'Idioma de la interfaz',
    'Select language': 'Seleccionar idioma', 'Spanish (Latin America)': 'Español (Latinoamérica)',
    'Spanish (Argentina)': 'Español (Argentina)', 'Spanish (Mexico)': 'Español (México)', 'Spanish (Spain)': 'Español (España)',
    'English (United States)': 'Inglés (Estados Unidos)', 'English (United Kingdom)': 'Inglés (Reino Unido)',
    'Category': 'Categoría', 'All categories': 'Todas las categorías', 'Shared templates': 'Plantillas compartidas',
    'Shared template gallery': 'Galería de plantillas compartidas', 'Vectorize shared templates': 'Plantillas compartidas de Vectorize',
    'Reusable presets assigned to this product by NVTS-Shared-Core.': 'Ajustes preestablecidos reutilizables asignados a este producto por NVTS-Shared-Core.',
    'Reusable media, screen and print formats assigned to Vectorize by Shared Core.': 'Formatos reutilizables para medios, pantallas e impresión asignados a Vectorize por Shared Core.',
    'Select a template to view its dimensions.': 'Seleccioná una plantilla para ver sus dimensiones.',
    'Filter templates by category': 'Filtrar plantillas por categoría',
    'There are no templates in this category.': 'No hay plantillas en esta categoría.',
    'Social media': 'Redes sociales', 'Print': 'Impresión', 'Screen': 'Pantalla', 'Animation': 'Animación',
    'Storyboard': 'Guion gráfico', 'Texture': 'Textura', 'Video': 'Video', 'Audio': 'Audio', 'Documents': 'Documentos',
    'Instagram Post': 'Publicación de Instagram', 'Instagram Story': 'Historia de Instagram', 'YouTube Thumbnail': 'Miniatura de YouTube',
    'Facebook Post': 'Publicación de Facebook', 'Facebook Story': 'Historia de Facebook', 'TikTok Post': 'Publicación de TikTok',
    'TikTok Story': 'Historia de TikTok', 'Full HD': 'Full HD', '4K UHD': '4K UHD', 'A4': 'A4',
    'Shared template gallery': 'Galería de plantillas compartidas', 'Vectorize shared templates': 'Plantillas compartidas de Vectorize',
    'Reusable presets assigned to this product by NVTS-Shared-Core.': 'Ajustes preestablecidos reutilizables asignados a este producto por NVTS-Shared-Core.',
    'Reusable media, screen and print formats assigned to Vectorize by Shared Core.': 'Formatos reutilizables para medios, pantallas e impresión asignados a Vectorize por Shared Core.',
    'Select a template to view its dimensions.': 'Seleccioná una plantilla para ver sus dimensiones.',
    'Filter templates by category': 'Filtrar plantillas por categoría',
    'There are no templates in this category.': 'No hay plantillas en esta categoría.',
    'Social media': 'Redes sociales', 'Print': 'Impresión', 'Screen': 'Pantalla', 'Animation': 'Animación',
    'Storyboard': 'Guion gráfico', 'Texture': 'Textura', 'Video': 'Video', 'Audio': 'Audio', 'Documents': 'Documentos',
    'Instagram Post': 'Publicación de Instagram', 'Instagram Story': 'Historia de Instagram', 'YouTube Thumbnail': 'Miniatura de YouTube',
    'Facebook Post': 'Publicación de Facebook', 'Facebook Story': 'Historia de Facebook', 'TikTok Post': 'Publicación de TikTok',
    'TikTok Story': 'Historia de TikTok', 'Full HD': 'Full HD', '4K UHD': '4K UHD', 'A4': 'A4',
});


const PHOTOMANIA_EN_EXTRA = Object.freeze({
    'Menú principal': 'Main menu', 'Archivo': 'File', 'Editar': 'Edit', 'Imagen': 'Image', 'Capa': 'Layer',
    'Seleccionar': 'Select', 'Filtro': 'Filter', 'Ver': 'View', 'Ventana': 'Window', 'Ayuda': 'Help',
    'Nuevo proyecto': 'New project', 'Abrir archivo': 'Open file', 'Abrir archivo…': 'Open file…',
    'Importar imagen como capa…': 'Import image as layer…', 'Guardar': 'Save', 'Guardar como…': 'Save as…',
    'Exportar…': 'Export…', 'Renderizar animación…': 'Render animation…', 'Nueva capa': 'New layer',
    'Tipos de capa': 'Layer types', 'Capa de pintura': 'Paint layer', 'Capa de filtro': 'Filter layer',
    'Capa de relleno…': 'Fill layer…', 'Capa de archivo…': 'File layer…', 'Capa vectorial': 'Vector layer',
    'Capa de texto': 'Text layer', 'Grupo vacío': 'Empty group', 'Agrupar capa seleccionada': 'Group selected layer',
    'Transformación no destructiva…': 'Non-destructive transform…', 'Duplicar capa…': 'Duplicate layer…',
    'Cambiar nombre de capa…': 'Rename layer…', 'Subir capa': 'Move layer up', 'Bajar capa': 'Move layer down',
    'Mostrar / ocultar capa': 'Show / hide layer', 'Bloquear / desbloquear capa': 'Lock / unlock layer',
    'Estilos de capa…': 'Layer styles…', 'Opacidad…': 'Opacity…', 'Modo de fusión…': 'Blend mode…',
    'Eliminar capa': 'Delete layer', 'Mostrar paneles': 'Show panels', 'Paneles': 'Panels',
    'Opciones avanzadas de herramienta': 'Advanced tool options', 'Historial': 'History', 'Capas': 'Layers',
    'Gestor de cómics': 'Comic manager', 'Guion gráfico': 'Storyboard', 'Línea de tiempo de animación': 'Animation timeline',
    'Administrar plugins…': 'Manage plugins…', 'Instalar plugin (.js)…': 'Install plugin (.js)…',
    'Espacio de trabajo': 'Workspace', 'Ilustración digital': 'Digital illustration',
    'Ilustración vectorial': 'Vector illustration', 'Manipulación de imágenes': 'Image manipulation',
    'Cómics': 'Comics', 'Storyboarding': 'Storyboarding', 'Animación': 'Animation',
    'Restaurar espacio de trabajo actual': 'Restore current workspace',
    'Volver al selector': 'Back to app selector', 'Logo de NVTS PhotoMania': 'NVTS PhotoMania logo',
    'Crea algo increíble. Diseñá, editá y da vida a tus ideas.': 'Create something amazing. Design, edit, and bring your ideas to life.',
    'Proyectos recientes': 'Recent projects', 'Importar desde…': 'Import from…', 'Tu dispositivo': 'This device',
    'Próximamente': 'Coming soon', 'Arrastrá un archivo o pegá una imagen (Ctrl+V)': 'Drag a file or paste an image (Ctrl+V)',
    'Elegí una plantilla para empezar': 'Choose a template to get started', 'Nombre del proyecto': 'Project name',
    'Ancho': 'Width', 'Mantener proporción': 'Lock aspect ratio', 'Alto': 'Height', 'Crear proyecto': 'Create project',
    'Continuá trabajando en una imagen': 'Continue working on an image',
    'Arrastrá una imagen o seleccioná un archivo': 'Drag an image or select a file',
    'También podés examinar tu dispositivo': 'You can also browse your device', 'Examinar archivos': 'Browse files',
    'Seguí donde lo dejaste': 'Pick up where you left off', 'Sin título': 'Untitled',
    'Pincel': 'Brush', 'Borrador': 'Eraser', 'Aerógrafo': 'Airbrush', 'Tampón de clonar': 'Clone stamp',
    'Tampón de copia': 'Pattern stamp', 'Varita mágica': 'Magic wand', 'Selección': 'Selection',
    'Selección rectangular': 'Rectangular selection', 'Selección elíptica': 'Elliptical selection',
    'Selección poligonal': 'Polygonal selection', 'Selección vectorial': 'Vector selection',
    'Polilínea': 'Polyline', 'Polilínea vectorial': 'Vector polyline', 'Polígono': 'Polygon',
    'Polígono vectorial': 'Vector polygon', 'Curva Bézier': 'Bezier curve', 'Texto artístico': 'Artistic text',
    'Editor vectorial': 'Vector editor', 'Herramientas': 'Tools', 'Opciones de herramienta': 'Tool options',
    'Color principal': 'Foreground colour', 'Color de fondo': 'Background colour', 'Color de relleno': 'Fill colour',
    'Color de sombra': 'Shadow colour', 'Color de luz': 'Highlight colour', 'Color final': 'End colour',
    'Color inicial': 'Start colour', 'Tamaño': 'Size', 'Dureza': 'Hardness', 'Opacidad': 'Opacity',
    'Flujo': 'Flow', 'Espaciado': 'Spacing', 'Ángulo': 'Angle', 'Rotación (grados)': 'Rotation (degrees)',
    'Relleno': 'Fill', 'Contorno': 'Stroke', 'Trazo': 'Stroke', 'Degradado': 'Gradient',
    'Máscaras': 'Masks', 'Máscaras de capa': 'Layer masks', 'Activar máscara': 'Enable mask',
    'Desactivar máscara': 'Disable mask', 'Eliminar máscara': 'Delete mask', 'Vista previa': 'Preview',
    'Antes': 'Before', 'Después': 'After', 'Divisor antes y después': 'Before/after divider',
    'Aplicar': 'Apply', 'Cancelar': 'Cancel', 'Cerrar': 'Close', 'Aceptar': 'OK',
    'Guardar preferencias': 'Save preferences', 'Preferencias': 'Preferences', 'General': 'General',
    'Apariencia': 'Appearance', 'Edición': 'Editing', 'Capas y máscaras': 'Layers and masks',
    'Tabletas y lápices': 'Tablets and pens', 'Idioma de la interfaz': 'Interface language',
    'Elegí el idioma que querés usar en PhotoMania.': 'Choose the language you want to use in PhotoMania.',
    'Tema de la interfaz': 'Interface theme', 'Cambiá entre la apariencia oscura y la clara.': 'Switch between dark and light appearance.',
    'Automático (sistema)': 'Automatic (system)', 'Tema claro': 'Light theme', 'Tema oscuro': 'Dark theme',
    'Guardar proyectos recientes': 'Save recent projects', 'Tecla Supr en capas': 'Delete key for layers',
    'Tecla Supr en máscaras': 'Delete key for masks', 'Restablecer': 'Reset', 'Restaurar': 'Restore',
    'Color de prueba': 'Test colour', 'Limpiar prueba': 'Clear test', 'Curva de presión': 'Pressure curve',
    'Usar inclinación del lápiz': 'Use pen tilt', 'La presión controla el tamaño': 'Pressure controls size',
    'La presión controla la opacidad': 'Pressure controls opacity',
    'Línea de tiempo de animación': 'Animation timeline', 'Fotograma': 'Frame', 'Fotogramas': 'Frames',
    'Primer fotograma': 'First frame', 'Último fotograma': 'Last frame', 'Fotograma anterior': 'Previous frame',
    'Fotograma siguiente': 'Next frame', 'Reproducir': 'Play', 'Pausar': 'Pause', 'Detener': 'Stop',
    'Crear fotograma': 'Create frame', 'Añadir fotograma': 'Add frame', 'Eliminar fotograma': 'Delete frame',
    'Duración en fotogramas': 'Frame duration', 'Velocidad de fotogramas': 'Frame rate', 'Dibujo': 'Drawing',
    'Guion gráfico': 'Storyboard', 'Descripción del plano': 'Shot description', 'Título del plano': 'Shot title',
    'Viñeta': 'Panel', 'Borde y división de viñetas': 'Panel borders and gutters',
    'Nombre de la página': 'Page name', 'Renombrar página': 'Rename page', 'Página añadida. Configuración guardada localmente.': 'Page added. Settings saved locally.',
    'Página duplicada.': 'Page duplicated.', 'Orden de páginas actualizado.': 'Page order updated.',
    'Nuevo texto': 'New text', 'Editar texto…': 'Edit text…', 'Editar texto de la capa': 'Edit layer text',
    'Texto nuevo (podés usar saltos de línea)': 'New text (you can use line breaks)',
    'Texto actualizado en su propia capa editable.': 'Text updated on its own editable layer.',
    'Estilos de capa': 'Layer styles', 'Resplandor exterior': 'Outer glow', 'Resplandor interior': 'Inner glow',
    'Sombra interior': 'Inner shadow', 'Sombra paralela': 'Drop shadow', 'Superposición de color': 'Colour overlay',
    'Superposición de degradado': 'Gradient overlay', 'Superposición de motivo': 'Pattern overlay',
    'Filtro': 'Filter', 'Filtros': 'Filters', 'Añadir filtro': 'Add filter', 'Quitar filtro': 'Remove filter',
    'Configurar filtro…': 'Configure filter…', 'Brillo/contraste…': 'Brightness/contrast…', 'Niveles…': 'Levels…',
    'Curvas…': 'Curves…', 'Exposición…': 'Exposure…', 'Tono/saturación…': 'Hue/saturation…',
    'Equilibrio de color…': 'Colour balance…', 'Blanco y negro…': 'Black and white…',
    'Tono automático': 'Auto tone', 'Contraste automático': 'Auto contrast', 'Color automático': 'Auto colour',
    'Tamaño de imagen…': 'Image size…', 'Tamaño de lienzo…': 'Canvas size…', 'Rotación de imagen': 'Image rotation',
    'Recortar': 'Crop', 'Transformación libre': 'Free transform', 'Transformar': 'Transform',
    'Transformar selección': 'Transform selection', 'Rotar': 'Rotate', 'Escalar': 'Scale', 'Voltear horizontal': 'Flip horizontal',
    'Voltear vertical': 'Flip vertical', 'Alinear capas automáticamente…': 'Auto-align layers…',
    'Fusionar capas automáticamente…': 'Auto-blend layers…', 'Purgar': 'Purge', 'Portapapeles': 'Clipboard',
    'Todo': 'All', 'Buscar…': 'Find…', 'Buscar capas': 'Find layers', 'Aislar capas': 'Isolate layers',
    'Cargar selección…': 'Load selection…', 'Guardar selección…': 'Save selection…', 'Deseleccionar': 'Deselect',
    'Seleccionar todo': 'Select all', 'Invertir selección': 'Invert selection', 'Similar': 'Similar',
    'Extender': 'Expand', 'Contracción': 'Contract', 'Gama de colores…': 'Colour range…',
    'Selección y máscara…': 'Select and mask…', 'Editar en modo de máscara rápida': 'Edit in quick mask mode',
    'Configuración de tabletas restaurada y guardada.': 'Tablet settings restored and saved.',
    'Configuración guardada en este navegador.': 'Settings saved in this browser.',
    'Exportación cancelada.': 'Export cancelled.', 'Preparando copia de exportación…': 'Preparing export copy…',
    'El navegador guardó el archivo mediante su mecanismo de descargas.': 'The browser saved the file using its download mechanism.',
    'No se pudo guardar localmente': 'Could not save locally', 'Sin acciones todavía': 'No actions yet',
    'Disponible después de crear o abrir un documento.': 'Available after creating or opening a document.',
    'Esta opción estará disponible después de crear o abrir un documento.': 'This option will be available after creating or opening a document.',
    'Creá al menos dos fotogramas para reproducir.': 'Create at least two frames to play.',
    'Soltá archivos de imagen compatibles sobre el lienzo.': 'Drop compatible image files onto the canvas.',
    'Podés pegar una imagen con Ctrl+V después de abrir el editor.': 'You can paste an image with Ctrl+V after opening the editor.',
    'AI importado desde su vista previa rasterizada o desde un AI PDF-compatible de PhotoMania.': 'AI imported from its raster preview or from a PhotoMania PDF-compatible AI file.',
    'PSD genera un archivo RGB de 8 bits con transparencia y una sola composición aplanada; no conserva las capas editables.': 'PSD creates an 8-bit RGB file with transparency and a single flattened composite; editable layers are not preserved.',
    'PSD importado como composición aplanada; no se reconstruyen sus capas.': 'PSD imported as a flattened composite; its layers are not reconstructed.',
    'SVG importado como imagen rasterizada; no se convierte en una capa vectorial editable.': 'SVG imported as a raster image; it is not converted into an editable vector layer.',
});


const PHOTOMANIA_EN_DETAIL = Object.freeze({
    'Rellenar': 'Fill', 'Relleno…': 'Fill…', 'Color de relleno (hexadecimal)': 'Fill colour (hexadecimal)',
    'Color seleccionado': 'Selected colour', 'Color inválido; usá por ejemplo #ffffff.': 'Invalid colour; use a value such as #ffffff.',
    'Usá un color hexadecimal de 6 dígitos, por ejemplo #e03030.': 'Use a 6-digit hexadecimal colour, for example #e03030.',
    'Usá dimensiones entre 1 y 8192 píxeles.': 'Use dimensions between 1 and 8192 pixels.',
    'Elegí una carpeta base para crear el proyecto': 'Choose a base folder to create the project',
    'Primero elegí una carpeta base y creá la estructura del proyecto.': 'First choose a base folder and create the project structure.',
    'Elegí un número de la lista.': 'Choose a number from the list.',
    'Nombre de la capa': 'Layer name', 'Nombre de la página': 'Page name', 'Título': 'Title', 'Proyecto': 'Project',
    'Proyecto NVTS PhotoMania': 'NVTS PhotoMania project', 'Abrir otro documento': 'Open another document',
    'Crear un documento nuevo': 'Create a new document', 'Seleccioná una capa primero.': 'Select a layer first.',
    'Seleccioná una capa antes de agrupar.': 'Select a layer before grouping.',
    'Seleccioná una capa antes de añadir una máscara.': 'Select a layer before adding a mask.',
    'Seleccioná una capa para eliminar.': 'Select a layer to delete.',
    'Seleccioná una capa para mover sus elementos.': 'Select a layer to move its elements.',
    'Seleccioná una capa para transformarla.': 'Select a layer to transform it.',
    'Seleccioná una capa para abrir este ajuste.': 'Select a layer to open this adjustment.',
    'Seleccioná una capa vectorial.': 'Select a vector layer.', 'Seleccioná una capa vectorial para borrar objetos.': 'Select a vector layer to delete objects.',
    'Seleccioná una capa vectorial para corregir sus trazos.': 'Select a vector layer to correct its strokes.',
    'Seleccioná una capa de pintura para editar píxeles': 'Select a paint layer to edit pixels',
    'Seleccioná una capa de pintura para dibujar': 'Select a paint layer to draw',
    'Creá o seleccioná una capa de pintura para usar esta herramienta': 'Create or select a paint layer to use this tool',
    'Esta transformación admite capas de píxeles, texto, imágenes y vectores.': 'This transform supports pixel, text, image and vector layers.',
    'No se puede agrupar una capa bloqueada.': 'A locked layer cannot be grouped.',
    'No se puede borrar el contenido de este tipo de capa.': 'The contents of this layer type cannot be cleared.',
    'No se seleccionaron píxeles.': 'No pixels are selected.', 'No se encontraron píxeles dentro de la tolerancia.': 'No pixels were found within the tolerance.',
    'Selección eliminada.': 'Selection removed.', 'Trazo de selección cancelado.': 'Selection stroke cancelled.',
    'Se canceló el trazo de colorización.': 'Colourisation stroke cancelled.', 'Pintando una marca de colorización.': 'Painting a colourisation mark.',
    'Actualizar colorización': 'Update colourisation', 'Colorización': 'Colourisation',
    'Hacé clic sobre un color para seleccionar su región contigua según la tolerancia.': 'Click a colour to select its contiguous region according to the tolerance.',
    'Arrastrá para mezclar los colores existentes.': 'Drag to mix the existing colours.',
    'Arrastrá para empujar los píxeles dentro del radio del pincel.': 'Drag to push pixels within the brush radius.',
    'Arrastrá el lienzo para desplazarte. Usá − / + o la rueda con Ctrl para cambiar el zoom.': 'Drag the canvas to pan. Use − / + or Ctrl + wheel to zoom.',
    'Hacé clic en el lienzo o presioná Shift + X para quitar la selección activa.': 'Click the canvas or press Shift + X to clear the active selection.',
    'Hacé clic en el lienzo para tomar un color.': 'Click the canvas to sample a colour.',
    'Origen del tampón definido. Arrastrá para clonar; Alt + clic cambia el origen.': 'Stamp source set. Drag to clone; Alt + click changes the source.',
    'Definí el origen con Alt + clic antes de usar el Tampón de clonar.': 'Set the source with Alt + click before using the Clone Stamp.',
    'Arrastrá de inicio a fin para rasterizar una curva Bézier suave. El resultado se convierte en píxeles en la capa activa.': 'Drag from start to end to rasterise a smooth Bezier curve. The result is converted to pixels on the active layer.',
    'Arrastrá para capturar varios puntos y rasterizar una ruta de segmentos rectos en la capa de pintura.': 'Drag to capture multiple points and rasterise a straight-segment path on the paint layer.',
    'Arrastrá para crear un polígono regular rasterizado. Definí la cantidad de lados y si querés rellenarlo.': 'Drag to create a rasterised regular polygon. Set the number of sides and whether to fill it.',
    'Dibujá una ruta con el puntero. Se guardan los puntos como geometría vectorial para poder mover y editar el objeto más tarde.': 'Draw a path with the pointer. Its points are saved as vector geometry so you can move and edit the object later.',
    'Los extremos y las uniones se aplican al dibujar la línea.': 'Caps and joins are applied when the line is drawn.',
    'Arrastrá sobre una capa de pintura para rasterizar un rectángulo redondeado. El radio de esquina y el relleno son configurables.': 'Drag on a paint layer to rasterise a rounded rectangle. Corner radius and fill are configurable.',
    'Ajustá todos los estilos en esta máscara. Aplicar confirma los cambios; Cancelar los descarta.': 'Adjust all styles in this mask. Apply confirms the changes; Cancel discards them.',
    'Aplicá o cancelá los cambios de máscaras antes de cambiar de capa o editor.': 'Apply or cancel mask changes before switching layers or editors.',
    'Aplicá o cancelá los cambios de máscaras antes de': 'Apply or cancel mask changes before',
    'Doble clic izquierdo para abrir o editar esta máscara': 'Double-click to open or edit this mask',
    'Doble clic izquierdo para crear o editar la máscara de estilos': 'Double-click to create or edit the style mask',
    'Doble clic para renombrar o editar esta capa': 'Double-click to rename or edit this layer',
    'Vista previa de estilos actualizada. Aplicá para confirmar o cancelá para descartar.': 'Style preview updated. Apply to confirm or cancel to discard.',
    'Vista previa de máscara actualizada. Aplicá los cambios para confirmarlos.': 'Mask preview updated. Apply the changes to confirm them.',
    'Se aplicaron los cambios no destructivos de máscaras y apariencia.': 'Non-destructive mask and appearance changes were applied.',
    'Se cancelaron los cambios de las máscaras.': 'Mask changes were cancelled.',
    'Se creó una máscara de estilos no destructiva.': 'A non-destructive style mask was created.',
    'Se añadió máscara de': 'Mask added:', 'Se borró el contenido de la máscara.': 'Mask contents cleared.',
    'Se eliminó la máscara.': 'Mask deleted.', 'Se seleccionó una máscara.': 'A mask was selected.',
    'Se borró el contenido de': 'Contents cleared for', 'Se eliminó el objeto vectorial seleccionado.': 'Selected vector object deleted.',
    'Se eliminó el trazo vectorial seleccionado.': 'Selected vector stroke deleted.',
    'Se creó una capa de pintura para la herramienta seleccionada.': 'A paint layer was created for the selected tool.',
    'Se creó una capa vectorial para la herramienta seleccionada.': 'A vector layer was created for the selected tool.',
    'Se movió': 'Moved', 'sin crear una máscara de transformación.': 'without creating a transform mask.',
    'Se eliminó el historial de deshacer. Esta acción no se puede deshacer.': 'Undo history was cleared. This action cannot be undone.',
    'Terminá o cancelá la operación actual antes de deshacer o rehacer.': 'Finish or cancel the current operation before undoing or redoing.',
    'Brillo de la capa aumentado.': 'Layer brightness increased.', 'Brillo de la capa reducido.': 'Layer brightness decreased.',
    'Proyecto vinculado:': 'Linked project:', 'Proyecto recordado:': 'Remembered project:', 'permiso pendiente': 'permission pending',
    'Carpeta recordada. Usá “Vincular proyecto existente…” para volver a autorizarla.': 'Folder remembered. Use “Link existing project…” to authorise it again.',
    'Vincular / reemplazar archivo fuente…': 'Link / replace source file…', 'Actualizar desde archivo vinculado': 'Update from linked file',
    'Quitar vínculo externo': 'Remove external link', 'Vínculo externo configurado': 'External link configured',
    'Vínculo externo actualizado:': 'External link updated:', 'Sin vínculo externo': 'No external link',
    'con vínculo externo': 'with external link', 'sin vínculo externo en este navegador': 'without external link in this browser',
    'imagen incrustada sin vínculo externo': 'embedded image without external link',
    'El navegador no concedió permiso de lectura y escritura para la carpeta elegida.': 'The browser did not grant read and write permission for the selected folder.',
    'El navegador no concedió permiso para leer el archivo vinculado.': 'The browser did not grant permission to read the linked file.',
    'Este navegador no permite crear carpetas desde la aplicación. Usá Chrome o Edge actualizado en localhost o HTTPS.': 'This browser cannot create folders from the app. Use an up-to-date version of Chrome or Edge on localhost or HTTPS.',
    'Este navegador no permite elegir carpetas. Usá una versión reciente de Chrome o Edge en localhost o HTTPS.': 'This browser cannot select folders. Use a recent version of Chrome or Edge on localhost or HTTPS.',
    'Este navegador no permite seleccionar una carpeta. Se abrirá el selector de archivo si está disponible.': 'This browser cannot select a folder. The file picker will open if available.',
    'El navegador no pudo preparar el filtro.': 'The browser could not prepare the filter.',
    'El archivo seleccionado no parece ser una imagen compatible.': 'The selected file does not appear to be a supported image.',
    'Ese archivo no parece ser una imagen compatible. Los proyectos compatibles son .nvtsphoto.': 'That file does not appear to be a supported image. Supported projects use .nvtsphoto.',
    'El archivo no contiene una configuración de cómic válida.': 'The file does not contain a valid comic configuration.',
    'El nombre de la página no puede estar vacío.': 'The page name cannot be empty.',
    'El módulo debe exportar activate(api) o una función por defecto.': 'The module must export activate(api) or a default function.',
    'El plugin supera 300 KB. Esta primera versión limita el tamaño del archivo.': 'The plugin exceeds 300 KB. This initial version limits the file size.',
    'El espacio de almacenamiento para plugins llegó a 1 MB. Quitá plugins que no uses.': 'Plugin storage has reached 1 MB. Remove plugins you do not use.',
    'Vas a ejecutar código JavaScript de': 'You are about to run JavaScript code from',
    'Solo instalá plugins de fuentes confiables. ¿Continuar?': 'Only install plugins from trusted sources. Continue?',
    'No se pudieron aplicar los cambios no destructivos.': 'The non-destructive changes could not be applied.',
    'Se produjo un error al guardar las preferencias.': 'An error occurred while saving preferences.',
    'No se pudo guardar localmente': 'Could not save locally', 'No se pudo iniciar NVTS Photomania:': 'Could not start NVTS PhotoMania:',
    'El JSON de nodos no es válido.': 'The node JSON is invalid.', 'El archivo debe ser una configuración NVTS de cómic (comicConfig.json, versión 1).': 'The file must be an NVTS comic configuration (comicConfig.json, version 1).',
    'El muestreo de todas las capas en el bote de pintura admite hasta 4 millones de píxeles por operación.': 'Sampling all layers with the paint bucket supports up to 4 million pixels per operation.',
    'El relleno está limitado a 8 millones de píxeles para proteger la memoria. Reducí el tamaño o usá un documento más pequeño.': 'Fill is limited to 8 million pixels to protect memory. Reduce the size or use a smaller document.',
});

const PHOTOMANIA_ES_EXTRA = Object.freeze({
    'Main menu': 'Menú principal', 'Back to app selector': 'Volver al selector', 'Open file…': 'Abrir archivo…',
    'Import image as layer…': 'Importar imagen como capa…', 'Export…': 'Exportar…', 'Render animation…': 'Renderizar animación…',
    'New layer': 'Nueva capa', 'Layer types': 'Tipos de capa', 'Paint layer': 'Capa de pintura', 'Filter layer': 'Capa de filtro',
    'Fill layer…': 'Capa de relleno…', 'File layer…': 'Capa de archivo…', 'Vector layer': 'Capa vectorial',
    'Text layer': 'Capa de texto', 'Empty group': 'Grupo vacío', 'Group selected layer': 'Agrupar capa seleccionada',
    'Non-destructive transform…': 'Transformación no destructiva…', 'Move layer up': 'Subir capa', 'Move layer down': 'Bajar capa',
    'Show / hide layer': 'Mostrar / ocultar capa', 'Lock / unlock layer': 'Bloquear / desbloquear capa',
    'Layer styles…': 'Estilos de capa…', 'Blend mode…': 'Modo de fusión…', 'Show panels': 'Mostrar paneles',
    'Panels': 'Paneles', 'Advanced tool options': 'Opciones avanzadas de herramienta', 'Comic manager': 'Gestor de cómics',
    'Animation timeline': 'Línea de tiempo de animación', 'Manage plugins…': 'Administrar plugins…',
    'Install plugin (.js)…': 'Instalar plugin (.js)…', 'Digital illustration': 'Ilustración digital',
    'Vector illustration': 'Ilustración vectorial', 'Image manipulation': 'Manipulación de imágenes',
    'Restore current workspace': 'Restaurar espacio de trabajo actual', 'Create something amazing. Design, edit, and bring your ideas to life.': 'Crea algo increíble. Diseñá, editá y da vida a tus ideas.',
    'Recent projects': 'Proyectos recientes', 'Import from…': 'Importar desde…', 'This device': 'Tu dispositivo',
    'Coming soon': 'Próximamente', 'Drag a file or paste an image (Ctrl+V)': 'Arrastrá un archivo o pegá una imagen (Ctrl+V)',
    'Choose a template to get started': 'Elegí una plantilla para empezar', 'Project name': 'Nombre del proyecto',
    'Lock aspect ratio': 'Mantener proporción', 'Create project': 'Crear proyecto', 'Browse files': 'Examinar archivos',
    'Pick up where you left off': 'Seguí donde lo dejaste', 'Untitled': 'Sin título', 'Foreground colour': 'Color principal',
    'Background colour': 'Color de fondo', 'Frame': 'Fotograma', 'Frames': 'Fotogramas', 'First frame': 'Primer fotograma',
    'Last frame': 'Último fotograma', 'Previous frame': 'Fotograma anterior', 'Next frame': 'Fotograma siguiente',
    'Play': 'Reproducir', 'Pause': 'Pausar', 'Stop': 'Detener', 'Create frame': 'Crear fotograma',
    'Delete frame': 'Eliminar fotograma', 'Frame duration': 'Duración en fotogramas', 'Frame rate': 'Velocidad de fotogramas',
    'Layer masks': 'Máscaras de capa', 'Before/after divider': 'Divisor antes y después', 'Vector editor': 'Editor vectorial',
    'Advanced tool options': 'Opciones avanzadas de herramienta', 'Shot description': 'Descripción del plano', 'Shot title': 'Título del plano',
    'Panel borders and gutters': 'Borde y división de viñetas', 'Page name': 'Nombre de la página', 'Rename page': 'Renombrar página',
    'New text': 'Nuevo texto', 'Edit layer text': 'Editar texto de la capa', 'Inner glow': 'Resplandor interior',
    'Inner shadow': 'Sombra interior', 'Colour overlay': 'Superposición de color', 'Gradient overlay': 'Superposición de degradado',
    'Pattern overlay': 'Superposición de motivo', 'Filters': 'Filtros', 'Add filter': 'Añadir filtro', 'Remove filter': 'Quitar filtro',
    'Configure filter…': 'Configurar filtro…', 'Auto tone': 'Tono automático', 'Auto contrast': 'Contraste automático',
    'Auto colour': 'Color automático', 'Contract': 'Contracción', 'Colour range…': 'Gama de colores…',
    'Export cancelled.': 'Exportación cancelada.', 'Preparing export copy…': 'Preparando copia de exportación…',
    'No actions yet': 'Sin acciones todavía', 'Available after creating or opening a document.': 'Disponible después de crear o abrir un documento.',
    'Create at least two frames to play.': 'Creá al menos dos fotogramas para reproducir.',
});


const PHOTOMANIA_EN_INTERFACE = Object.freeze({
    'Mi cómic': 'My comic', 'Cómic': 'Comic', 'Imágenes': 'Images', 'Lápiz': 'Pencil', 'Decoración': 'Decoration',
    'Eliminar polvo': 'Dust removal', 'Línea': 'Line', 'Rectángulo': 'Rectangle', 'Rectángulo vectorial': 'Vector rectangle',
    'Rectángulo redondeado vectorial': 'Vector rounded rectangle', 'Línea vectorial': 'Vector line',
    'Líneas paralelas': 'Parallel lines', 'Líneas radiales': 'Radial lines', 'Marco y viñetas': 'Panels and frames',
    'Pincel de selección': 'Selection brush', 'Borrar selección': 'Clear selection', 'Lazo de selección': 'Lasso selection',
    'Limpiar selección': 'Clear selection', 'Corrección de línea': 'Line correction', 'Corrección de línea vectorial': 'Vector line correction',
    'Boceto de manga · lápiz azul': 'Manga sketch · blue pencil', 'Borde y división de viñetas': 'Panel borders and gutters',
    'Acrílico': 'Acrylic', 'Acrílico de cerdas': 'Bristle acrylic', 'Acrílico plano': 'Flat acrylic',
    'Acuarela húmeda': 'Wet watercolour', 'Acuarela · papel algodón frío': 'Watercolour · cold-pressed cotton paper',
    'Aerógrafo': 'Airbrush', 'Aerógrafo suave': 'Soft airbrush', 'Carboncillo · papel artístico': 'Charcoal · art paper',
    'Bolígrafo técnico': 'Technical pen', 'Crayón suave': 'Soft crayon', 'Conté rugoso': 'Rough Conté',
    'Óleo': 'Oil paint', 'Óleo húmedo': 'Wet oil paint', 'Pétalos': 'Petals', 'Cadena de pétalos': 'Petal chain',
    'Ráfaga de estrellas': 'Starburst', 'Plumilla G con presión': 'Pressure G-pen', 'Plumilla cartográfica dura': 'Hard mapping pen',
    'Pincel de tinta': 'Ink brush', 'Pincel de entintado cómic': 'Comic inking brush', 'Pincel seco': 'Dry brush',
    'Tinta de cómic': 'Comic ink', 'Tinta · papel de algodón': 'Ink · cotton paper', 'Borrador de selección': 'Selection eraser',
    'Curva Bézier de píxeles': 'Pixel Bezier curve', 'Polígono de píxeles': 'Pixel polygon', 'Estrella de píxeles': 'Pixel star',
    'Espiral de píxeles': 'Pixel spiral', 'Rectángulo redondeado de píxeles': 'Pixel rounded rectangle',
    'Polilínea de píxeles': 'Pixel polyline', 'Varita mágica': 'Magic wand', 'Selección automática': 'Auto-select',
    'Borrador': 'Eraser', 'Relleno': 'Fill', 'Texto': 'Text', 'Texto vectorial': 'Vector text',
    'Curva Bézier': 'Bezier curve', 'Polígono': 'Polygon', 'Polilínea': 'Polyline', 'Rectángulo redondeado': 'Rounded rectangle',
    'Fondo': 'Background', 'Cuadrícula': 'Grid', 'Contracción': 'Contract', 'Bordes / contorno': 'Edges / outline',
    'Ajustes fotográficos': 'Photo adjustments', 'Saturación': 'Saturation', 'Rotación de tono': 'Hue rotation',
    'Color de luz': 'Highlight colour', 'Color de sombra': 'Shadow colour', 'Color inicial': 'Start colour',
    'Color final': 'End colour', 'Color principal': 'Foreground colour', 'Color de fondo': 'Background colour',
    'Opacidad de la capa (0–100)': 'Layer opacity (0–100)', 'La opacidad debe estar entre 0 y 100.': 'Opacity must be between 0 and 100.',
    'Modo de fusión': 'Blend mode', 'Máscara': 'Mask', 'Máscara de capa': 'Layer mask', 'Máscara de estilos': 'Style mask',
    'Marco exterior de página añadido a la capa vectorial.': 'Outer page frame added to the vector layer.',
    'Viñeta añadida y capa de dibujo recortada creada.': 'Panel added and clipped drawing layer created.',
    'Marco dividido con dos líneas paralelas.': 'Frame split with two parallel lines.',
    'Marco dividido con una línea.': 'Frame split with one line.',
    'Se borró el tramo vectorial hasta las intersecciones.': 'Vector segment erased up to the intersections.',
    'El trazo se canceló por el dispositivo de entrada.': 'The stroke was cancelled by the input device.',
    'La capa ya tiene una máscara de estilos; se abrió la existente.': 'The layer already has a style mask; the existing one was opened.',
    'Se quitó la máscara de la vista previa. Aplicá los cambios para confirmar.': 'The mask was removed from the preview. Apply the changes to confirm.',
    'No se pudo capturar la vista original del lienzo; la edición de máscaras sigue disponible.': 'Could not capture the original canvas view; mask editing remains available.',
    'La capa seleccionada no tiene máscaras. Añadí una desde el menú Nueva capa.': 'The selected layer has no masks. Add one from the New Layer menu.',
    'Limitar a los bordes de la capa': 'Clip to layer bounds', 'Cerrar huecos': 'Close gaps', 'Ángulo de luz': 'Light angle',
    'Fusión': 'Blending', 'Capa de relleno': 'Fill layer', 'Capa de archivo': 'File layer',
    'Capa de filtro editable': 'Editable filter layer', 'Este ajuste es no destructivo y afecta a las capas inferiores. Podés cambiarlo más tarde.': 'This adjustment is non-destructive and affects the layers below. You can change it later.',
    'Este ajuste requiere una capa de píxeles o una capa de filtro.': 'This adjustment requires a pixel layer or a filter layer.',
    'Este filtro se aplicará a los píxeles de la capa seleccionada y se podrá deshacer.': 'This filter will be applied to the selected layer pixels and can be undone.',
    'Filtro sobre la capa seleccionada': 'Filter on the selected layer',
    'Seleccioná una capa de píxeles desbloqueada o creá una capa de filtro para aplicar un ajuste no destructivo.': 'Select an unlocked pixel layer or create a filter layer to apply a non-destructive adjustment.',
    'Este filtro se aplicará directamente a los píxeles de la capa seleccionada y se podrá deshacer.': 'This filter will be applied directly to the selected layer pixels and can be undone.',
    'Filtro destructivo sobre la capa': 'Destructive filter on the layer', 'Color inicial de la capa de relleno': 'Fill layer start colour',
    'No se pudo escribir el resultado del filtro.': 'Could not write the filter result.',
    'No se pudo preparar el lienzo de comparación.': 'Could not prepare the comparison canvas.',
    'No se pudo crear una instantánea de la vista previa de máscaras:': 'Could not create a snapshot of the mask preview:',
    'No se pudo capturar el antes del lienzo; las opciones de comparación no están disponibles.': 'Could not capture the canvas before state; comparison options are unavailable.',
    'No se pudieron guardar las preferencias:': 'Could not save preferences:',
    'Desbloquear capa': 'Unlock layer', 'Bloquear capa': 'Lock layer', 'Activar máscara': 'Enable mask',
    'Eliminar': 'Delete', 'Acción, encuadre, diálogo…': 'Action, framing, dialogue…', 'Ilustración y cómic': 'Illustration and comics',
    'Selección activa ·': 'Active selection ·', 'Fotograma': 'Frame', 'Página': 'Page',
    'El navegador no permite elegir carpetas. Usá Chrome o Edge actualizado en localhost o HTTPS.': 'The browser cannot choose folders. Use an up-to-date version of Chrome or Edge on localhost or HTTPS.',
    'Filtros': 'Filters', 'Editor de texto especializado.': 'Specialised text editor.',
    'Revisar ortografía…': 'Check spelling…', 'Caché de vídeo': 'Video cache', 'No corresponde al editor de imágenes actual.': 'Not applicable to the current image editor.',
    'Función de preimpresión especializada.': 'Specialised prepress feature.', 'Funciones de medición no implementadas.': 'Measurement features are not implemented.',
    'Herramienta de composición no implementada y especializada.': 'Specialised compositing tool not yet implemented.',
    'Personalización de menús fuera del alcance.': 'Menu customisation is out of scope.',
    'Personalización de barra fuera del alcance.': 'Toolbar customisation is out of scope.',
    'KRA nativo todavía no está disponible; elegí otro formato.': 'Native KRA export is not available yet; choose another format.',
    'PNG conserva transparencia y exporta la composición visible.': 'PNG preserves transparency and exports the visible composite.',
    'Formato de exportación no compatible:': 'Unsupported export format:',
    'No se concedió permiso para escribir en la carpeta seleccionada.': 'Permission to write to the selected folder was not granted.',
    'La colorización está limitada a documentos de hasta 4 millones de píxeles.': 'Colourisation is limited to documents up to 4 million pixels.',
    'La selección está vacía.': 'The selection is empty.', 'No hay una selección activa.': 'There is no active selection.',
    'La varita mágica necesita una capa raster seleccionada.': 'The magic wand requires a selected raster layer.',
    'La varita mágica admite hasta 8 millones de píxeles por selección.': 'The magic wand supports up to 8 million pixels per selection.',
    'El trazo no necesita simplificación o contiene controles Bézier.': 'The stroke does not need simplification or contains Bezier controls.',
    'La capa está oculta o bloqueada.': 'The layer is hidden or locked.', 'La capa está bloqueada': 'The layer is locked',
    'La capa está oculta': 'The layer is hidden', 'La capa vectorial está oculta o bloqueada.': 'The vector layer is hidden or locked.',
    'La capa vectorial está bloqueada u oculta.': 'The vector layer is locked or hidden.',
    'La capa o su grupo está bloqueado': 'The layer or its group is locked', 'La capa o su grupo está oculto': 'The layer or its group is hidden',
    'La herramienta Mover admite capas de píxeles, texto, imágenes y vectores.': 'The Move tool supports pixel, text, image and vector layers.',
    'La capa no cambió de posición.': 'The layer did not change position.',
    'No se pudo mover el contenido de esta capa.': 'The contents of this layer could not be moved.',
    'Marco de transformación': 'Transform boundary', 'Transformación cancelada.': 'Transform cancelled.',
    'El archivo se guardó, pero no se pudo actualizar Proyectos recientes:': 'The file was saved, but Recent Projects could not be updated:',
    'Imagen importada como capa.': 'Image imported as a layer.', 'Borrador de selección': 'Selection draft',
    'GIF importado como imagen estática usando su primer fotograma.': 'GIF imported as a static image using its first frame.',
    'La imagen supera el límite de dimensiones de importación de PhotoMania.': 'The image exceeds PhotoMania’s import dimension limit.',
    'IndexedDB no está disponible en este navegador.': 'IndexedDB is not available in this browser.',
    'Hay cambios sin aplicar.': 'There are unapplied changes.', 'Las modificaciones todavía no se aplicaron.': 'The changes have not been applied yet.',
    'Aplicar estilos y máscaras no destructivos': 'Apply non-destructive styles and masks',
    'No se pudo guardar la configuración de cómic:': 'Could not save the comic settings:',
    'Se requiere volver a autorizar la carpeta del proyecto.': 'The project folder must be authorised again.',
    'No se pudo recordar el proyecto de cómic:': 'Could not remember the comic project:',
    'No se pudo recordar la carpeta del proyecto:': 'Could not remember the project folder:',
    'No se pudo reconectar el directorio del proyecto de cómic:': 'Could not reconnect the comic project directory:',
    'No se pudo escribir comicConfig.json. Volvé a vincular la carpeta del proyecto e intentá nuevamente.': 'Could not write comicConfig.json. Link the project folder again and try once more.',
    'Se crearon las carpetas, pero no se pudo escribir comicConfig.json. Volvé a vincular el proyecto.': 'The folders were created, but comicConfig.json could not be written. Link the project again.',
    'Página eliminada de la configuración.': 'Page removed from the configuration.',
    'El navegador no pudo abrir el almacenamiento del proyecto de cómic.': 'The browser could not open the comic project storage.',
    'Copia exportada a': 'Copy exported to', 'páginas': 'pages', 'exportación': 'export',
    'Configuración importada desde': 'Settings imported from', 'Ubicación elegida:': 'Selected location:',
    'Proyecto vinculado:': 'Linked project:', 'Proyecto recordado:': 'Remembered project:',
    'No se pudo guardar la copia reciente:': 'Could not save the recent project copy:',
    'No se pudo actualizar el proyecto reciente:': 'Could not update the recent project:',
    'No se pudo importar': 'Could not import', 'No se pudo conservar el vínculo en este navegador:': 'The link could not be preserved in this browser:',
    'No se pudo actualizar la capa vinculada': 'Could not update the linked layer',
    'No se pudo tomar el color de esta capa.': 'Could not sample the colour from this layer.',
    'No se pudo preparar el contenido de texto.': 'Could not prepare the text content.',
    'No se encontró un objeto en esa posición.': 'No object was found at that position.',
    'La capa está vacía. Usá “Editar vectores…” para agregar formas.': 'The layer is empty. Use “Edit vectors…” to add shapes.',
    'Seleccioná una capa vectorial visible y desbloqueada para editar sus objetos directamente.': 'Select a visible, unlocked vector layer to edit its objects directly.',
    'Seleccioná una capa que no sea un grupo para agruparla.': 'Select a layer that is not a group to group it.',
    '¿Vaciar todos los objetos de esta capa vectorial?': 'Clear all objects from this vector layer?',
    'Cambiar color de relleno…': 'Change fill colour…', 'Mover la capa a dónde?': 'Move the layer where?',
    '0 · Raíz': '0 · Root', 'Capa 1': 'Layer 1', 'Máximo 8192×8192.': 'Maximum 8192×8192.',
    'Moviendo contenido · soltá para confirmar · Escape para cancelar.': 'Moving content · release to confirm · Escape to cancel.',
    'Transformación activa · arrastrá el marco o sus controles · Enter aplica · Escape cancela.': 'Transform active · drag the boundary or its handles · Enter applies · Escape cancels.',
    'La capa de origen ya no existe. Volvé a definir el origen con Alt + clic.': 'The source layer no longer exists. Set the source again with Alt + click.',
    'La capa de origen está oculta o bloqueada.': 'The source layer is hidden or locked.',
    'El límite de fotogramas visibles se alcanzó.': 'The visible frame limit has been reached.',
    'La capa está bloqueada u oculta.': 'The layer is locked or hidden.',
    'Se quitó la máscara de la vista previa. Aplicá los cambios para confirmar.': 'The mask was removed from the preview. Apply the changes to confirm.',
    'No se pudo capturar la vista original del lienzo; la edición de máscaras sigue disponible.': 'Could not capture the original canvas view; mask editing remains available.',
    'No se pudo preparar la exportación JPEG/AI.': 'Could not prepare the JPEG/AI export.',
    'No se encontró el contenedor flotante de herramientas.': 'The floating tool container was not found.',
    'No se encontró el lienzo del editor en la plantilla de PhotoMania.': 'The editor canvas was not found in the PhotoMania template.',
    'No se encontró el espacio de trabajo o la barra de herramientas.': 'The workspace or toolbar was not found.',
    'No se encontró el control de barra': 'The toolbar control was not found',
    'No se encontró el panel requerido:': 'The required panel was not found:',
    'Falta el elemento de menú': 'Missing menu item',
    'Falta el control de guías': 'Missing guide control',
    'Se borró el tramo vectorial hasta las intersecciones.': 'The vector segment was erased up to the intersections.',
    'Se creó una capa de pintura para la herramienta seleccionada.': 'A paint layer was created for the selected tool.',
    'Se creó una capa vectorial para la herramienta seleccionada.': 'A vector layer was created for the selected tool.',
    'La capa o su grupo está bloqueado.': 'The layer or its group is locked.',
    'Este filtro se aplicará a los píxeles de la capa seleccionada y se podrá deshacer.': 'This filter will be applied to the selected layer pixels and can be undone.',
    'Este filtro se aplicará directamente a los píxeles de la capa seleccionada y se podrá deshacer.': 'This filter will be applied directly to the selected layer pixels and can be undone.',
    'El archivo seleccionado no parece ser una imagen compatible.': 'The selected file does not appear to be a supported image.',
    'El navegador guardó el archivo mediante su mecanismo de descargas.': 'The browser saved the file through its download mechanism.',
    'No se pudo guardar localmente': 'Could not save locally',
    'No se pudo abrir el almacenamiento del proyecto de cómic.': 'Could not open the comic project storage.',
    'No se pudo recordar la carpeta del proyecto.': 'Could not remember the project folder.',
    'No se pudo guardar la referencia a la carpeta.': 'Could not save the folder reference.',
    'No se pudo recuperar la carpeta del proyecto.': 'Could not recover the project folder.',
    'No se pudo preparar la capa vectorial.': 'Could not prepare the vector layer.',
    'No se pudo preparar el contenido de texto.': 'Could not prepare the text content.',
    'No se pudo tomar el color de esta capa.': 'Could not sample the colour from this layer.',
    'La capa ya tiene una máscara de estilos; se abrió la existente.': 'The layer already has a style mask; the existing one was opened.',
    'La capa seleccionada no tiene máscaras. Añadí una desde el menú Nueva capa.': 'The selected layer has no masks. Add one from the New Layer menu.',
    'Activar máscara': 'Enable mask', 'Limitar a los bordes de la capa': 'Clip to layer bounds', 'Cerrar huecos': 'Close gaps',
    'Ángulo de luz': 'Light angle', 'Fusión': 'Blending', 'Capa de relleno': 'Fill layer', 'Capa de archivo': 'File layer',
    'Capa de filtro editable': 'Editable filter layer', 'Modo de fusión': 'Blend mode', 'Ilustración y cómic': 'Illustration and comics',
    'página': 'page', 'curva Bézier de píxeles': 'pixel Bezier curve', 'polígono de píxeles': 'pixel polygon',
    'polilínea de píxeles': 'pixel polyline', 'rectángulo redondeado de píxeles': 'pixel rounded rectangle',
    'espiral de píxeles': 'pixel spiral', 'estrella de píxeles': 'pixel star', 'línea': 'line', 'curva Bézier': 'Bezier curve',
    'polígono': 'polygon', 'polilínea': 'polyline', 'rectángulo': 'rectangle', 'rectángulo redondeado': 'rounded rectangle',
    'duplicar capa': 'duplicate layer', 'desbloquear capa': 'unlock layer', 'bloquear capa': 'lock layer',
    'Lápiz suave': 'Soft pencil', 'Lápiz de color': 'Coloured pencil', 'Lápiz rugoso': 'Rough pencil',
    'Lápiz azul de boceto': 'Blue sketch pencil', 'Lápiz azul rugoso': 'Rough blue pencil', 'Lápiz de gesto': 'Gesture pencil',
    'Lápiz azul de layout': 'Blue layout pencil', 'Lápiz HB · papel liso': 'HB pencil · smooth paper',
    'Marcador · papel de ilustración': 'Marker · illustration paper', 'Lápiz de color · papel': 'Coloured pencil · paper',
    'Manga · papel blanco de algodón': 'Manga · white cotton paper', 'Categoría': 'Category',
    'No se pudo leer ese archivo como imagen.': 'Could not read that file as an image.',
    'No se pudo leer el archivo como imagen.': 'Could not read the file as an image.',
    'No se pudo abrir el proyecto .nvtsphoto recibido del sistema operativo.': 'Could not open the .nvtsphoto project received from the operating system.',
    'No se pudo guardar la disposición de paneles:': 'Could not save the panel layout:',
    'No se pudo guardar el espacio de trabajo:': 'Could not save the workspace:',
    'No se pudo leer una fila de la capa.': 'Could not read a layer row.',
    'No se pudo escribir una fila movida de la capa.': 'Could not write a moved layer row.',
    'No se pudo limpiar el borde de la capa.': 'Could not clear the layer edge.',
    'Este navegador no permite elegir carpetas. Usá una versión reciente de Chrome o Edge.': 'This browser cannot select folders. Use a recent version of Chrome or Edge.',
    'Arrastrá para rasterizar una espiral dentro del área delimitada. La cantidad de vueltas se puede ajustar.': 'Drag to rasterise a spiral inside the bounded area. The number of turns can be adjusted.',
    'Arrastrá para rasterizar una estrella. Podés definir la cantidad de puntas y activar o desactivar el relleno.': 'Drag to rasterise a star. You can set the number of points and toggle the fill.',
    'Los extremos y las uniones se aplican al dibujar la línea.': 'Caps and joins are applied when the line is drawn.',
    'Tamaño (ancho x alto)': 'Size (width × height)', 'crear un documento nuevo': 'create a new document',
    'abrir otro documento': 'open another document', 'guardar': 'save', 'deshacer': 'undo', 'rehacer': 'redo', 'exportar': 'export',

    'Cómic e ilustración': 'Comics and illustration', 'Goma vectorial': 'Vector eraser', 'Mover lienzo': 'Pan canvas',
    'Elipse vectorial': 'Vector ellipse', 'Pluma vectorial': 'Vector pen', 'Estrella vectorial': 'Vector star',
    'Trazo vectorial libre': 'Freehand vector path', 'Mover elementos': 'Move elements', 'Imagen importada': 'Image imported',
    'Movimiento cancelado.': 'Movement cancelled.', 'Bote de pintura': 'Paint bucket', 'Mezcla de color': 'Color mixing',
    'Negrita cursiva': 'Bold italic', 'Corrección y borrado': 'Correction and erasing', 'Relleno y color': 'Fill and color',
    'Selección de áreas': 'Area selection', 'Cómic y guías': 'Comics and guides', 'Intercambiar colores': 'Swap colors',
    'Cerrar panel': 'Close panel', 'Integración futura': 'Future integration',
    'Separar panel en una ventana flotante': 'Detach panel into a floating window',
    'Duplicar página': 'Duplicate page', 'Mover página arriba': 'Move page up', 'Mover página abajo': 'Move page down',
    'Eliminar página': 'Delete page', 'Secuencia 1': 'Sequence 1',
    'No se pudo cargar la imagen en la capa de archivo.': 'Could not load the image into the file layer.',
    'La capa seleccionada ya no existe.': 'The selected layer no longer exists.',
    'No se puede eliminar una capa bloqueada. Desbloqueá la capa y su grupo, si corresponde.': 'A locked layer cannot be deleted. Unlock the layer and its group, if applicable.',
    'No se puede eliminar este grupo porque contiene capas bloqueadas. Desbloquealas primero.': 'This group cannot be deleted because it contains locked layers. Unlock them first.',
    'El documento debe conservar al menos una capa.': 'The document must keep at least one layer.',
    'Aplicar cambios de máscaras de capa': 'Apply layer mask changes',
    'Aplicar cambios no destructivos de capa': 'Apply non-destructive layer changes',
    'Las capas solo pueden agregarse dentro de un grupo.': 'Layers can only be added inside a group.',
    'El archivo contiene dimensiones de imagen no compatibles o demasiado grandes.': 'The file contains unsupported or oversized image dimensions.',
    'El archivo no tiene una cabecera PSD válida.': 'The file does not have a valid PSD header.',
    'Solo se admite PSD versión 1 (PSB no está soportado).': 'Only PSD version 1 is supported (PSB is not supported).',
    'La importación PSD actual requiere 8 bits por canal.': 'The current PSD importer requires 8 bits per channel.',
    'La importación PSD actual admite RGB y escala de grises.': 'The current PSD importer supports RGB and grayscale.',
    'El archivo está incompleto o dañado.': 'The file is incomplete or damaged.',
    'No se pudo descomprimir la composición ZIP del PSD.': 'Could not decompress the PSD ZIP composite.',
    'El KRA no incluye mergedimage.png ni preview.png para importar una composición.': 'The KRA does not include mergedimage.png or preview.png for composite import.',
    'El AI PDF-compatible no contiene un objeto de imagen.': 'The PDF-compatible AI file does not contain an image object.',
    'El AI PDF-compatible no contiene el flujo de imagen.': 'The PDF-compatible AI file does not contain an image stream.',
    'Versión de formato inválida': 'Invalid file format version', 'Estructura de capa inválida en el manifiesto': 'Invalid layer structure in the manifest',
    'No es un archivo .nvtsphoto': 'This is not an .nvtsphoto file', 'Metadatos de documento inválidos': 'Invalid document metadata',
    'Dimensiones de documento inválidas': 'Invalid document dimensions', 'Lista de capas inválida en el manifiesto': 'Invalid layer list in the manifest',
    'No se pudo abrir el almacenamiento local.': 'Could not open local storage.',
    'El almacenamiento local está bloqueado por otra pestaña.': 'Local storage is locked by another tab.',
    'Falló una operación de almacenamiento local.': 'A local storage operation failed.',
    'Se canceló la operación de almacenamiento local.': 'The local storage operation was cancelled.',
    'No hay un adaptador compatible para este formato de archivo.': 'There is no compatible adapter for this file format.',
    'Manga Aizōban configurable': 'Configurable Aizōban manga', 'Manga Bunkoban': 'Bunkoban manga',
    'Álbum europeo ampliado': 'Expanded European album', 'Cómic europeo': 'European comic', 'Cómic USA': 'US comic',
    'Novela gráfica': 'Graphic novel', 'Manga Kanzenban A5': 'Kanzenban manga A5', 'Manga de revista B5': 'Magazine manga B5',
    'Manhwa impreso A5': 'Printed manhwa A5', 'Manhwa / Webtoon': 'Manhwa / webtoon', 'Manga Shinchōban': 'Shinchōban manga',
    'Manga Sōshūhen recopilatorio': 'Sōshūhen manga collection',

});


const PHOTOMANIA_EN_REMAINDER = Object.freeze({
    'Plantillas de documento': 'Document templates',
    'Cómic e ilustración': 'Comics and illustration',
    'Cómic USA': 'US comic',
    'Doujinshi B5': 'B5 doujinshi',
    'Manga': 'Manga',
    'Manga Tankōbon B6': 'B6 tankōbon manga',
    'Webtoon vertical': 'Vertical webtoon',
    'Manga Wideban': 'Wideban manga',
    'Guardar como': 'Save as',
    'Deshacer Pincel': 'Undo Brush',
    'Escala de grises': 'Grayscale',
    'Radio de esquina': 'Corner radius',
    'No disponible': 'Unavailable',
    'Todas': 'All',
    'Abrir preferencias': 'Open preferences',
    'Volver al inicio': 'Back to home',
    'No se pudo iniciar PhotoMania': 'Could not start PhotoMania',
    'No existe un subsistema equivalente.': 'There is no equivalent subsystem.',
    'No se pudieron limpiar los recientes anteriores:': 'Could not clear previous recent projects:',
    'No se pudieron borrar los proyectos recientes:': 'Could not delete recent projects:',
    'Se canceló el Tampón de clonar para proteger la memoria (límite de 64 MiB por trazo en la misma capa). Elegí otra capa como destino o hacé trazos más cortos.': 'The Clone Stamp was cancelled to protect memory (64 MiB limit per stroke on the same layer). Choose another destination layer or use shorter strokes.',
    'No se encontraron comandos.': 'No commands were found.',
    'No hay acciones de plugins': 'No plugin actions',
    'No hay plugins instalados en este navegador.': 'No plugins are installed in this browser.',
    'Plantillas de documento': 'Document templates',
    'Mi cómic': 'My comic',
    'Cómic': 'Comic',
    'Imágenes': 'Images',
    'Lápiz': 'Pencil',
    'Decoración': 'Decoration',
    'Grano de lienzo': 'Canvas grain',
    'Plumilla de mapa': 'Mapping pen',
    'Acuarela con borde': 'Edge-textured watercolour',
    'Tramado de puntos': 'Dot halftone',
    'Borde de encaje': 'Lace edge',
    'Fibra de papel': 'Paper fibre',
    'Trama de papel': 'Paper texture',
    'Polvo de tiza': 'Chalk dust',
    'Pastel · papel de grano': 'Pastel · textured paper',
    'Manga · portaminas de layout': 'Manga · layout mechanical pencil',
    'Arrastrá una imagen o': 'Drag an image or',
    'seleccioná un archivo': 'select a file',
    'Elegí una plantilla para empezar': 'Choose a template to get started',
    '¿Cómo querés abrir este archivo?': 'How would you like to open this file?',
    'Se conservarán los nombres, el orden, la visibilidad, la opacidad y los modos de mezcla compatibles.': 'Compatible layer names, order, visibility, opacity and blending modes will be preserved.',
    'Abrir aplanado': 'Open flattened',
    'Conservar capas': 'Keep layers',
    'Grupo de capas': 'Layer group',
    'PSD colocado como una capa rasterizada; para conservar sus capas usá Archivo > Abrir.': 'The PSD was placed as a raster layer. To preserve its layers, use File > Open.',
    'KRA colocado como una capa rasterizada; para conservar sus capas usá Archivo > Abrir.': 'The KRA was placed as a raster layer. To preserve its layers, use File > Open.',
    'AI colocado como una capa rasterizada desde su página PDF compatible o vista previa.': 'The AI was placed as a raster layer from its PDF-compatible page or preview.',
    'Archivos de imagen': 'Image files',
    'El archivo AI supera el límite de importación de 200 MiB.': 'The AI file exceeds the 200 MiB import limit.',
    'No se pudo renderizar el PDF compatible del AI:': 'Could not render the AI PDF-compatible content:',
    'No se pudo preparar la vista previa del AI.': 'Could not prepare the AI preview.',
    'No se encontró el vínculo en este navegador. Usá «Vincular / reemplazar archivo fuente…» para volver a vincularlo. La imagen guardada en el proyecto sigue disponible.': 'The link was not found in this browser. Use “Link / replace source file…” to link it again. The image saved in the project is still available.',
    'No se pudo preparar la copia reciente:': 'Could not prepare the recent-project copy:',
    'Arrastrá un elemento en la capa seleccionada para moverlo. Funciona con capas de píxeles, texto y objetos vectoriales.': 'Drag an item on the selected layer to move it. Works with pixel layers, text layers and vector objects.',
    'Hacé clic en el lienzo para tomar un color.': 'Click the canvas to sample a colour.',
    'Arrastrá para crear una selección. La selección limita los trazos rasterizados y el relleno hasta que la borres.': 'Drag to create a selection. The selection constrains raster strokes and fills until you clear it.',
    'Hacé clic en el lienzo o presioná Shift + X para quitar la selección activa.': 'Click the canvas or press Shift + X to clear the active selection.',
    'Seleccioná un objeto vectorial; arrastralo para moverlo o usá el control de la esquina inferior derecha para cambiar su tamaño.': 'Select a vector object; drag it to move it or use the bottom-right handle to resize it.',
    'Arrastrá el lienzo para desplazarte. Usá − / + o la rueda con Ctrl para cambiar el zoom.': 'Drag the canvas to pan. Use − / + or the mouse wheel with Ctrl to change the zoom.',
    'Los nodos deben ser una lista JSON de puntos con coordenadas x e y.': 'Nodes must be a JSON list of points with x and y coordinates.',
    'Se restauró la configuración predeterminada del espacio de trabajo seleccionado. Los demás espacios no se modificaron.': 'The selected workspace was restored to its defaults. Other workspaces were not changed.',
    'Arrastrá para crear una elipse vectorial. El relleno y las propiedades del contorno se pueden cambiar después desde el editor vectorial.': 'Drag to create a vector ellipse. You can change the fill and stroke properties later in the vector editor.',
    'Arrastrá desde el punto inicial hasta el final. La línea mantiene coordenadas vectoriales y se puede redimensionar sin rasterizar su modelo.': 'Drag from the start point to the end point. The line retains vector coordinates and can be resized without rasterizing its model.',
    'Arrastrá para crear una curva Bézier simple con nodos de inicio y fin y manejadores editables en el editor vectorial.': 'Drag to create a simple Bézier curve with start and end nodes and handles that can be edited in the vector editor.',
    'Arrastrá para crear un polígono triangular inicial con nodos editables. Podés modificar sus puntos desde el editor vectorial.': 'Drag to create an initial triangular polygon with editable nodes. You can modify its points in the vector editor.',
    'Arrastrá para construir una ruta vectorial formada por segmentos rectos. Los nodos y el orden de los segmentos se pueden editar posteriormente.': 'Drag to build a vector path made of straight segments. You can edit its nodes and segment order later.',
    'Arrastrá sobre una capa vectorial para crear un rectángulo editable. Podés ajustar el relleno, los extremos y las uniones del trazo.': 'Drag on a vector layer to create an editable rectangle. You can adjust its fill, stroke caps and joins.',
    'Arrastrá para crear un rectángulo con esquinas redondeadas editable. Ajustá el radio desde el editor vectorial.': 'Drag to create an editable rounded rectangle. Adjust its radius in the vector editor.',
    'Arrastrá para definir el tamaño de la espiral vectorial. Podés moverla, redimensionarla y cambiar su trazo desde el editor vectorial.': 'Drag to set the size of the vector spiral. You can move it, resize it and change its stroke in the vector editor.',
    'Arrastrá para crear una estrella vectorial editable. El número de puntas se puede ajustar desde el editor vectorial.': 'Drag to create an editable vector star. You can adjust the number of points in the vector editor.',
    'Cambios guardados localmente; falta permiso para actualizar comicConfig.json en disco.': 'Changes saved locally; permission is still required to update comicConfig.json on disk.',
    'Error guardando comicConfig.json': 'Error saving comicConfig.json',
    'No se pudo actualizar comicConfig.json en disco:': 'Could not update comicConfig.json on disk:',
    'Descargando copia de comicConfig.json': 'Downloading a copy of comicConfig.json',
    'No hay un trazo vectorial bajo el cursor.': 'There is no vector stroke under the cursor.',
    'No hay un trazo vectorial debajo del cursor.': 'There is no vector stroke beneath the cursor.',
    'JPEG aplana la transparencia sobre blanco. La calidad se ajusta con el control inferior.': 'JPEG flattens transparency against white. Adjust quality with the control below.',
    'GIF exporta una imagen estática de 256 colores. La animación requiere celdas por fotograma en la línea de tiempo.': 'GIF exports a static 256-colour image. Animation requires per-frame cels in the timeline.',
    'El SVG incluye la composición completa como una imagen PNG incrustada; no convierte las capas rasterizadas en trazados vectoriales.': 'SVG embeds the full composite as a PNG image; it does not convert raster layers into vector paths.',
    'AI genera un archivo PDF-compatible que Illustrator puede abrir. La composición se incrusta aplanada, sin capas ni trazados editables.': 'AI creates a PDF-compatible file that Illustrator can open. The composite is embedded flattened, without editable layers or paths.',
    'La exportación KRA nativa todavía no está implementada. La importación KRA usa la imagen compuesta del archivo.': 'Native KRA export is not implemented yet. KRA import uses the file’s merged image.',
    'vaciar el historial': 'clear the history',
    'Se crearon': 'Created',
    'No se pudo capturar la textura del lienzo para la vista previa:': 'Could not capture the canvas texture for the preview:',
    'No se pudo capturar la vista original del lienzo:': 'Could not capture the original canvas view:',
    'El motor Wasm no expone HEAPU8. Recompílalo con -s EXPORTED_RUNTIME_METHODS=HEAPU8.': 'The Wasm engine does not expose HEAPU8. Rebuild it with -s EXPORTED_RUNTIME_METHODS=HEAPU8.',
    'El motor rechazó la escritura del tile': 'The engine rejected the tile write',
    'No se pudo abrir la acción (¿ya hay una abierta o la capa no existe?)': 'Could not open the action (is one already open, or does the layer not exist?)',
    'No hay subsistema equivalente.': 'There is no equivalent subsystem.',
    'Datos variables no forman parte del alcance actual.': 'Variable data is outside the current scope.',
    'No se pudo iniciar PhotoMania': 'Could not start PhotoMania',
    'No se pudo iniciar NVTS PhotoMania:': 'Could not start NVTS PhotoMania:',
});

function lookupTranslation(dictionary, source) {
    if (Object.prototype.hasOwnProperty.call(dictionary, source)) return dictionary[source];
    const normalized = source.toLocaleLowerCase();
    const key = Object.keys(dictionary).find((candidate) => candidate.toLocaleLowerCase() === normalized);
    if (!key) return undefined;
    const translated = dictionary[key];
    if (source === normalized && translated) return translated[0].toLocaleLowerCase() + translated.slice(1);
    return translated;
}

function translatePhotoManiaDynamic(value, locale) {
    if (!locale.startsWith('en')) return null;
    let match = value.match(/^Fotograma (\d+)(?: · (\d+) FPS)?$/);
    if (match) return `Frame ${match[1]}${match[2] ? ` · ${match[2]} FPS` : ''}`;
    match = value.match(/^Crear fotograma (\d+)$/);
    if (match) return `Create frame ${match[1]}`;
    match = value.match(/^Editar fotograma (\d+)$/);
    if (match) return `Edit frame ${match[1]}`;
    match = value.match(/^Página (\d+)$/);
    if (match) return `Page ${match[1]}`;
    match = value.match(/^Dibujo de viñeta (\d+)$/);
    if (match) return `Comic panel drawing ${match[1]}`;
    match = value.match(/^Selección activa · ([\d,.]+) píxeles$/);
    if (match) return `Active selection · ${match[1]} pixels`;
    match = value.match(/^Relleno aplicado · ([\d,.]+) píxeles$/);
    if (match) return `Fill applied · ${match[1]} pixels`;
    match = value.match(/^Se crearon (\d+) líneas vectoriales\.$/);
    if (match) return `${match[1]} vector lines created.`;
    match = value.match(/^Se crearon (\d+) (?:formas|objetos) vectoriales\.$/);
    if (match) return `${match[1]} vector objects created.`;
    match = value.match(/^Fotograma (\d+) · (\d+) FPS · (\d+) celdas$/);
    if (match) return `Frame ${match[1]} · ${match[2]} FPS · ${match[3]} cels`;
    match = value.match(/^Límite de (\d+) fotogramas visibles alcanzado\.$/);
    if (match) return `The limit of ${match[1]} visible frames has been reached.`;
    match = value.match(/^Eliminar capa\. (.+)$/);
    if (match) return `Delete layer. ${match[1]}`;
    match = value.match(/^Modo de fusión \((.+)\)$/);
    if (match) return `Blend mode (${match[1]})`;
    match = value.match(/^Espacio de trabajo «(.+)» seleccionado\. Se aplicará al abrir un documento\.$/);
    if (match) return `Workspace “${match[1]}” selected. It will be applied when a document is opened.`;
    match = value.match(/^Fotograma (\d+) · (\d+) FPS · (\d+) celdas$/);
    if (match) return `Frame ${match[1]} · ${match[2]} FPS · ${match[3]} cels`;
    match = value.match(/^Se seleccionó «(.+)» para editar sus objetos\.$/);
    if (match) return `“${match[1]}” selected for object editing.`;
    match = value.match(/^«(.+)» se agrupó en «(.+)»\.$/);
    if (match) return `“${match[1]}” was grouped into “${match[2]}”.`;
    match = value.match(/^Filtro: (.+)$/);
    if (match) return `Filter: ${match[1]}`;
    match = value.match(/^Editar máscara de (.+) de (.+)$/);
    if (match) return `Edit ${match[1]} mask on ${match[2]}`;
    match = value.match(/^Se añadió máscara de (.+)\.$/);
    if (match) return `Added ${match[1]} mask.`;
    match = value.match(/^Límite de (\d+) fotogramas visibles alcanzado\.$/);
    if (match) return `The limit of ${match[1]} visible frames has been reached.`;
    match = value.match(/^Crear fotograma (\d+)$/);
    if (match) return `Create frame ${match[1]}`;
    match = value.match(/^Editar fotograma (\d+)$/);
    if (match) return `Edit frame ${match[1]}`;
    match = value.match(/^Dibujo de viñeta (\d+)$/);
    if (match) return `Comic panel drawing ${match[1]}`;
    match = value.match(/^Se crearon (\d+) líneas vectoriales\.$/);
    if (match) return `${match[1]} vector lines created.`;
    match = value.match(/^Seleccioná una capa de pintura visible y desbloqueada para ajustar el brillo\.$/);
    if (match) return 'Select a visible, unlocked paint layer to adjust brightness.';
    match = value.match(/^Formato de exportación no compatible: (.+)$/);
    if (match) return `Unsupported export format: ${match[1]}`;
    match = value.match(/^Se añadió máscara de (.+)\.$/);
    if (match) return `Added ${match[1]} mask.`;
    match = value.match(/^Activar máscara de (.+)$/);
    if (match) return `Enable ${match[1]} mask`;
    match = value.match(/^Máscara de (.+) · (.+)$/);
    if (match) return `${match[1]} mask · ${match[2]}`;
    match = value.match(/^Máscara de (.+)$/);
    if (match) return `${match[1]} mask`;
    match = value.match(/^Página (\d+)$/);
    if (match) return `Page ${match[1]}`;
    match = value.match(/^Vas a ejecutar código JavaScript de «(.+)»\. Solo instalá plugins de fuentes confiables\. ¿Continuar\?$/);
    if (match) return `You are about to run JavaScript code from “${match[1]}”. Only install plugins from trusted sources. Continue?`;
    match = value.match(/^Ubicación elegida: (.+)$/);
    if (match) return `Selected location: ${match[1]}`;
    match = value.match(/^Proyecto vinculado: (.+)$/);
    if (match) return `Linked project: ${match[1]}`;
    match = value.match(/^Proyecto recordado: (.+)$/);
    if (match) return `Remembered project: ${match[1]}`;
    match = value.match(/^Imagen reemplazada \(sin vínculo externo\): (.+)$/);
    if (match) return `Image replaced (without external link): ${match[1]}`;
    match = value.match(/^Capa de archivo importada: (.+)$/);
    if (match) return `File layer imported: ${match[1]}`;
    match = value.match(/^Imagen importada como capa\.$/);
    if (match) return 'Image imported as a layer.';
    match = value.match(/^\$\{successful\} imágenes importadas como capas\.$/);
    if (match) return 'Images imported as layers.';
    match = value.match(/^Página «(.+)» cargada desde (.+)\. Configurá una carpeta de proyecto para guardarla allí\.$/);
    if (match) return `Page “${match[1]}” loaded from ${match[2]}. Set a project folder to save it there.`;
    match = value.match(/^Página «(.+)» copiada a (.+)\. Guardar actualizará esa copia\.$/);
    if (match) return `Page “${match[1]}” copied to ${match[2]}. Saving will update that copy.`;
    match = value.match(/^Lienzo creado para «(.+)»\. Guardar escribirá directamente en (.+)\.$/);
    if (match) return `Canvas created for “${match[1]}”. Saving will write directly to ${match[2]}.`;
    match = value.match(/^No se pudo importar «(.+)»:$/);
    if (match) return `Could not import “${match[1]}”:`;
    match = value.match(/^No se pudo actualizar la capa vinculada «(.+)»:$/);
    if (match) return `Could not update the linked layer “${match[1]}”:`;
    match = value.match(/^Vínculo externo actualizado: (.+)$/);
    if (match) return `External link updated: ${match[1]}`;
    match = value.match(/^Se borró el contenido de «(.+)»\.$/);
    if (match) return `Contents of “${match[1]}” cleared.`;
    match = value.match(/^Se movió «(.+)» sin crear una máscara de transformación\.$/);
    if (match) return `Moved “${match[1]}” without creating a transform mask.`;
    match = value.match(/^Transformación aplicada a «(.+)»\.$/);
    if (match) return `Transform applied to “${match[1]}”.`;
    match = value.match(/^Transformar capa «(.+)»$/);
    if (match) return `Transform layer “${match[1]}”`;
    match = value.match(/^¿Eliminar «(.+)» de la configuración\? No se borrará ningún archivo del disco\.$/);
    if (match) return `Remove “${match[1]}” from the configuration? No files on disk will be deleted.`;
    match = value.match(/^¿Ya existe «(.+)» en la carpeta elegida\. ¿Querés reemplazarlo\?$/);
    if (match) return `“${match[1]}” already exists in the selected folder. Replace it?`;
    return null;
}

export function translatePhrase(source, locale = DEFAULT_LOCALE, namespace = 'common') {
    const value = String(source ?? '');
    if (!value) return value;
    const trimmed = value.trim();
    let translated = trimmed;
    if (namespace === 'photomania') {
        if (SUPPORTED_LOCALES.includes(locale) && locale.startsWith('en')) {
            translated = lookupTranslation(PHOTOMANIA_EN, trimmed) ?? lookupTranslation(PHOTOMANIA_EN_EXTRA, trimmed) ?? lookupTranslation(PHOTOMANIA_EN_DETAIL, trimmed) ?? lookupTranslation(PHOTOMANIA_EN_INTERFACE, trimmed) ?? lookupTranslation(PHOTOMANIA_EN_REMAINDER, trimmed) ?? translatePhotoManiaDynamic(trimmed, locale) ?? trimmed;
            if (locale === 'en-GB') translated = britishEnglish(translated);
            else translated = americanEnglish(translated);
        } else {
            translated = lookupTranslation(PHOTOMANIA_ES, trimmed) ?? lookupTranslation(PHOTOMANIA_ES_EXTRA, trimmed) ?? trimmed;
            if (SUPPORTED_LOCALES.includes(locale)) translated = regionalizeSpanish(translated, locale);
        }
    } else {
        const key = Object.entries(SHELL_MESSAGES).find(([, messages]) => messages['en-US'] === trimmed || messages['es-AR'] === trimmed)?.[0];
        if (key) translated = translateMessage(key, locale);
        else if (locale.startsWith('en')) {
            translated = lookupTranslation(PHOTOMANIA_EN, trimmed) ?? lookupTranslation(PHOTOMANIA_EN_EXTRA, trimmed) ?? lookupTranslation(PHOTOMANIA_EN_DETAIL, trimmed) ?? lookupTranslation(PHOTOMANIA_EN_INTERFACE, trimmed) ?? lookupTranslation(PHOTOMANIA_EN_REMAINDER, trimmed) ?? translatePhotoManiaDynamic(trimmed, locale) ?? trimmed;
            if (locale === 'en-GB') translated = britishEnglish(translated);
            else translated = americanEnglish(translated);
        } else {
            translated = lookupTranslation(PHOTOMANIA_ES, trimmed) ?? lookupTranslation(PHOTOMANIA_ES_EXTRA, trimmed) ?? regionalizeSpanish(trimmed, locale);
        }
    }
    return value.startsWith(' ') ? ` ${translated}${value.endsWith(' ') ? ' ' : ''}` : `${translated}${value.endsWith(' ') ? ' ' : ''}`;
}
