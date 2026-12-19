// Interface strings, chosen from the page language
const T = document.documentElement.lang === 'fr' ? {
    copied: 'Adresse email copiée dans le presse-papiers.',
    more: 'Lire la suite', less: 'Réduire',
    allProjects: n => `Voir les ${n} projets`,
    close: 'Fermer', prevImage: 'Image précédente', nextImage: 'Image suivante',
    back: 'Retour aux projets', gallery: n => `Galerie complète (${n} captures)`,
    overview: 'Présentation', objectives: 'Objectifs', features: 'Fonctionnalités clés',
    architecture: 'Architecture technique', tour: 'Visite guidée',
    challenges: 'Défis et solutions', learnings: 'Résultats et apprentissages',
    prevProject: 'Projet précédent', nextProject: 'Projet suivant',
    certificates: 'Certificats Coursera'
} : {
    copied: 'Email address copied to the clipboard.',
    more: 'Read more', less: 'Show less',
    allProjects: n => `See all ${n} projects`,
    close: 'Close', prevImage: 'Previous image', nextImage: 'Next image',
    back: 'Back to projects', gallery: n => `Full gallery (${n} screenshots)`,
    overview: 'Overview', objectives: 'Objectives', features: 'Key features',
    architecture: 'Technical architecture', tour: 'Guided tour',
    challenges: 'Challenges and solutions', learnings: 'Results and lessons learned',
    prevProject: 'Previous project', nextProject: 'Next project',
    certificates: 'Coursera certificates'
};

// Navigation & scroll state
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        const isOpen = hamburger.classList.toggle('active');
        navMenu.classList.toggle('active', isOpen);
        hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });
}

window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 12);
}, { passive: true });

// Active section link highlight
const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
            });
        }
    });
}, { rootMargin: '-40% 0px -55% 0px' });

document.querySelectorAll('section[id]').forEach(section => sectionObserver.observe(section));

// Short project list on phones (the CSS applies it below 720px)
const projectsGrid = document.querySelector('.projects-grid');
if (projectsGrid) {
    const moreProjects = document.createElement('button');
    moreProjects.type = 'button';
    moreProjects.className = 'btn btn-secondary projects-more';
    moreProjects.textContent = T.allProjects(projectsGrid.querySelectorAll('.project-card').length);
    moreProjects.addEventListener('click', () => projectsGrid.classList.remove('folded'));
    projectsGrid.classList.add('folded');
    projectsGrid.after(moreProjects);
}

// "Read more" on cards that have no case study
document.querySelectorAll('.project-card:not([data-gallery-card])').forEach(card => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'project-action';
    button.textContent = T.more;
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', () => {
        const open = card.classList.toggle('expanded');
        button.textContent = open ? T.less : T.more;
        button.setAttribute('aria-expanded', String(open));
    });
    card.querySelector('.project-links').appendChild(button);
});

// Subtle scroll reveal
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.skill-col, .project-card, .ledger-row').forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
});

// Toast helper
function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.textContent = message;
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 250);
    }, 2400);
}

// Copy email action
const copyEmailBtn = document.getElementById('copy-email-btn');
if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
        const email = copyEmailBtn.dataset.email;
        try {
            await navigator.clipboard.writeText(email);
            showToast(T.copied);
        } catch {
            showToast(email);
        }
    });
}

// Project filters — counts are computed from the cards so they always match
function updateFilterCounts() {
    const cards = [...document.querySelectorAll('.project-card')];
    document.querySelectorAll('.filter-btn').forEach(btn => {
        const filter = btn.dataset.filter;
        const count = cards.filter(card => filter === 'all' || card.dataset.category.split(' ').includes(filter)).length;
        const label = btn.querySelector('.filter-count');
        if (label) label.textContent = count;
    });
}
updateFilterCounts();

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        projectsGrid?.classList.toggle('folded', filter === 'all' && projectsGrid.classList.contains('folded'));
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b === btn));
        document.querySelectorAll('.project-card').forEach(card => {
            const matches = filter === 'all' || card.dataset.category.split(' ').includes(filter);
            card.hidden = !matches;
            if (matches) card.classList.add('visible');
        });
    });
});

// ==========================================================================
// Lightbox Gallery
// ==========================================================================

const projectGalleries = window.PROJECT_GALLERIES || {};

