// Minimal Project Dashboard

const STORAGE_KEY = 'project-dashboard-data';

let projects = [];
let currentFilter = 'all';

function init() {
    loadProjects();
    renderProjects();
    updateStats();
    setupEventListeners();
}

function loadProjects() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        projects = JSON.parse(stored);
    }
}

function saveProjects() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

function getFilteredProjects() {
    if (currentFilter === 'all') return projects;
    return projects.filter(p => p.type === currentFilter);
}

function renderProjects() {
    const grid = document.getElementById('projects-grid');
    const emptyState = document.getElementById('empty-state');
    const filtered = getFilteredProjects();
    
    if (filtered.length === 0) {
        grid.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    grid.innerHTML = filtered.map(project => createProjectCard(project)).join('');
}

function createProjectCard(project) {
    const tagsHtml = project.tags 
        ? project.tags.split(',').map(t => t.trim()).filter(t => t).map(t => `<span class="tag">${escapeHtml(t)}</span>`).join('')
        : '';
    
    const linksHtml = [];
    if (project.url) {
        linksHtml.push(`<a href="${escapeHtml(project.url)}" target="_blank" class="project-link">live →</a>`);
    }
    if (project.repo) {
        linksHtml.push(`<a href="${escapeHtml(project.repo)}" target="_blank" class="project-link">repo →</a>`);
    }
    
    return `
        <div class="project-card" data-id="${project.id}">
            <div class="project-header">
                <span class="project-title">${escapeHtml(project.name)}</span>
                <span class="project-type">${project.type}</span>
            </div>
            <div class="project-meta">
                <span class="project-status">
                    <span class="status-dot ${project.status}"></span>
                    ${project.status}
                </span>
                ${linksHtml.length ? `<span style="color: var(--border)">|</span>` + linksHtml.join('<span style="color: var(--border)">·</span>') : ''}
            </div>
            ${project.description ? `<p class="project-description">${escapeHtml(project.description)}</p>` : ''}
            ${tagsHtml ? `<div class="project-tags">${tagsHtml}</div>` : ''}
            <div class="project-actions">
                <button class="action-btn" onclick="editProject('${project.id}')">Edit</button>
                <button class="action-btn delete" onclick="deleteProject('${project.id}')">Delete</button>
            </div>
        </div>
    `;
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function updateStats() {
    document.getElementById('total-count').textContent = projects.length;
    document.getElementById('active-count').textContent = projects.filter(p => p.status === 'active').length;
    document.getElementById('planning-count').textContent = projects.filter(p => p.status === 'planning').length;
    document.getElementById('paused-count').textContent = projects.filter(p => p.status === 'paused').length;
}

function setupEventListeners() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderProjects();
        });
    });
    
    document.getElementById('project-form').addEventListener('submit', handleSubmit);
}

function openModal(projectId = null) {
    const modal = document.getElementById('modal');
    const title = document.getElementById('modal-title');
    const form = document.getElementById('project-form');
    
    if (projectId) {
        const project = projects.find(p => p.id === projectId);
        if (!project) return;
        
        title.textContent = 'Edit Project';
        document.getElementById('project-id').value = project.id;
        document.getElementById('name').value = project.name;
        document.getElementById('type').value = project.type;
        document.getElementById('status').value = project.status;
        document.getElementById('description').value = project.description || '';
        document.getElementById('url').value = project.url || '';
        document.getElementById('repo').value = project.repo || '';
        document.getElementById('tags').value = project.tags || '';
    } else {
        title.textContent = 'New Project';
        form.reset();
        document.getElementById('project-id').value = '';
    }
    
    modal.classList.add('active');
}

function closeModal() {
    document.getElementById('modal').classList.remove('active');
}

function handleSubmit(e) {
    e.preventDefault();
    
    const projectId = document.getElementById('project-id').value;
    const projectData = {
        name: document.getElementById('name').value,
        type: document.getElementById('type').value,
        status: document.getElementById('status').value,
        description: document.getElementById('description').value,
        url: document.getElementById('url').value,
        repo: document.getElementById('repo').value,
        tags: document.getElementById('tags').value
    };
    
    if (projectId) {
        const index = projects.findIndex(p => p.id === projectId);
        if (index !== -1) {
            projects[index] = { ...projects[index], ...projectData };
        }
    } else {
        const newProject = {
            id: Date.now().toString(),
            ...projectData,
            createdAt: Date.now()
        };
        projects.push(newProject);
    }
    
    saveProjects();
    renderProjects();
    updateStats();
    closeModal();
}

function editProject(id) {
    openModal(id);
}

function deleteProject(id) {
    if (confirm('Delete this project?')) {
        projects = projects.filter(p => p.id !== id);
        saveProjects();
        renderProjects();
        updateStats();
    }
}

window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target === modal) {
        closeModal();
    }
}

document.addEventListener('DOMContentLoaded', init);
