document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.classList.add('js-anim');

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pad = (n) => String(n).padStart(2, '0');

    /* ---------- Menu fixo (mobile) ---------- */
    const navToggle = document.getElementById('nav-toggle');
    const siteNav = document.getElementById('site-nav');

    const closeNav = () => {
        if (!navToggle || !siteNav) return;
        siteNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Abrir menu');
    };

    if (navToggle && siteNav) {
        navToggle.addEventListener('click', () => {
            const isOpen = siteNav.classList.toggle('is-open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
            navToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
        });

        siteNav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', closeNav);
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') closeNav();
        });

        document.addEventListener('click', (event) => {
            if (!siteNav.classList.contains('is-open')) return;
            if (siteNav.contains(event.target) || navToggle.contains(event.target)) return;
            closeNav();
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 900) closeNav();
        });
    }

    /* ---------- Prévia dos projetos em vídeo ---------- */
    document.querySelectorAll('.project-card').forEach((card) => {
        const video = card.querySelector('.project-video');
        const hint = card.querySelector('.project-hint span');
        if (!video) return;

        const setPlaying = (state) => {
            card.classList.toggle('is-playing', state);
            if (hint) hint.textContent = state ? 'Reproduzindo' : 'Prévia';
        };

        const play = () => {
            const promise = video.play();
            if (promise && typeof promise.then === 'function') {
                promise.then(() => setPlaying(true)).catch(() => setPlaying(false));
            } else {
                setPlaying(true);
            }
        };

        const stop = () => {
            video.pause();
            try {
                video.currentTime = 0;
            } catch (error) {
                /* vídeo ainda sem metadados */
            }
            setPlaying(false);
        };

        // Mouse: reproduz ao passar o mouse; toque: alterna ao tocar/clicar
        card.addEventListener('pointerenter', (event) => {
            if (event.pointerType === 'mouse') play();
        });

        card.addEventListener('pointerleave', (event) => {
            if (event.pointerType === 'mouse') stop();
        });

        video.addEventListener('click', () => {
            if (video.paused) play();
            else stop();
        });

        video.addEventListener('keydown', (event) => {
            if (event.key === ' ' || event.key === 'Enter') {
                event.preventDefault();
                if (video.paused) play();
                else stop();
            }
        });
    });

    /* ---------- Copiar usuário do Discord ---------- */
    document.querySelectorAll('[data-copy]').forEach((button) => {
        const originalLabel = button.textContent.trim();

        button.addEventListener('click', async () => {
            const text = button.getAttribute('data-copy');
            let copied = false;

            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(text);
                    copied = true;
                }
            } catch (error) {
                copied = false;
            }

            if (!copied) {
                // Fallback para navegadores sem Clipboard API (inclusive via file://)
                const textarea = document.createElement('textarea');
                textarea.value = text;
                textarea.setAttribute('readonly', '');
                textarea.style.position = 'fixed';
                textarea.style.top = '-1000px';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.select();
                try {
                    copied = document.execCommand('copy');
                } catch (error) {
                    copied = false;
                }
                textarea.remove();
            }

            button.textContent = copied ? 'Copiado!' : text;
            button.classList.toggle('is-copied', copied);

            window.clearTimeout(button._copyTimer);
            button._copyTimer = window.setTimeout(() => {
                button.textContent = originalLabel;
                button.classList.remove('is-copied');
            }, 2200);
        });
    });

    /* ---------- Ano atual no rodapé ---------- */
    const yearEl = document.getElementById('ano-atual');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    /* ---------- Galeria masonry (alimentada por assets/js/galeria.js) ---------- */
    const galleryGrid = document.getElementById('galeria-grid');
    const galleryCount = document.getElementById('galeria-count');
    const galleryEmpty = document.getElementById('galeria-vazio');
    const galleryItems = (Array.isArray(window.GALERIA) ? window.GALERIA : [])
        .filter((item) => item && typeof item.src === 'string' && item.src.trim() !== '');

    const getTitle = (item, index) => (item.titulo && item.titulo.trim()) || `Arte ${pad(index + 1)}`;

    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxTag = document.getElementById('lightbox-tag');
    const lightboxIndex = document.getElementById('lightbox-index');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const lightboxClose = document.getElementById('lightbox-close');
    let currentArt = 0;
    let lastTrigger = null;

    const renderLightbox = () => {
        const item = galleryItems[currentArt];
        if (!item || !lightboxImg || !lightboxTitle || !lightboxTag || !lightboxIndex) return;
        const title = getTitle(item, currentArt);
        lightboxImg.src = item.src;
        lightboxImg.alt = item.alt || title;
        lightboxTitle.textContent = title;
        if (item.tag) {
            lightboxTag.textContent = item.tag;
            lightboxTag.hidden = false;
        } else {
            lightboxTag.hidden = true;
        }
        lightboxIndex.textContent = `${pad(currentArt + 1)} / ${pad(galleryItems.length)}`;
    };

    const openLightbox = (index, trigger) => {
        if (!lightbox) return;
        currentArt = (index + galleryItems.length) % galleryItems.length;
        lastTrigger = trigger || null;
        renderLightbox();
        if (typeof lightbox.showModal === 'function') lightbox.showModal();
        else lightbox.setAttribute('open', '');
        document.body.classList.add('lightbox-open');
    };

    const moveLightbox = (step) => {
        if (!galleryItems.length) return;
        currentArt = (currentArt + step + galleryItems.length) % galleryItems.length;
        renderLightbox();
    };

    const closeLightbox = () => {
        if (!lightbox || !lightbox.open) return;
        if (typeof lightbox.close === 'function') {
            lightbox.close();
        } else {
            lightbox.removeAttribute('open');
            lightbox.dispatchEvent(new Event('close'));
        }
    };

    if (lightbox) {
        lightbox.addEventListener('close', () => {
            document.body.classList.remove('lightbox-open');
            if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
        });

        lightbox.addEventListener('click', (event) => {
            if (event.target === lightbox) closeLightbox();
        });

        lightbox.addEventListener('keydown', (event) => {
            if (event.key === 'ArrowRight') {
                event.preventDefault();
                moveLightbox(1);
            } else if (event.key === 'ArrowLeft') {
                event.preventDefault();
                moveLightbox(-1);
            }
        });

        if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
        if (lightboxPrev) lightboxPrev.addEventListener('click', () => moveLightbox(-1));
        if (lightboxNext) lightboxNext.addEventListener('click', () => moveLightbox(1));

        if (galleryItems.length <= 1) {
            if (lightboxPrev) lightboxPrev.hidden = true;
            if (lightboxNext) lightboxNext.hidden = true;
        }
    }

    if (galleryGrid) {
        if (!galleryItems.length) {
            galleryGrid.hidden = true;
            if (galleryEmpty) galleryEmpty.hidden = false;
            if (galleryCount) galleryCount.textContent = '00 artes';
        } else {
            if (galleryEmpty) galleryEmpty.hidden = true;
            if (galleryCount) {
                galleryCount.textContent = `${pad(galleryItems.length)} ${galleryItems.length === 1 ? 'arte' : 'artes'}`;
            }

            const fragment = document.createDocumentFragment();

            galleryItems.forEach((item, index) => {
                const title = getTitle(item, index);

                const figure = document.createElement('figure');
                figure.className = 'masonry-item reveal';
                figure.style.setProperty('--reveal-delay', `${Math.min(index * 45, 360)}ms`);

                const openButton = document.createElement('button');
                openButton.type = 'button';
                openButton.className = 'masonry-open';
                openButton.setAttribute('aria-label', `Ampliar arte: ${title}`);

                const image = document.createElement('img');
                image.src = item.src;
                image.alt = item.alt || title;
                image.loading = 'lazy';
                image.decoding = 'async';
                if (Number(item.w) > 0 && Number(item.h) > 0) {
                    // Reserva a proporção antes da imagem carregar (evita layout shift)
                    image.width = Number(item.w);
                    image.height = Number(item.h);
                }

                image.addEventListener('error', () => {
                    figure.classList.add('is-error');
                    image.remove();
                    openButton.innerHTML = '<span class="masonry-error">Imagem não encontrada<br>Verifique o caminho em galeria.js</span>';
                    openButton.disabled = true;
                    openButton.setAttribute('aria-label', `Imagem não encontrada: ${title}`);
                });

                openButton.appendChild(image);
                openButton.addEventListener('click', () => openLightbox(index, openButton));

                const caption = document.createElement('figcaption');
                caption.className = 'masonry-caption';

                const indexEl = document.createElement('span');
                indexEl.className = 'masonry-index';
                indexEl.setAttribute('aria-hidden', 'true');
                indexEl.textContent = pad(index + 1);

                const infoEl = document.createElement('span');
                infoEl.className = 'masonry-info';

                const titleEl = document.createElement('strong');
                titleEl.className = 'masonry-title';
                titleEl.textContent = title;
                infoEl.appendChild(titleEl);

                if (item.tag) {
                    const tagEl = document.createElement('span');
                    tagEl.className = 'masonry-tag';
                    tagEl.textContent = item.tag;
                    infoEl.appendChild(tagEl);
                }

                caption.append(indexEl, infoEl);
                figure.append(openButton, caption);
                fragment.appendChild(figure);
            });

            galleryGrid.appendChild(fragment);
        }
    }

    /* ---------- Revelação suave ao rolar ---------- */
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !reduceMotion) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });

        revealEls.forEach((el) => revealObserver.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    /* ---------- Cabeçalho, scroll spy e barra de progresso ---------- */
    const header = document.querySelector('.site-header');
    const progressBar = document.getElementById('scroll-progress-bar');
    const toTopButton = document.getElementById('scroll-to-top');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const sections = navLinks
        .map((link) => document.getElementById(link.dataset.section))
        .filter(Boolean);

    const updateOnScroll = () => {
        const root = document.documentElement;
        const scrollY = window.scrollY || root.scrollTop || 0;
        const viewportHeight = root.clientHeight || window.innerHeight;
        const documentHeight = root.scrollHeight;
        const maxScroll = Math.max(1, documentHeight - viewportHeight);

        if (header) header.classList.toggle('is-scrolled', scrollY > 12);

        if (progressBar) {
            const progress = Math.min(100, Math.max(0, (scrollY / maxScroll) * 100));
            progressBar.style.width = `${progress.toFixed(2)}%`;
        }

        if (toTopButton) {
            toTopButton.classList.toggle('is-visible', scrollY > viewportHeight * 0.25);
        }

        const headerHeight = header ? header.offsetHeight : 0;
        const probe = scrollY + headerHeight + Math.min(viewportHeight * 0.3, 200);
        let activeId = '';

        sections.forEach((section) => {
            const top = section.getBoundingClientRect().top + scrollY;
            if (top <= probe) activeId = section.id;
        });

        if (sections.length && scrollY + viewportHeight >= documentHeight - 2) {
            activeId = sections[sections.length - 1].id;
        }

        navLinks.forEach((link) => {
            const isActive = link.dataset.section === activeId;
            link.classList.toggle('is-active', isActive);
            if (isActive) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    };

    let scrollTicking = false;
    const requestScrollUpdate = () => {
        if (scrollTicking) return;
        scrollTicking = true;
        window.requestAnimationFrame(() => {
            updateOnScroll();
            scrollTicking = false;
        });
    };

    window.addEventListener('scroll', requestScrollUpdate, { passive: true });
    window.addEventListener('resize', requestScrollUpdate);
    window.addEventListener('load', updateOnScroll);
    updateOnScroll();

    if (toTopButton) {
        toTopButton.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
        });
    }
});