const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.setAttribute('role', 'dialog');
lightbox.setAttribute('aria-modal', 'true');
lightbox.innerHTML = `
    <div class="lightbox-header">
        <h3 class="lightbox-title"></h3>
        <span class="lightbox-counter"></span>
        <button type="button" class="lightbox-close" aria-label="${T.close}"><i class="fas fa-times"></i></button>
    </div>
    <div class="lightbox-stage">
        <button type="button" class="lightbox-nav lightbox-prev" aria-label="${T.prevImage}"><i class="fas fa-chevron-left"></i></button>
        <figure class="lightbox-figure">
            <img class="lightbox-image" alt="">
            <figcaption class="lightbox-caption"></figcaption>
        </figure>
        <button type="button" class="lightbox-nav lightbox-next" aria-label="${T.nextImage}"><i class="fas fa-chevron-right"></i></button>
    </div>
    <div class="lightbox-thumbs"></div>
`;
document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector('.lightbox-image');
const lightboxThumbs = lightbox.querySelector('.lightbox-thumbs');
let galleryImages = [];
let galleryIndex = 0;

function showGalleryImage(index) {
    galleryIndex = (index + galleryImages.length) % galleryImages.length;
    const item = galleryImages[galleryIndex];
    lightboxImage.src = item.src;
    lightboxImage.alt = item.caption;
    lightbox.querySelector('.lightbox-caption').textContent = item.caption;
    lightbox.querySelector('.lightbox-counter').textContent = `${galleryIndex + 1} / ${galleryImages.length}`;
    lightboxThumbs.querySelectorAll('button').forEach((thumb, i) => {
        thumb.classList.toggle('active', i === galleryIndex);
        if (i === galleryIndex) thumb.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    });
    const next = galleryImages[(galleryIndex + 1) % galleryImages.length];
    if (next) new Image().src = next.src;
}

function openGallery(slug, title) {
    const gallery = projectGalleries[slug];
    if (!gallery) return;
    galleryImages = gallery.images;
    lightbox.querySelector('.lightbox-title').textContent = title;
    lightboxThumbs.innerHTML = galleryImages
        .map((item, i) => `<button type="button" data-index="${i}" aria-label="${item.caption}"><img src="${item.thumb}" alt="" loading="lazy"></button>`)
        .join('');
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    showGalleryImage(0);
}

function closeGallery() {
    lightbox.classList.remove('open');
    if (!projectView.classList.contains('open')) document.body.style.overflow = '';
}

lightbox.querySelector('.lightbox-close').addEventListener('click', closeGallery);
lightbox.querySelector('.lightbox-prev').addEventListener('click', () => showGalleryImage(galleryIndex - 1));
lightbox.querySelector('.lightbox-next').addEventListener('click', () => showGalleryImage(galleryIndex + 1));
lightboxThumbs.addEventListener('click', e => {
    const thumb = e.target.closest('button');
    if (thumb) showGalleryImage(Number(thumb.dataset.index));
});
lightbox.addEventListener('click', e => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-stage')) closeGallery();
});
document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') {
        e.preventDefault();
        closeGallery();
    }
    if (e.key === 'ArrowLeft') showGalleryImage(galleryIndex - 1);
    if (e.key === 'ArrowRight') showGalleryImage(galleryIndex + 1);
});

let touchStartX = null;
lightbox.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
lightbox.addEventListener('touchend', e => {
    if (touchStartX === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) showGalleryImage(galleryIndex + (dx < 0 ? 1 : -1));
    touchStartX = null;
});

// ==========================================================================
// Case Study Modal (.project-view)
// ==========================================================================

const projectDetails = window.PROJECT_DETAILS || {};
const projectList = [];

document.querySelectorAll('.project-card').forEach(card => {
    const button = card.querySelector('[data-gallery]');
    if (!button) return;
    const slug = button.dataset.gallery;
    if (!projectGalleries[slug]) return;
    projectList.push({
        slug,
        title: card.querySelector('h3').textContent,
        description: card.querySelector('.project-content p').textContent,
        badge: card.querySelector('.project-badge')?.textContent || '',
        date: card.querySelector('.project-date')?.textContent.trim() || '',
        icon: button.dataset.icon || 'fas fa-folder-open',
        techs: [...card.querySelectorAll('.project-tech span')].map(s => s.textContent)
    });
    card.addEventListener('click', e => {
        if (e.target.closest('a')) return;
        openProject(slug, true);
    });
});

