// Project Dashboard App
// Data is stored in localStorage for persistence

const STORAGE_KEY = 'project-dashboard-data';

// Sample data to get started
const sampleProjects = [
    {
        id: '1',
        name: 'Project Dashboard',
        type: 'website',
        status: 'active',
        description: 'A dashboard to track all my projects, apps, and businesses in one place.',
        url: 'https://yourusername.github.io/project-dashboard',
        repo: 'https://github.com/yourusername/project-dashboard',
        notes: 'Deployed on GitHub Pages. Need to customize with real projects.',
        tags: ['dashboard', 'productivity', 'github-pages'],
        createdAt: Date.now()
    }
];

// State
let projects = [];
let currentFilter = 'all';

// Initialize
function init() {
    loadProjects();
    renderProjects();
    updateStats();
    setupEventListeners();
}

// Load projects from localStorage
function loadProjects() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        projects = JSON.parse(stored);
    } else {
        projects = sampleProjects;
        saveProjects();
    }
}

// Save projects to localStorage
function saveProjects() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

// Get filtered projects
function getFilteredProjects() {
    if (currentFilter === 'all') {
        return projects;
    }
    return projects.filter(p => p.type === currentFilter);
}

// Render projects grid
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

// Create project card HTML
function createProjectCard(project) {
    const typeLabels = {
        app: '📱 App',
        website: '🌐 Website',
        business: '💼 Business',
        other: '📦 Other'
    };
    
    const statusLabels = {
        active: '🟢 Active',
        planning: '🟡 Planning',
        paused: '🟠 Paused',
        completed: '🔵 Completed',
        archived: '⚪ Archived'
    };
    
    const tagsHtml = project.tags 
        ? project.tags.split(',').map(t => t.trim()).filter(t => t).map(t => `<span class="tag">${escapeHtml(t)}</span>`).join('')
        : '';
    
    const linksHtml = [];
    if (project.url) {
        linksHtml.push(`<a href="${escapeHtml(project.url)}" target="_blank" class="project-link">🔗 Live Site</a>`);
    }
    if (project.repo) {
        linksHtml.push(`<a href="${escapeHtml(project.repo)}" target="_blank" class="project-link">📁 Repo</a>`);
    }
    
    return `
        <div class="project-card" data-id="${project.id}">
            <div class="project-header">
                <span class="project-title">${escapeHtml(project.name)}</span>
                <span class="project-type ${project.type}">${typeLabels[project.type]}</span>
            </div>
            <div class="project-status">
                <span class="status-dot ${project.status}"></span>
                ${statusLabels[project.status]}
            </div>
            ${project.description ? `<p class="project-description">${escapeHtml(project.description)}</p>` : ''}
            ${linksHtml.length ? `<div class="project-links">${linksHtml.join('')}</div>` : ''}
            ${tagsHtml ? `<div class="project-tags">${tagsHtml}</div>` : ''}
            ${project.notes ? `<div class="project-notes">${escapeHtml(project.notes)}</div>` : ''}
            <div class="project-actions">
                <button class="action-btn" onclick="editProject('${project.id}')">Edit</button>
                <button class="action-btn delete" onclick="deleteProject('${project.id}')">Delete</button>
            </div>
        </div>
    `;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Update statistics
function updateStats() {
    document.getElementById('total-count').textContent = projects.length;
    document.getElementById('active-count').textContent = projects.filter(p => p.status === 'active').length;
    document.getElementById('planning-count').textContent = projects.filter(p => p.status === 'planning').length;
    document.getElementById('paused-count').textContent = projects.filter(p => p.status === 'paused').length;
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderProjects();
        });
    });
    
    // Form submission
    document.getElementById('project-form').addEventListener('submit', handleSubmit);
}

// Modal functions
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
        document.getElementById('notes').value = project.notes || '';
        document.getElementById('tags').value = project.tags || '';
    } else {
        title.textContent = 'Add Project';
        form.reset();
        document.getElementById('project-id').value = '';
    }
    
    modal.classList.add('active');
}

function closeModal() {
    document.getElementById('modal').classList.remove('active');
}

// Handle form submission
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
        notes: document.getElementById('notes').value,
        tags: document.getElementById('tags').value
    };
    
    if (projectId) {
        // Edit existing
        const index = projects.findIndex(p => p.id === projectId);
        if (index !== -1) {
            projects[index] = { ...projects[index], ...projectData };
        }
    } else {
        // Add new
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

// Edit project
function editProject(id) {
    openModal(id);
}

// Delete project
function deleteProject(id) {
    if (confirm('Are you sure you want to delete this project?')) {
        projects = projects.filter(p => p.id !== id);
        saveProjects();
        renderProjects();
        updateStats();
    }
}

// Close modal on outside click
window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target === modal) {
        closeModal();
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', init);
