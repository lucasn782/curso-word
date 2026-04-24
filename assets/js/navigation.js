// Controle de navegação entre módulos/aulas
function navigateToLesson(module, lesson) {
    const url = `modulos/modulo${module}/aula${module}-${lesson}.html`;
    window.location.href = url;
}

function goToNextLesson(currentModule, currentLesson) {
    // Lógica para ir para a próxima aula
    const nextLesson = currentLesson + 1;
    const maxLessons = getMaxLessonsForModule(currentModule);
    if (nextLesson <= maxLessons) {
        navigateToLesson(currentModule, nextLesson);
    } else {
        // Ir para o próximo módulo
        const nextModule = currentModule + 1;
        if (nextModule <= 9) {
            navigateToLesson(nextModule, 1);
        }
    }
}

function goToPreviousLesson(currentModule, currentLesson) {
    const prevLesson = currentLesson - 1;
    if (prevLesson >= 1) {
        navigateToLesson(currentModule, prevLesson);
    } else {
        // Ir para o módulo anterior
        const prevModule = currentModule - 1;
        if (prevModule >= 1) {
            const maxLessons = getMaxLessonsForModule(prevModule);
            navigateToLesson(prevModule, maxLessons);
        }
    }
}

function getMaxLessonsForModule(module) {
    const lessonsPerModule = [3, 3, 4, 4, 3, 4, 3, 3, 2];
    return lessonsPerModule[module - 1];
}