const projectView = document.createElement('div');
projectView.className = 'project-view';
projectView.setAttribute('role', 'dialog');
projectView.setAttribute('aria-modal', 'true');
projectView.innerHTML = `
    <div class="pv-topbar">
        <div class="container pv-topbar-inner">
            <button type="button" class="pv-back"><i class="fas fa-arrow-left"></i> ${T.back}</button>
            <span class="pv-topbar-title"></span>
            <button type="button" class="pv-close" aria-label="${T.close}"><i class="fas fa-times"></i></button>
        </div>
    </div>
    <div class="pv-body"></div>`;
document.body.appendChild(projectView);

const projectViewBody = projectView.querySelector('.pv-body');
let currentProject = null;
let projectPushed = false;

function projectImageIndex(slug, name) {
    return projectGalleries[slug].images.findIndex(img => img.src.split('/').pop().replace(/\.\w+$/, '') === name);
}

function renderShot(slug, index) {
    const img = projectGalleries[slug].images[index];
    return `
        <figure class="pv-shot" data-index="${index}">
            <div class="pv-shot-frame">
                <img src="${img.src}" alt="${img.caption}" loading="lazy">
                <span class="pv-zoom" aria-hidden="true"><i class="fas fa-expand"></i></span>
            </div>
            <figcaption>${img.caption}</figcaption>
        </figure>`;
}

function openProject(slug, push) {
    const position = projectList.findIndex(p => p.slug === slug);
    if (position === -1) return;
    const project = projectList[position];
    const details = projectDetails[slug] || {};
    const images = projectGalleries[slug].images;
    const prev = projectList[(position - 1 + projectList.length) % projectList.length];
    const next = projectList[(position + 1) % projectList.length];

    const used = new Set();
    const sections = (details.sections || []).map((section, i) => {
        const indexes = section.images.map(name => projectImageIndex(slug, name)).filter(idx => idx !== -1);
        indexes.forEach(idx => used.add(idx));
        return `
            <article class="pv-step">
                <div class="pv-step-head">
                    <span class="pv-step-num">${String(i + 1).padStart(2, '0')}</span>
                    <div>
                        <h3>${section.title}</h3>
                        <p>${section.text}</p>
                    </div>
                </div>
                <div class="pv-shots ${indexes.length === 1 ? 'single' : ''}">${indexes.map(idx => renderShot(slug, idx)).join('')}</div>
            </article>`;
    });
    const rest = images.map((_, idx) => idx).filter(idx => !used.has(idx));
    if (!details.sections) {
        sections.push(`<article class="pv-step"><div class="pv-shots">${rest.map(idx => renderShot(slug, idx)).join('')}</div></article>`);
    }

    const coverSrc = projectGalleries[slug].cover
        ? images.find(img => img.thumb === projectGalleries[slug].cover)?.src || images[0].src
        : images[0].src;
    const coverIdx = Math.max(0, images.findIndex(img => img.src === coverSrc));

    projectViewBody.innerHTML = `
        <header class="pv-hero">
            <div class="container pv-hero-inner">
                <div class="pv-hero-text">
                    <div class="pv-meta">
                        <span class="pv-badge">${project.badge}</span>
                        ${project.date ? `<span class="pv-date">${project.date}</span>` : ''}
                    </div>
                    <h1>${project.title}</h1>
                    <p class="pv-lead">${project.description}</p>
                    <div class="pv-tech">${project.techs.map(t => `<span>${t}</span>`).join('')}</div>
                    <button type="button" class="btn btn-primary pv-open-gallery">
                        <span>${T.gallery(images.length)}</span>
                        <i class="fas fa-arrow-right" aria-hidden="true"></i>
                    </button>
                </div>
                <div class="pv-hero-cover" data-index="${coverIdx}">
                    <img src="${images[coverIdx].src}" alt="${images[coverIdx].caption}">
                </div>
            </div>
        </header>
        <div class="container pv-content">
            ${details.stats ? `
            <div class="pv-stats">${details.stats.map(s => `<div class="pv-stat"><strong>${s.value}</strong><span>${s.label}</span></div>`).join('')}</div>` : ''}
            ${details.context ? `
            <section class="pv-block pv-overview">
                <div>
                    <h2>${T.overview}</h2>
                    ${[].concat(details.context).map(p => `<p>${p}</p>`).join('')}
                    ${details.objectives ? `
                    <h3 class="pv-subtitle">${T.objectives}</h3>
                    <ul class="pv-objectives">${details.objectives.map(o => `<li>${o}</li>`).join('')}</ul>` : ''}
                </div>
                ${details.features ? `
                <div class="pv-features-card">
                    <h2>${T.features}</h2>
                    <ul class="pv-features">${details.features.map(f => `<li><i class="fas fa-check"></i><span>${f}</span></li>`).join('')}</ul>
                </div>` : ''}
            </section>` : ''}
            ${details.architecture ? `
            <section class="pv-block">
                <h2>${T.architecture}</h2>
                <div class="pv-arch">${details.architecture.map(a => `<div class="pv-arch-item"><h3>${a.label}</h3><p>${a.text}</p></div>`).join('')}</div>
            </section>` : ''}
            <section class="pv-block">
                <h2>${T.tour}</h2>
                <div class="pv-steps">${sections.join('')}</div>
            </section>
            ${details.challenges ? `
            <section class="pv-block">
                <h2>${T.challenges}</h2>
                <div class="pv-challenges">${details.challenges.map(c => `<div class="pv-challenge"><h3>${c.title}</h3><p>${c.text}</p></div>`).join('')}</div>
            </section>` : ''}
            ${details.learnings ? `
            <section class="pv-block pv-learnings">
                <h2>${T.learnings}</h2>
                <ul>${details.learnings.map(l => `<li><i class="fas fa-arrow-right"></i><span>${l}</span></li>`).join('')}</ul>
            </section>` : ''}
            <nav class="pv-pager">
                <button type="button" class="pv-pager-btn" data-slug="${prev.slug}">
                    <span>${T.prevProject}</span>
                    <strong>${prev.title}</strong>
                </button>
                <button type="button" class="pv-pager-btn next" data-slug="${next.slug}">
                    <span>${T.nextProject}</span>
                    <strong>${next.title}</strong>
                </button>
            </nav>
        </div>`;

    projectView.querySelector('.pv-topbar-title').textContent = project.title;
    currentProject = project;
    projectView.classList.add('open');
    projectView.scrollTop = 0;
    document.body.style.overflow = 'hidden';

    const hash = `#projet-${slug}`;
    if (push && location.hash !== hash) {
        history.pushState({ project: slug }, '', hash);
        projectPushed = true;
    } else if (!push && location.hash !== hash) {
        history.replaceState({ project: slug }, '', hash);
    }
}

