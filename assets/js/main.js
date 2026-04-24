const COURSE_MODULES = [
    {
        id: 'modulo1',
        number: '01',
        title: 'Introdução',
        modulePath: 'modulos/modulo1/index.html',
        lessons: [
            { id: '1-1', title: 'Aula 1.1: O que é o Microsoft Word', path: 'modulos/modulo1/aula1-1.html' },
            { id: '1-2', title: 'Aula 1.2: Para que serve', path: 'modulos/modulo1/aula1-2.html' },
            { id: '1-3', title: 'Aula 1.3: Interface básica', path: 'modulos/modulo1/aula1-3.html' }
        ]
    },
    {
        id: 'modulo2',
        number: '02',
        title: 'Primeiros Passos',
        modulePath: 'modulos/modulo2/index.html',
        lessons: [
            { id: '2-1', title: 'Aula 2.1: Criar, abrir e salvar', path: 'modulos/modulo2/aula2-1.html' },
            { id: '2-2', title: 'Aula 2.2: Salvar vs Salvar Como', path: 'modulos/modulo2/aula2-2.html' },
            { id: '2-3', title: 'Aula 2.3: Formatos de arquivo', path: 'modulos/modulo2/aula2-3.html' }
        ]
    },
    {
        id: 'modulo3',
        number: '03',
        title: 'Edição de Texto',
        modulePath: 'modulos/modulo3/index.html',
        lessons: [
            { id: '3-1', title: 'Aula 3.1: Digitação básica', path: 'modulos/modulo3/aula3-1.html' },
            { id: '3-2', title: 'Aula 3.2: Seleção de texto', path: 'modulos/modulo3/aula3-2.html' },
            { id: '3-3', title: 'Aula 3.3: Copiar, colar e recortar', path: 'modulos/modulo3/aula3-3.html' },
            { id: '3-4', title: 'Aula 3.4: Desfazer e refazer', path: 'modulos/modulo3/aula3-4.html' }
        ]
    },
    {
        id: 'modulo4',
        number: '04',
        title: 'Formatação',
        modulePath: 'modulos/modulo4/index.html',
        lessons: [
            { id: '4-1', title: 'Aula 4.1: Fonte, tamanho e cor', path: 'modulos/modulo4/aula4-1.html' },
            { id: '4-2', title: 'Aula 4.2: Negrito, itálico e sublinhado', path: 'modulos/modulo4/aula4-2.html' },
            { id: '4-3', title: 'Aula 4.3: Alinhamento', path: 'modulos/modulo4/aula4-3.html' },
            { id: '4-4', title: 'Aula 4.4: Espaçamento entre linhas', path: 'modulos/modulo4/aula4-4.html' }
        ]
    },
    {
        id: 'modulo5',
        number: '05',
        title: 'Parágrafos e Listas',
        modulePath: 'modulos/modulo5/index.html',
        lessons: [
            { id: '5-1', title: 'Aula 5.1: Recuo de parágrafo', path: 'modulos/modulo5/aula5-1.html' },
            { id: '5-2', title: 'Aula 5.2: Listas com marcadores', path: 'modulos/modulo5/aula5-2.html' },
            { id: '5-3', title: 'Aula 5.3: Listas numeradas', path: 'modulos/modulo5/aula5-3.html' }
        ]
    },
    {
        id: 'modulo6',
        number: '06',
        title: 'Inserção de Elementos',
        modulePath: 'modulos/modulo6/index.html',
        lessons: [
            { id: '6-1', title: 'Aula 6.1: Imagens', path: 'modulos/modulo6/aula6-1.html' },
            { id: '6-2', title: 'Aula 6.2: Tabelas', path: 'modulos/modulo6/aula6-2.html' },
            { id: '6-3', title: 'Aula 6.3: Formas', path: 'modulos/modulo6/aula6-3.html' },
            { id: '6-4', title: 'Aula 6.4: Links', path: 'modulos/modulo6/aula6-4.html' }
        ]
    },
    {
        id: 'modulo7',
        number: '07',
        title: 'Layout de Página',
        modulePath: 'modulos/modulo7/index.html',
        lessons: [
            { id: '7-1', title: 'Aula 7.1: Margens', path: 'modulos/modulo7/aula7-1.html' },
            { id: '7-2', title: 'Aula 7.2: Orientação', path: 'modulos/modulo7/aula7-2.html' },
            { id: '7-3', title: 'Aula 7.3: Quebra de página', path: 'modulos/modulo7/aula7-3.html' }
        ]
    },
    {
        id: 'modulo8',
        number: '08',
        title: 'Revisão e Ortografia',
        modulePath: 'modulos/modulo8/index.html',
        lessons: [
            { id: '8-1', title: 'Aula 8.1: Verificação ortográfica', path: 'modulos/modulo8/aula8-1.html' },
            { id: '8-2', title: 'Aula 8.2: Comentários', path: 'modulos/modulo8/aula8-2.html' },
            { id: '8-3', title: 'Aula 8.3: Controle de alterações', path: 'modulos/modulo8/aula8-3.html' }
        ]
    },
    {
        id: 'modulo9',
        number: '09',
        title: 'Exportação e Impressão',
        modulePath: 'modulos/modulo9/index.html',
        lessons: [
            { id: '9-1', title: 'Aula 9.1: Salvar em PDF', path: 'modulos/modulo9/aula9-1.html' },
            { id: '9-2', title: 'Aula 9.2: Configuração de impressão', path: 'modulos/modulo9/aula9-2.html' }
        ]
    }
];

