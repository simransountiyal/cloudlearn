/* ══════════════════════════════════════════
   CloudLearn – Chart.js Chart Builders
   ══════════════════════════════════════════ */

// Helper: get CSS variable value
function cssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

// Shared chart defaults
function applyDefaults() {
    const textColor = cssVar('--text-muted');
    const borderColor = cssVar('--border');
    if (window.Chart) {
        Chart.defaults.color = textColor;
        Chart.defaults.font.family = "'Inter', sans-serif";
        Chart.defaults.font.size = 12;
        Chart.defaults.plugins.legend.labels.usePointStyle = true;
        Chart.defaults.plugins.legend.labels.pointStyleWidth = 8;
    }
}

// ─── Performance Line Chart (Student) ────────
function renderPerformanceChart(canvasId) {
    const ctx = document.getElementById(canvasId);
    if (!ctx || !window.Chart) return;
    applyDefaults();
    const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const data = [62, 71, 68, 80, 85, 92];
    return new Chart(ctx, {
        type: 'line',
        data: {
            labels,
            datasets: [{
                label: 'Score (%)',
                data,
                borderColor: '#5B6CF6',
                backgroundColor: 'rgba(91,108,246,0.10)',
                borderWidth: 2.5,
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#5B6CF6',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 5,
                pointHoverRadius: 7,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: cssVar('--bg-card'),
                    titleColor: cssVar('--text'),
                    bodyColor: cssVar('--text-muted'),
                    borderColor: cssVar('--border'),
                    borderWidth: 1,
                    padding: 12,
                    cornerRadius: 10,
                    callbacks: { label: ctx => ` ${ctx.parsed.y}%` }
                }
            },
            scales: {
                x: { grid: { color: 'rgba(0,0,0,0.04)' }, border: { display: false } },
                y: { min: 0, max: 100, grid: { color: 'rgba(0,0,0,0.04)' }, border: { display: false }, ticks: { callback: v => v + '%' } }
            }
        }
    });
}

// ─── Enrollment Donut Chart ───────────────────
function renderEnrollmentChart(canvasId) {
    const ctx = document.getElementById(canvasId);
    if (!ctx || !window.Chart) return;
    applyDefaults();
    return new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Programming', 'Web Dev', 'Data Science', 'AI/ML', 'Cloud', 'Design', 'Security'],
            datasets: [{
                data: [42, 38, 29, 55, 47, 36, 22],
                backgroundColor: ['#5B6CF6', '#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EF4444', '#3B82F6'],
                borderWidth: 0,
                hoverOffset: 8,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '68%',
            plugins: {
                legend: {
                    position: 'right',
                    labels: { padding: 14, boxWidth: 10, boxHeight: 10 }
                },
                tooltip: {
                    backgroundColor: cssVar('--bg-card'),
                    titleColor: cssVar('--text'),
                    bodyColor: cssVar('--text-muted'),
                    borderColor: cssVar('--border'),
                    borderWidth: 1,
                    padding: 10,
                    cornerRadius: 8,
                    callbacks: { label: ctx => ` ${ctx.label}: ${ctx.parsed} students` }
                }
            }
        }
    });
}

// ─── Quiz Score Bar Chart (Teacher) ──────────
function renderQuizScoreChart(canvasId) {
    const ctx = document.getElementById(canvasId);
    if (!ctx || !window.Chart) return;
    applyDefaults();
    return new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Python Basics', 'HTML & CSS', 'ML Algorithms', 'SQL Basics', 'Cybersecurity'],
            datasets: [
                {
                    label: 'Avg Score (%)',
                    data: [73, 70, 88, 45, 88],
                    backgroundColor: 'rgba(91,108,246,0.80)',
                    borderRadius: 8,
                    borderSkipped: false,
                },
                {
                    label: 'Class High (%)',
                    data: [100, 80, 100, 50, 100],
                    backgroundColor: 'rgba(139,92,246,0.35)',
                    borderRadius: 8,
                    borderSkipped: false,
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'top' },
                tooltip: {
                    backgroundColor: cssVar('--bg-card'),
                    titleColor: cssVar('--text'),
                    bodyColor: cssVar('--text-muted'),
                    borderColor: cssVar('--border'),
                    borderWidth: 1,
                    padding: 12,
                    cornerRadius: 10,
                    callbacks: { label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.y}%` }
                }
            },
            scales: {
                x: { grid: { display: false }, border: { display: false } },
                y: { min: 0, max: 100, grid: { color: 'rgba(0,0,0,0.04)' }, border: { display: false }, ticks: { callback: v => v + '%' } }
            }
        }
    });
}

// ─── Activity Line Chart (Admin) ─────────────
function renderActivityChart(canvasId) {
    const ctx = document.getElementById(canvasId);
    if (!ctx || !window.Chart) return;
    applyDefaults();
    return new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'],
            datasets: [
                {
                    label: 'Active Students',
                    data: [28, 35, 42, 38, 52, 48, 61, 58],
                    borderColor: '#5B6CF6',
                    backgroundColor: 'rgba(91,108,246,0.08)',
                    borderWidth: 2.5,
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: '#5B6CF6',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                },
                {
                    label: 'New Enrollments',
                    data: [8, 12, 9, 15, 11, 18, 14, 20],
                    borderColor: '#10B981',
                    backgroundColor: 'rgba(16,185,129,0.06)',
                    borderWidth: 2.5,
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: '#10B981',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'top' },
                tooltip: {
                    backgroundColor: cssVar('--bg-card'),
                    titleColor: cssVar('--text'),
                    bodyColor: cssVar('--text-muted'),
                    borderColor: cssVar('--border'),
                    borderWidth: 1,
                    padding: 12,
                    cornerRadius: 10,
                }
            },
            scales: {
                x: { grid: { display: false }, border: { display: false } },
                y: { grid: { color: 'rgba(0,0,0,0.04)' }, border: { display: false } }
            }
        }
    });
}

// ─── Student Radial Progress (Results Page) ──
function renderRadialProgress(percentage) {
    const circle = document.querySelector('.score-circle');
    if (!circle) return;
    circle.style.setProperty('--pct', percentage + '%');
}

// ─── Auto-init charts on page load ───────────
document.addEventListener('DOMContentLoaded', () => {
    renderPerformanceChart('performanceChart');
    renderEnrollmentChart('enrollmentChart');
    renderQuizScoreChart('quizScoreChart');
    renderActivityChart('activityChart');
});

// Export for external use
window.CLCharts = {
    renderPerformanceChart,
    renderEnrollmentChart,
    renderQuizScoreChart,
    renderActivityChart,
    renderRadialProgress,
};
