/* ====================================
   PULINDU VIDMAL - PORTFOLIO
   Data Loader - Loads content from JSON files
   ==================================== */

// -------------------- Load Projects --------------------
async function loadProjects() {
    const container = document.getElementById('projects-container');
    if (!container) return;

    try {
        const response = await fetch('data/projects.json');
        const data = await response.json();

        // Filter for featured projects on homepage
        const projects = container.dataset.featured === 'true'
            ? data.projects.filter(p => p.featured).slice(0, 6)
            : data.projects;

        container.innerHTML = projects.map(project => `
      <div class="project-card fade-in" data-category="${project.category}">
        <div class="project-image">
          <img src="${project.image}" alt="${project.title}" 
               onerror="this.src='https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop'">
          <div class="project-overlay">
            <a href="${project.github}" class="project-link" target="_blank">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </a>
          </div>
        </div>
        <div class="project-content">
          <span class="project-category">${project.category.toUpperCase()}</span>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="project-tech">
            ${project.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
          </div>
        </div>
      </div>
    `).join('');

        // Re-initialize scroll animations for new elements
        initScrollAnimationsForNew();
        // Re-bind filter functionality
        rebindProjectFilters();
    } catch (error) {
        console.error('Error loading projects:', error);
    }
}

// -------------------- Load Experience --------------------
async function loadExperience() {
    const expContainer = document.getElementById('experience-container');
    const eduContainer = document.getElementById('education-container');
    if (!expContainer && !eduContainer) return;

    try {
        const response = await fetch('data/experience.json');
        const data = await response.json();

        if (expContainer) {
            expContainer.innerHTML = data.experience.map(exp => `
        <div class="timeline-item fade-in">
          <div class="timeline-dot"></div>
          <div class="timeline-content">
            <span class="timeline-date">${exp.date}</span>
            <h4>${exp.title}</h4>
            <p class="timeline-company">${exp.company}</p>
            <p>${exp.description}</p>
          </div>
        </div>
      `).join('');
        }

        if (eduContainer) {
            eduContainer.innerHTML = data.education.map(edu => `
        <div class="timeline-item fade-in">
          <div class="timeline-dot"></div>
          <div class="timeline-content">
            <span class="timeline-date">${edu.date}</span>
            <h4>${edu.title}</h4>
            <p class="timeline-company">${edu.institution}</p>
            <p>${edu.description}</p>
            ${edu.courses ? `<p>Courses: ${edu.courses}</p>` : ''}
          </div>
        </div>
      `).join('');
        }

        initScrollAnimationsForNew();
    } catch (error) {
        console.error('Error loading experience:', error);
    }
}

// -------------------- Load Blog Articles --------------------
async function loadBlog() {
    const container = document.getElementById('blog-container');
    if (!container) return;

    try {
        const response = await fetch('data/blog.json');
        const data = await response.json();

        container.innerHTML = data.articles.map(article => `
      <a href="${article.url}" target="_blank" class="publication-card fade-in" style="text-decoration: none; color: inherit;">
        <div class="publication-type">${article.date}</div>
        <div class="publication-info">
          <h4>${article.title}</h4>
          <p class="publication-venue">${article.description}</p>
        </div>
      </a>
    `).join('');

        initScrollAnimationsForNew();
    } catch (error) {
        console.error('Error loading blog:', error);
    }
}

// -------------------- Helper Functions --------------------
function initScrollAnimationsForNew() {
    const fadeElements = document.querySelectorAll('.fade-in:not(.visible)');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    fadeElements.forEach(el => observer.observe(el));
}

function rebindProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-filter');
            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (category === 'all' || cardCategory === category) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => { card.style.display = 'none'; }, 300);
                }
            });
        });
    });
}

// -------------------- Initialize Data Loading --------------------
document.addEventListener('DOMContentLoaded', () => {
    loadProjects();
    loadExperience();
    loadBlog();
});