const TOTAL_LESSONS = COURSE_MODULES.reduce((total, module) => total + module.lessons.length, 0);
const MOBILE_BREAKPOINT = 900;
const PROGRESS_STORAGE_KEY = 'completedLessons';
const PROGRESS_RESET_VERSION_KEY = 'curso-word-progress-reset-version';
const DEFAULT_PROGRESS_CONFIG = {
    loaded: false,
    resetVersion: 1,
    completedLessons: []
};
const ALL_LESSON_IDS = COURSE_MODULES.flatMap(module => module.lessons.map(lesson => lesson.id));

let progressConfigPromise = null;

document.addEventListener('DOMContentLoaded', async function() {
    document.body.classList.add('course-app');

    await initializeProgressState();
    decoratePage();
    ensureHeaderStructure();
    loadSidebar();
    loadProgressBar();
    setupSidebarInteractions();
    updateProgress();
});

window.COURSE_MODULES = COURSE_MODULES;
window.updateProgress = updateProgress;
window.courseProgressStore = {
    initializeProgressState,
    getCompletedLessons,
    setCompletedLessons,
    addCompletedLesson,
    loadProgressConfig
};

function getCourseBasePath() {
    const mainScript = document.querySelector('script[src*="assets/js/main.js"]');

    if (!mainScript) {
        return '';
    }

    const scriptSrc = mainScript.getAttribute('src') || '';
    return scriptSrc.replace(/assets\/js\/main\.js(?:\?.*)?$/, '');
}

function sanitizeCompletedLessons(lessonIds) {
    if (!Array.isArray(lessonIds)) {
        return [];
    }

    return [...new Set(
        lessonIds.filter(lessonId => ALL_LESSON_IDS.includes(String(lessonId)))
            .map(lessonId => String(lessonId))
    )];
}

function readStoredCompletedLessons() {
    try {
        return sanitizeCompletedLessons(JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY)) || []);
    } catch (error) {
        return [];
    }
}

function writeStoredCompletedLessons(lessonIds) {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(sanitizeCompletedLessons(lessonIds)));
}

async function loadProgressConfig() {
    if (!progressConfigPromise) {
        progressConfigPromise = (async function() {
            try {
                const response = await fetch(`${getCourseBasePath()}data/progresso-curso.json`, {
                    cache: 'no-store'
                });

                if (!response.ok) {
                    throw new Error(`Falha ao carregar progresso: ${response.status}`);
                }

                const config = await response.json();

                return {
                    loaded: true,
                    resetVersion: Number.isFinite(Number(config.resetVersion))
                        ? Number(config.resetVersion)
                        : DEFAULT_PROGRESS_CONFIG.resetVersion,
                    completedLessons: sanitizeCompletedLessons(config.completedLessons)
                };
            } catch (error) {
                console.warn('Nao foi possivel carregar data/progresso-curso.json. O progresso local sera mantido.', error);
                return { ...DEFAULT_PROGRESS_CONFIG };
            }
        })();
    }

    return progressConfigPromise;
}

async function initializeProgressState() {
    const config = await loadProgressConfig();

    if (!config.loaded) {
        return readStoredCompletedLessons();
    }

    const storedResetVersion = localStorage.getItem(PROGRESS_RESET_VERSION_KEY);
    const currentResetVersion = String(config.resetVersion);

    if (storedResetVersion !== currentResetVersion) {
        writeStoredCompletedLessons(config.completedLessons);
        localStorage.setItem(PROGRESS_RESET_VERSION_KEY, currentResetVersion);
    }

    return readStoredCompletedLessons();
}

