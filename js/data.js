/* ══════════════════════════════════════════
   CloudLearn – Data Loader (dummy JSON)
   ══════════════════════════════════════════ */

// ─── In-memory store (populated after load) ──
const DB = { users: [], courses: [], quizzes: [], results: [] };

async function loadData(name) {
    try {
        const res = await fetch(`data/${name}.json`);
        return await res.json();
    } catch (e) {
        console.warn(`Could not load data/${name}.json`, e);
        return [];
    }
}

async function initDB() {
    [DB.users, DB.courses, DB.quizzes, DB.results] = await Promise.all([
        loadData('users'),
        loadData('courses'),
        loadData('quizzes'),
        loadData('results'),
    ]);
    document.dispatchEvent(new Event('cl-data-ready'));
}
initDB();

// ─── Utility Helpers ─────────────────────────
function getUsers(role) { return role ? DB.users.filter(u => u.role === role) : DB.users; }
function getCourses(active) { return active ? DB.courses.filter(c => c.status === 'active') : DB.courses; }
function getQuizByID(id) { return DB.quizzes.find(q => q.id === id); }
function getResultsByStudent(sid) { return DB.results.filter(r => r.studentId === sid); }
function getResultsByTeacher() { return DB.results; }
function avgScore(results) { return results.length ? Math.round(results.reduce((a, r) => a + r.percentage, 0) / results.length) : 0; }

// ─── Render Course Cards ──────────────────────
function renderCourseCards(containerId, courses) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    courses.forEach(c => {
        const card = document.createElement('div');
        card.className = 'course-card';
        card.innerHTML = `
      <div class="course-thumb" style="background: ${courseGradient(c.category)}">${c.thumbnail}</div>
      <div class="course-body">
        <span class="course-category">${c.category}</span>
        <h4 class="course-title">${c.title}</h4>
        <div class="course-meta">
          <span>👤 ${c.teacher}</span>
          <span>⏱ ${c.duration}</span>
          <span>⭐ ${c.rating}</span>
        </div>
        <div class="course-progress-bar"><div class="course-progress-fill" style="width:${c.progress}%"></div></div>
        <div class="course-progress-label">${c.progress}% complete · ${c.enrolled} enrolled</div>
      </div>`;
        card.addEventListener('click', () => window.CL?.showToast(`Opening "${c.title}"…`, 'info'));
        container.appendChild(card);
    });
}

// ─── Render User Table ────────────────────────
function renderUserTable(tbodyId, users) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;
    tbody.innerHTML = '';
    users.forEach(u => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
      <td>
        <div style="display:flex;align-items:center;gap:10px">
          <div class="avatar" style="width:32px;height:32px;font-size:0.72rem">${u.avatar}</div>
          <span>${u.name}</span>
        </div>
      </td>
      <td>${u.email}</td>
      <td><span class="badge badge-${u.role}">${u.role}</span></td>
      <td><span class="badge badge-${u.status}">${u.status}</span></td>
      <td>${u.joined}</td>
      <td>
        <div style="display:flex;gap:6px">
          <button class="btn btn-ghost btn-sm" onclick="CL.showToast('Editing ${u.name}…','info')">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="CL.showToast('${u.name} removed','error')">Remove</button>
        </div>
      </td>`;
        tbody.appendChild(tr);
    });
}

// ─── Render Results Table ─────────────────────
function renderResultsTable(tbodyId, results) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;
    tbody.innerHTML = '';
    results.forEach(r => {
        const color = r.percentage >= 80 ? 'success' : r.percentage >= 60 ? 'warning' : 'danger';
        const tr = document.createElement('tr');
        tr.innerHTML = `
      <td>${r.studentName}</td>
      <td>${r.quizTitle}</td>
      <td>${r.score}/${r.total}</td>
      <td>
        <div class="progress-wrap">
          <div class="progress-bar"><div class="progress-fill progress-fill-${color}" style="width:${r.percentage}%"></div></div>
          <span class="progress-label">${r.percentage}%</span>
        </div>
      </td>
      <td>${r.dateTaken}</td>
      <td>${r.timeTaken}</td>`;
        tbody.appendChild(tr);
    });
}

// ─── Course gradient by category ─────────────
function courseGradient(cat) {
    const map = {
        'Programming': 'linear-gradient(135deg,#5B6CF6,#8B5CF6)',
        'Web Dev': 'linear-gradient(135deg,#3B82F6,#5B6CF6)',
        'Data Science': 'linear-gradient(135deg,#06B6D4,#3B82F6)',
        'AI/ML': 'linear-gradient(135deg,#8B5CF6,#EC4899)',
        'Database': 'linear-gradient(135deg,#10B981,#06B6D4)',
        'Cloud': 'linear-gradient(135deg,#F59E0B,#EF4444)',
        'Design': 'linear-gradient(135deg,#EC4899,#8B5CF6)',
        'Security': 'linear-gradient(135deg,#EF4444,#F59E0B)',
    };
    return map[cat] || 'linear-gradient(135deg,#5B6CF6,#8B5CF6)';
}

// Export
window.CLDB = { DB, getUsers, getCourses, getQuizByID, getResultsByStudent, getResultsByTeacher, avgScore, renderCourseCards, renderUserTable, renderResultsTable };