function hideProject() {
    projectView.classList.remove('open');
    currentProject = null;
    document.body.style.overflow = '';
}

function closeProject() {
    if (projectPushed) {
        projectPushed = false;
        history.back();
    } else {
        hideProject();
        history.replaceState(null, '', '#projets');
    }
}

projectView.addEventListener('click', e => {
    if (e.target.closest('.pv-back, .pv-close')) return closeProject();
    if (e.target.closest('.pv-open-gallery')) return openGallery(currentProject.slug, currentProject.title);
    const shot = e.target.closest('[data-index]');
    if (shot) {
        openGallery(currentProject.slug, currentProject.title);
        showGalleryImage(Number(shot.dataset.index));
        return;
    }
    const pager = e.target.closest('.pv-pager-btn');
    if (pager) openProject(pager.dataset.slug, false);
});

document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && currentProject && !e.defaultPrevented) closeProject();
});

window.addEventListener('popstate', () => {
    const match = location.hash.match(/^#projet-(.+)$/);
    if (match) {
        openProject(match[1], false);
    } else if (currentProject) {
        projectPushed = false;
        hideProject();
    }
});

// Certificates grid
const certificatsGrid = document.querySelector('.certificats-grid');
const certificats = projectGalleries.certificats;
if (certificatsGrid && certificats) {
    certificatsGrid.innerHTML = certificats.images.map((cert, i) => `
        <button type="button" class="certificat-card reveal" data-index="${i}">
            <img src="${cert.thumb}" alt="${cert.caption}" loading="lazy">
            <span class="certificat-info">
                <span class="certificat-title">${cert.caption}</span>
                <span class="certificat-meta">${cert.issuer} · ${cert.date}</span>
            </span>
        </button>
    `).join('');
    certificatsGrid.querySelectorAll('.certificat-card').forEach(card => {
        revealObserver.observe(card);
        card.addEventListener('click', () => {
            openGallery('certificats', T.certificates);
            showGalleryImage(Number(card.dataset.index));
        });
    });
}

// Footer year
const footerYear = document.getElementById('footer-year');
if (footerYear) footerYear.textContent = new Date().getFullYear();

// Deep link to project case study
const initialProject = location.hash.match(/^#projet-(.+)$/);
if (initialProject) openProject(initialProject[1], false);