function normalizePath(path) {
    const normalized = String(path || '')
        .replace(/\\/g, '/')
        .replace(/index\.html$/, '')
        .replace(/\/+$/, '');

    return normalized || '/';
}

function resolveCoursePath(path) {
    return normalizePath(new URL(`${getCourseBasePath()}${path}`, window.location.href).pathname);
}

function getCurrentPath() {
    return normalizePath(window.location.pathname);
}

function isMobileViewport() {
    return window.innerWidth <= MOBILE_BREAKPOINT;
}

function getCompletedLessons() {
    return readStoredCompletedLessons();
}

function setCompletedLessons(lessonIds) {
    writeStoredCompletedLessons(lessonIds);
    return getCompletedLessons();
}

function addCompletedLesson(lessonId) {
    const normalizedLessonId = String(lessonId);

    if (!ALL_LESSON_IDS.includes(normalizedLessonId)) {
        return getCompletedLessons();
    }

    const completedLessons = getCompletedLessons();

    if (!completedLessons.includes(normalizedLessonId)) {
        completedLessons.push(normalizedLessonId);
        writeStoredCompletedLessons(completedLessons);
    }

    return getCompletedLessons();
}

function getActivePage() {
    const currentPath = getCurrentPath();

    for (const module of COURSE_MODULES) {
        if (resolveCoursePath(module.modulePath) === currentPath) {
            return { module, lesson: null };
        }

        const activeLesson = module.lessons.find(lesson => resolveCoursePath(lesson.path) === currentPath);
        if (activeLesson) {
            return { module, lesson: activeLesson };
        }
    }

    return { module: null, lesson: null };
}

function ensureHeaderStructure() {
    const header = document.querySelector('header');

    if (!header) {
        return;
    }

    let headerContent = header.querySelector('.header-content');

    if (!headerContent) {
        headerContent = document.createElement('div');
        headerContent.className = 'header-content';

        while (header.firstChild) {
            headerContent.appendChild(header.firstChild);
        }

        header.appendChild(headerContent);
    }

    let toggleButton = header.querySelector('[data-sidebar-toggle]')
        || header.querySelector('#hamburger-btn')
        || header.querySelector('.hamburger');

    if (!toggleButton) {
        toggleButton = document.createElement('button');
        toggleButton.type = 'button';
        toggleButton.className = 'hamburger layout-toggle';
        toggleButton.id = 'hamburger-btn';
        toggleButton.setAttribute('data-sidebar-toggle', 'true');
        toggleButton.setAttribute('aria-label', 'Alternar menu lateral');
        toggleButton.innerHTML = '<span></span><span></span><span></span>';
        headerContent.prepend(toggleButton);
    } else {
        toggleButton.classList.add('layout-toggle');
        toggleButton.setAttribute('data-sidebar-toggle', 'true');
        toggleButton.setAttribute('aria-label', 'Alternar menu lateral');
    }

    const heading = headerContent.querySelector('h1');

    if (heading && !heading.parentElement.classList.contains('header-title-group')) {
        const titleGroup = document.createElement('div');
        titleGroup.className = 'header-title-group';

        const subtitle = document.createElement('p');
        subtitle.className = 'header-subtitle';
        subtitle.textContent = document.body.classList.contains('is-homepage')
            ? 'Aprenda com aulas curtas, práticas e organizadas.'
            : 'Navegação rápida, foco no conteúdo e progresso visível.';

        heading.parentNode.insertBefore(titleGroup, heading);
        titleGroup.appendChild(heading);
        titleGroup.appendChild(subtitle);
    }
}

function decoratePage() {
    const body = document.body;
    const sidebar = document.getElementById('sidebar');
    const activePage = getActivePage();
    const homePath = resolveCoursePath('index.html');

    body.classList.toggle('has-sidebar', Boolean(sidebar));
    body.classList.toggle('is-homepage', getCurrentPath() === homePath);
    body.classList.toggle('is-module-overview', Boolean(activePage.module && !activePage.lesson));
    body.classList.toggle('is-lesson-page', Boolean(activePage.lesson));

    if (body.classList.contains('is-module-overview')) {
        const lessonList = document.querySelector('.lesson-content > ul');
        if (lessonList) {
            lessonList.classList.add('lesson-links-grid');
        }
    }

    if (!body.querySelector('.sidebar-backdrop') && sidebar) {
        const backdrop = document.createElement('button');
        backdrop.type = 'button';
        backdrop.className = 'sidebar-backdrop';
        backdrop.setAttribute('aria-label', 'Fechar menu lateral');
        document.body.appendChild(backdrop);
    }

    const storedPreference = localStorage.getItem('curso-word-sidebar-collapsed') === 'true';
    document.body.classList.toggle('sidebar-collapsed', storedPreference && !isMobileViewport());
}

