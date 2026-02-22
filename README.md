# Project Dashboard

A sleek, dark-themed dashboard to track all your apps, websites, businesses, and projects in one place.

![Dashboard Preview](https://via.placeholder.com/800x400/0f0f0f/6366f1?text=Project+Dashboard)

## Features

- 📊 **Track Everything** — Apps, websites, businesses, and custom projects
- 🏷️ **Organize with Tags** — Filter and categorize your work
- 📈 **Status Overview** — See active, planning, paused, and completed projects at a glance
- 🔗 **Quick Links** — Direct links to live sites and repositories
- 📝 **Notes & Details** — Keep track of todos, ideas, and important info
- 💾 **Local Storage** — Your data stays in your browser (export/import coming soon)
- 🎨 **Dark Theme** — Easy on the eyes, modern aesthetic

## Live Demo

Visit: `https://yourusername.github.io/project-dashboard`

## Getting Started

### 1. Fork this Repository

Click the "Fork" button at the top right of this page.

### 2. Enable GitHub Pages

1. Go to your forked repository
2. Click **Settings** → **Pages**
3. Under "Source", select **GitHub Actions**

### 3. Customize

Edit the sample project in `app.js` or add your own through the UI.

### 4. Access Your Dashboard

Your dashboard will be available at:
```
https://yourusername.github.io/project-dashboard
```

## Usage

- **Add Project**: Click the "+ Add Project" button
- **Edit**: Click "Edit" on any project card
- **Delete**: Click "Delete" to remove a project
- **Filter**: Use the filter buttons to show specific project types

## Data Storage

⚠️ **Important**: Project data is stored in your browser's localStorage. To backup or transfer data:

1. Open browser DevTools (F12)
2. Go to Application → Local Storage
3. Find `project-dashboard-data`
4. Copy the value for backup

## Customization

### Change Colors

Edit `styles.css` and modify the CSS variables at the top:

```css
:root {
    --accent: #6366f1;  /* Change this to your preferred color */
    --bg-primary: #0f0f0f;
    /* ... */
}
```

### Add More Project Types

Edit the `typeLabels` object in `app.js`:

```javascript
const typeLabels = {
    app: '📱 App',
    website: '🌐 Website',
    business: '💼 Business',
    other: '📦 Other',
    // Add your own:
    saas: '☁️ SaaS',
    blog: '✍️ Blog'
};
```

## Tech Stack

- Pure HTML, CSS, JavaScript
- No frameworks or dependencies
- GitHub Pages for hosting
- LocalStorage for data persistence

## License

MIT — do whatever you want with it.

---

Built with ❤️ for productivity nerds.
