function getProgressStore() {
    if (window.courseProgressStore) {
        return window.courseProgressStore;
    }

    return {
        initializeProgressState: function() {
            return Promise.resolve([]);
        },
        getCompletedLessons: function() {
            try {
                return JSON.parse(localStorage.getItem('completedLessons')) || [];
            } catch (error) {
                return [];
            }
        },
        addCompletedLesson: function(lessonId) {
            const completedLessons = this.getCompletedLessons();

            if (!completedLessons.includes(lessonId)) {
                completedLessons.push(lessonId);
                localStorage.setItem('completedLessons', JSON.stringify(completedLessons));
            }

            return completedLessons;
        }
    };
}

function getTotalLessons() {
    if (Array.isArray(window.COURSE_MODULES)) {
        return window.COURSE_MODULES.reduce((total, module) => total + module.lessons.length, 0);
    }

    return 29;
}

function applyProgressToUi() {
    if (typeof window.updateProgress === 'function') {
        window.updateProgress();
        return;
    }

    const completedLessons = getProgressStore().getCompletedLessons();
    const totalLessons = getTotalLessons();
    const progress = Math.round((completedLessons.length / totalLessons) * 100);
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');

    if (progressBar) {
        progressBar.style.width = `${progress}%`;
    }

    if (progressText) {
        progressText.textContent = `${progress}% concluido`;
    }
}

function syncProgressState() {
    const progressStore = getProgressStore();

    return Promise.resolve(progressStore.initializeProgressState())
        .finally(function() {
            applyProgressToUi();
        });
}

function markLessonComplete(lessonId) {
    getProgressStore().addCompletedLesson(lessonId);
    applyProgressToUi();
}

function updateProgressBar() {
    applyProgressToUi();
}

function isLessonComplete(lessonId) {
    return getProgressStore().getCompletedLessons().includes(lessonId);
}

document.addEventListener('DOMContentLoaded', function() {
    syncProgressState();
});