function buildSidebarMarkup() {
    const basePath = getCourseBasePath();
    const activePage = getActivePage();
    const completedLessons = getCompletedLessons();
    const completedCount = completedLessons.length;

    return `
        <div class="sidebar-shell">
            <div class="sidebar-header">
                <a class="sidebar-brand" href="${basePath}index.html" aria-label="Página inicial do curso">
                    <span class="sidebar-brand-mark">W</span>
                    <span class="sidebar-brand-copy">
                        <strong>Curso de Word</strong>
                        <span>Visual moderno, aulas objetivas</span>
                    </span>
                </a>
                <button type="button" class="sidebar-toggle-button" data-sidebar-toggle="true" aria-label="Recolher menu lateral">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>

            <section class="sidebar-progress-card" aria-label="Progresso do curso">
                <p class="sidebar-progress-label">Progresso geral</p>
                <strong class="sidebar-progress-value" id="sidebar-progress-value">${completedCount}/${TOTAL_LESSONS}</strong>
                <div class="sidebar-progress-track">
                    <span class="sidebar-progress-fill" id="sidebar-progress-fill" style="width: ${Math.round((completedCount / TOTAL_LESSONS) * 100)}%"></span>
                </div>
                <p class="sidebar-progress-copy" id="sidebar-progress-copy">${Math.round((completedCount / TOTAL_LESSONS) * 100)}% concluído</p>
            </section>

            <ul class="module-list">
                ${COURSE_MODULES.map(module => {
                    const moduleIsActive = activePage.module && activePage.module.id === module.id;
                    const moduleExpanded = moduleIsActive || (!activePage.module && module.id === COURSE_MODULES[0].id);

                    return `
                        <li class="module-item${moduleExpanded ? ' expanded' : ''}${moduleIsActive ? ' active' : ''}">
                            <button type="button" class="module-toggle" data-module-id="${module.id}" aria-expanded="${moduleExpanded}">
                                <span class="module-icon">${module.number}</span>
                                <span class="module-text">
                                    <span class="module-label">${module.title}</span>
                                    <span class="module-meta">${module.lessons.length} aulas</span>
                                </span>
                                <span class="module-chevron"></span>
                            </button>

                            <ul class="lesson-list">
                                <li>
                                    <a class="lesson-link overview-link${resolveCoursePath(module.modulePath) === getCurrentPath() ? ' current' : ''}" href="${basePath}${module.modulePath}">
                                        Visão geral do módulo
                                    </a>
                                </li>
                                ${module.lessons.map(lesson => {
                                    const isCurrentLesson = resolveCoursePath(lesson.path) === getCurrentPath();
                                    const isComplete = completedLessons.includes(lesson.id);

                                    return `
                                        <li>
                                            <a class="lesson-link${isCurrentLesson ? ' current' : ''}${isComplete ? ' is-complete' : ''}" href="${basePath}${lesson.path}">
                                                ${lesson.title}
                                            </a>
                                        </li>
                                    `;
                                }).join('')}
                            </ul>
                        </li>
                    `;
                }).join('')}
            </ul>
        </div>
    `;
}

function loadSidebar() {
    const sidebar = document.getElementById('sidebar');

    if (!sidebar) {
        return;
    }

    sidebar.setAttribute('aria-label', 'Navegação do curso');
    sidebar.innerHTML = buildSidebarMarkup();
}

function loadProgressBar() {
    const progressContainer = document.getElementById('progress-container');

    if (!progressContainer) {
        return;
    }

    progressContainer.innerHTML = `
        <section class="progress-panel" aria-label="Seu progresso no curso">
            <div class="progress-panel-copy">
                <span class="eyebrow">Ritmo guiado</span>
                <h3>Seu avanço aparece em tempo real</h3>
                <p>Complete as aulas no seu tempo. O curso salva automaticamente sua evolução.</p>
            </div>
            <div class="progress-panel-bar">
                <div class="progress-bar-container">
                    <div class="progress-bar" id="progress-bar"></div>
                    <span class="progress-text" id="progress-text">0% concluído</span>
                </div>
            </div>
        </section>
    `;
}

function setSidebarExpandedState(moduleItem, isExpanded) {
    moduleItem.classList.toggle('expanded', isExpanded);

    const toggle = moduleItem.querySelector('.module-toggle');
    if (toggle) {
        toggle.setAttribute('aria-expanded', String(isExpanded));
    }
}

function toggleSidebar() {
    const body = document.body;

    if (isMobileViewport()) {
        body.classList.toggle('menu-open');
    } else {
        const willCollapse = !body.classList.contains('sidebar-collapsed');
        body.classList.toggle('sidebar-collapsed', willCollapse);
        localStorage.setItem('curso-word-sidebar-collapsed', String(willCollapse));
    }

    syncToggleButtons();
}

function closeSidebarOverlay() {
    if (!isMobileViewport()) {
        return;
    }

    document.body.classList.remove('menu-open');
    syncToggleButtons();
}

function syncToggleButtons() {
    const expanded = isMobileViewport()
        ? document.body.classList.contains('menu-open')
        : !document.body.classList.contains('sidebar-collapsed');
    const sidebar = document.getElementById('sidebar');

    if (sidebar) {
        sidebar.classList.toggle('collapsed', !expanded && !isMobileViewport());
        sidebar.classList.toggle('sidebar-open', document.body.classList.contains('menu-open'));
    }

    document.querySelectorAll('[data-sidebar-toggle]').forEach(button => {
        button.classList.toggle('active', expanded);
        button.setAttribute('aria-expanded', String(expanded));
    });
}

function setupSidebarInteractions() {
    const sidebar = document.getElementById('sidebar');

    if (!sidebar) {
        return;
    }

    sidebar.addEventListener('click', function(event) {
        const toggleButton = event.target.closest('.module-toggle');
        const lessonLink = event.target.closest('.lesson-link');

        if (toggleButton) {
            const moduleItem = toggleButton.closest('.module-item');

            if (!moduleItem) {
                return;
            }

            if (!isMobileViewport() && document.body.classList.contains('sidebar-collapsed')) {
                document.body.classList.remove('sidebar-collapsed');
                localStorage.setItem('curso-word-sidebar-collapsed', 'false');
                syncToggleButtons();
                return;
            }

            const nextState = !moduleItem.classList.contains('expanded');

            sidebar.querySelectorAll('.module-item').forEach(item => {
                setSidebarExpandedState(item, item === moduleItem ? nextState : false);
            });
        }

        if (lessonLink) {
            closeSidebarOverlay();
        }
    });

    document.querySelectorAll('[data-sidebar-toggle]').forEach(button => {
        button.addEventListener('click', toggleSidebar);
    });

    const backdrop = document.querySelector('.sidebar-backdrop');
    if (backdrop) {
        backdrop.addEventListener('click', closeSidebarOverlay);
    }

    window.addEventListener('resize', function() {
        if (isMobileViewport()) {
            document.body.classList.remove('sidebar-collapsed');
        } else {
            document.body.classList.remove('menu-open');

            const storedPreference = localStorage.getItem('curso-word-sidebar-collapsed') === 'true';
            document.body.classList.toggle('sidebar-collapsed', storedPreference);
        }

        syncToggleButtons();
    });

    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeSidebarOverlay();
        }
    });

    syncToggleButtons();
}

function updateProgress() {
    const completedCount = getCompletedLessons().length;
    const progress = Math.round((completedCount / TOTAL_LESSONS) * 100);
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    const sidebarProgressFill = document.getElementById('sidebar-progress-fill');
    const sidebarProgressValue = document.getElementById('sidebar-progress-value');
    const sidebarProgressCopy = document.getElementById('sidebar-progress-copy');

    if (progressBar) {
        progressBar.style.width = `${progress}%`;
    }

    if (progressText) {
        progressText.textContent = `${progress}% concluído`;
    }

    if (sidebarProgressFill) {
        sidebarProgressFill.style.width = `${progress}%`;
    }

    if (sidebarProgressValue) {
        sidebarProgressValue.textContent = `${completedCount}/${TOTAL_LESSONS}`;
    }

    if (sidebarProgressCopy) {
        sidebarProgressCopy.textContent = `${progress}% concluído`;
    }
}
