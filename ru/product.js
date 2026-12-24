// Case studies and legacy portfolio entries
const products = {
    ...caseStudies,
    ...projects
};

// Get product ID from URL
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id') || 'tugrik';

// Load product data
const product = Object.hasOwn(products, productId) ? products[productId] : null;

// Lightbox state
let previousFocus;
let lightboxInitialized = false;
let lightboxImages = [];
let lightboxIndex = 0;
let lightboxTouchStartX = 0;
let lightboxTouchStartY = 0;

function isMobileViewport() {
    return window.matchMedia && window.matchMedia('(max-width: 768px)').matches;
}

// Function to load product data
function loadProductData() {
    if (!product) {
        location.replace('portfolio.html');
        return;
    }

    // Update page title
    document.title = `${product.title} — кейс FRIDRIX STUDIO`;
    
    document.querySelector('meta[name="description"]').setAttribute('content', product.description);
    document.querySelector('meta[property="og:title"]').setAttribute('content', document.title);
    document.querySelector('meta[property="og:description"]').setAttribute('content', product.description);
    const pageUrl = `https://fridrixstudio.ru/product.html?id=${productId}`;
    document.querySelector('link[rel="canonical"]').setAttribute('href', pageUrl);
    document.querySelector('meta[property="og:url"]').setAttribute('content', pageUrl);
    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage && product.concept) {
        const cover = product.cover || `../img/cases/${productId}-desktop.webp`;
        ogImage.setAttribute('content', /^https?:/.test(cover) ? cover : 'https://fridrixstudio.ru/' + encodeURI(cover));
    }

    const order = 'tugrik polka vexel 10 9 20 15 27 36 22 23 26 17 12 28 29 30 34'.split(' ');
    const next = order[(order.indexOf(productId) + 1) % order.length];
    document.querySelector('.next-project-link').setAttribute('href', `product.html?id=${next}`);
    if (product.concept) {
        initLightboxOnce();
        renderCaseStudy(productId, product, products[next].title, openLightbox);
        return;
    }

    const categoryEl = document.getElementById('productCategory');
    const titleEl = document.getElementById('productTitle');
    const clientEl = document.getElementById('productClient');
    const yearEl = document.getElementById('productYear');
    const roleEl = document.getElementById('productRole');
    const priceContainer = document.getElementById('productPriceContainer');
    const priceEl = document.getElementById('productPrice');
    const descriptionEl = document.getElementById('productDescription');
    const solutionEl = document.getElementById('productSolution');
    const tasksList = document.getElementById('productTasks');
    
    if (categoryEl) categoryEl.textContent = product.category;
    if (titleEl) titleEl.textContent = product.title;
    clientEl.textContent = product.client;
    yearEl.textContent = product.year;
    if (roleEl) roleEl.textContent = product.role;
    if (descriptionEl) descriptionEl.textContent = product.description;
    if (solutionEl) solutionEl.textContent = product.solution;

    if (priceContainer && priceEl && product.price) {
        priceEl.textContent = product.price;
        priceContainer.style.display = 'flex';
    } else if (priceContainer) {
        priceContainer.style.display = 'none';
    }
    
    if (tasksList) {
        tasksList.innerHTML = '';
        product.tasks.forEach(task => {
            const li = document.createElement('li');
            li.textContent = task;
            tasksList.appendChild(li);
        });
    }
    
    // Show link if available
    const linkContainer = document.getElementById('productLinkContainer');
    const productLink = document.getElementById('productLink');
    if (product.link && linkContainer && productLink) {
        productLink.setAttribute('href', product.link);
        productLink.setAttribute('target', '_blank');
        productLink.setAttribute('rel', 'noopener noreferrer');
        linkContainer.style.display = 'block';
    } else if (linkContainer) {
        linkContainer.style.display = 'none';
    }

    // Show PDFs if available
    const pdfContainer = document.getElementById('productPdfContainer');
    const pdfList = document.getElementById('pdfList');
    const pdfItems = Array.isArray(product.pdfs) ? product.pdfs : (product.pdf ? [{ title: 'PDF', file: product.pdf }] : []);
    const imageDocumentItems = Array.isArray(product.imageDocuments) ? product.imageDocuments : [];
    if (pdfContainer && pdfList && (pdfItems.length > 0 || imageDocumentItems.length > 0)) {
        const renderedPdfs = pdfItems.map((item, idx) => {
            const safeTitle = item.title || `PDF ${idx + 1}`;
            const file = item.file;
            const iframeSrc = `${file}#toolbar=0&navpanes=0&scrollbar=1`;
            return `
                <div class="pdf-item">
                    <div class="pdf-item-header">
                        <h3 class="pdf-item-title">${safeTitle}</h3>
                        <a href="${file}" target="_blank" rel="noopener noreferrer" class="detail-link">Открыть PDF →</a>
                    </div>
                    <div class="pdf-viewer-wrapper">
                        <iframe src="${iframeSrc}" title="${safeTitle}" loading="lazy"></iframe>
                    </div>
                </div>
            `;
        }).join('');
        const renderedImageDocuments = imageDocumentItems.map((item, idx) => {
            const safeTitle = item.title || `Документ ${idx + 1}`;
            const file = item.file;
            return `
                <div class="pdf-item image-document-item">
                    <div class="pdf-item-header">
                        <h3 class="pdf-item-title">${safeTitle}</h3>
                        <a href="${file}" target="_blank" rel="noopener noreferrer" class="detail-link">Открыть изображение →</a>
                    </div>
                    <div class="image-document-viewer">
                        <img src="${file}" alt="${safeTitle}" loading="lazy">
                    </div>
                </div>
            `;
        }).join('');
        pdfList.innerHTML = renderedPdfs + renderedImageDocuments;
        pdfContainer.style.display = 'block';
    } else if (pdfContainer) {
        pdfContainer.style.display = 'none';
        if (pdfList) pdfList.innerHTML = '';
    }
    
    // Update hero (image / apps / video)
    const heroImageContainer = document.getElementById('productHeroImage');
    const heroSection = heroImageContainer ? heroImageContainer.closest('.product-hero') : null;
    if (heroSection instanceof HTMLElement) {
        heroSection.style.display = product.imageGridFirst ? 'none' : '';
    }
    if (heroImageContainer && !product.imageGridFirst) {
        if (product.vimeoUrl) {
            const link = document.createElement('a');
            link.href = product.vimeoUrl;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.className = 'btn btn--ghost';
            link.textContent = 'Открыть на Vimeo ↗';
            heroImageContainer.classList.add('video-link');
            heroImageContainer.append(link);
        } else if (product.heroImages && product.heroImages.length > 0) {
            const useSingleForMobileApps = product.category === 'ПРИЛОЖЕНИЯ' && isMobileViewport() && product.image;
            if (useSingleForMobileApps) {
                // Apps on mobile: show only ONE image to avoid breaking layout
                heroImageContainer.classList.remove('multi-hero');
                heroImageContainer.classList.remove('video-hero');
                heroImageContainer.innerHTML = '';
                heroImageContainer.style.background = '';
                heroImageContainer.style.border = '';
                heroImageContainer.classList.add('app-hero');
                heroImageContainer.style.backgroundImage = 'none';
                heroImageContainer.innerHTML = `<img src="${product.image}" alt="${product.title}" class="app-hero-img">`;
            } else {
                heroImageContainer.classList.add('multi-hero');
                heroImageContainer.classList.remove('video-hero');
                heroImageContainer.classList.remove('app-hero');
                heroImageContainer.style.backgroundImage = 'none';
                heroImageContainer.style.border = 'none';
                heroImageContainer.style.background = 'transparent';
                heroImageContainer.innerHTML = product.heroImages.map(img => `<img src="${img}" class="hero-multi-img">`).join('');
            }
        } else if (product.image) {
            heroImageContainer.classList.remove('multi-hero');
            heroImageContainer.classList.remove('video-hero');
            heroImageContainer.classList.remove('app-hero');
            heroImageContainer.innerHTML = '';
            heroImageContainer.style.background = '';
            heroImageContainer.style.border = '';
            heroImageContainer.style.backgroundImage = `url('${product.image}')`;
            heroImageContainer.style.backgroundSize = 'contain';
            heroImageContainer.style.backgroundPosition = 'center';
            heroImageContainer.style.backgroundRepeat = 'no-repeat';
        }
    }

    // Setup hero preview thumbnails (optional)
    if (product.imageGridFirst) {
        setupHeroPreview(null, heroImageContainer, product.image);
    } else if (product.category === 'ПРИЛОЖЕНИЯ' && isMobileViewport()) {
        // Hide preview thumbs for apps on mobile
        setupHeroPreview(null, heroImageContainer, product.image);
    } else {
        setupHeroPreview(product.previewImages, heroImageContainer, product.image);
    }
    initLightboxOnce();
    if (!product.vimeoUrl && !product.imageGridFirst) wireLightboxForCurrentProduct(heroImageContainer);
    
    // Setup gallery or slider
    const galleryContainer = document.getElementById('galleryContainer');
    const productSlider = document.getElementById('productSlider');
    const productGallerySection = document.getElementById('productGallery');
    
    if (product.imageGridFirst && Array.isArray(product.images) && product.images.length > 0) {
        const contentSection = document.querySelector('.product-content');
        if (productGallerySection && contentSection && productGallerySection.nextElementSibling !== contentSection) {
            contentSection.parentNode.insertBefore(productGallerySection, contentSection);
        }
        if (productGallerySection) productGallerySection.style.display = 'block';
        if (productSlider) productSlider.style.display = 'none';
        renderCaptionedImageGrid(product.images, galleryContainer);
    } else if ((product.category === 'ПРИЛОЖЕНИЯ' || product.hideGallery) && productGallerySection) {
        // Hide gallery section for apps and for projects that opt-out (e.g. when gallery is shown in hero)
        productGallerySection.style.display = 'none';
    } else if (product.images && product.images.length > 0) {
        if (productGallerySection) productGallerySection.style.display = 'block';
        // Show slider for projects with multiple images
        if (galleryContainer) {
            galleryContainer.innerHTML = '';
            galleryContainer.className = 'product-gallery-container';
            galleryContainer.style.display = 'none';
        }
        if (productSlider) {
            productSlider.style.display = 'block';
            setupSlider(product.images);
        }
    } else {
        // No gallery assets: hide gallery section (avoid empty placeholders)
        if (productGallerySection) productGallerySection.style.display = 'none';
        if (productSlider) productSlider.style.display = 'none';
        if (galleryContainer) {
            galleryContainer.innerHTML = '';
            galleryContainer.style.display = 'none';
        }
    }
    

}

// Load product data when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadProductData);
} else {
    loadProductData();
}

function getImageCaption(src) {
    const fileName = decodeURIComponent(String(src).split('/').pop() || '');
    return fileName.replace(/\.[^.]+$/, '');
}

function renderCaptionedImageGrid(images, galleryContainer) {
    if (!galleryContainer || !Array.isArray(images)) return;

    galleryContainer.innerHTML = '';
    galleryContainer.className = 'product-gallery-container product-gallery-container--captioned';
    galleryContainer.style.display = 'grid';

    images.forEach((image, index) => {
        const figure = document.createElement('figure');
        figure.className = 'captioned-gallery-item';

        const img = document.createElement('img');
        img.src = image;
        img.alt = getImageCaption(image);
        img.loading = 'lazy';
        enableKeyboardZoom(img, img.alt);
        img.addEventListener('click', () => openLightbox(images, index));

        const caption = document.createElement('figcaption');
        caption.textContent = getImageCaption(image);

        figure.appendChild(img);
        figure.appendChild(caption);
        galleryContainer.appendChild(figure);
    });
}

// Slider functionality
function setupSlider(images) {
    const sliderTrack = document.getElementById('sliderTrack');
    const sliderDots = document.getElementById('sliderDots');
    const sliderPrev = document.getElementById('sliderPrev');
    const sliderNext = document.getElementById('sliderNext');
    
    if (!sliderTrack || !sliderDots) return;
    
    let currentSlide = 0;
    
    // Clear existing content
    sliderTrack.innerHTML = '';
    sliderDots.innerHTML = '';
    
    // Create slider items
    images.forEach((image, index) => {
        const item = document.createElement('div');
        item.className = 'slider-item';
        item.style.backgroundImage = `url('${image}')`;
        enableKeyboardZoom(item, `Слайд ${index + 1}`);
        item.addEventListener('click', () => openLightbox(images, index));
        sliderTrack.appendChild(item);
        
        // Create dot
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', `Слайд ${index + 1}`);
        dot.className = 'slider-dot' + (index === 0 ? ' active' : '');
        dot.addEventListener('click', () => goToSlide(index));
        sliderDots.appendChild(dot);
    });
    
    function goToSlide(index) {
        currentSlide = index;
        sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        sliderTrack.querySelectorAll('.slider-item').forEach((item, i) => { item.setAttribute('tabindex', i === currentSlide ? '0' : '-1'); });
        // Update dots
        const dots = sliderDots.querySelectorAll('.slider-dot');
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
            dot.setAttribute('aria-pressed', String(i === currentSlide));
        });
        
        // Update buttons
        sliderPrev?.toggleAttribute('disabled', currentSlide === 0);
        sliderNext?.toggleAttribute('disabled', currentSlide === images.length - 1);
    }
    
    function nextSlide() {
        if (currentSlide < images.length - 1) {
            goToSlide(currentSlide + 1);
        }
    }
    
    function prevSlide() {
        if (currentSlide > 0) {
            goToSlide(currentSlide - 1);
        }
    }
    
    // Event listeners
    if (sliderNext) {
        sliderNext.addEventListener('click', nextSlide);
    }
    if (sliderPrev) {
        sliderPrev.addEventListener('click', prevSlide);
    }
    
    // Initialize
    goToSlide(0);
    
    // Auto-play (optional)
    // setInterval(() => {
    //     if (currentSlide < images.length - 1) {
    //         nextSlide();
    //     } else {
    //         goToSlide(0);
    //     }
    // }, 5000);
}

// Hero preview thumbnails (under main preview)
function setupHeroPreview(images, heroImageContainer, currentImage) {
    const previewWrapper = document.getElementById('productHeroPreview');
    const track = document.getElementById('heroPreviewTrack');
    const prevBtn = document.getElementById('heroPreviewPrev');
    const nextBtn = document.getElementById('heroPreviewNext');

    if (!previewWrapper || !track || !prevBtn || !nextBtn || !heroImageContainer) return;

    if (!Array.isArray(images) || images.length <= 1) {
        previewWrapper.style.display = 'none';
        track.innerHTML = '';
        return;
    }

    let currentIndex = Math.max(0, images.indexOf(currentImage));

    track.innerHTML = '';
    const thumbButtons = images.map((src, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'hero-preview-thumb' + (idx === currentIndex ? ' active' : '');
        btn.setAttribute('aria-label', `Изображение ${idx + 1}`);
        btn.innerHTML = `<img src="${src}" alt="">`;
        btn.addEventListener('click', () => setCurrent(idx));
        track.appendChild(btn);
        return btn;
    });

    function setCurrent(idx) {
        currentIndex = idx;
        heroImageContainer.style.backgroundImage = `url('${images[currentIndex]}')`;
        thumbButtons.forEach((b, i) => b.classList.toggle('active', i === currentIndex));
        const active = thumbButtons[currentIndex];
        if (active && track.contains(document.activeElement)) active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }

    prevBtn.onclick = () => setCurrent((currentIndex - 1 + images.length) % images.length);
    nextBtn.onclick = () => setCurrent((currentIndex + 1) % images.length);

    previewWrapper.style.display = 'flex';
    setCurrent(currentIndex);
}

function initLightboxOnce() {
    if (lightboxInitialized) return;
    const lightbox = document.getElementById('lightbox');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');
    const content = document.getElementById('lightboxContent');

    if (!lightbox || !closeBtn || !prevBtn || !nextBtn || !content) return;

    const onClose = () => closeLightbox();
    closeBtn.addEventListener('click', onClose);

    // Click outside image closes
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    prevBtn.addEventListener('click', () => showLightboxIndex(lightboxIndex - 1));
    nextBtn.addEventListener('click', () => showLightboxIndex(lightboxIndex + 1));

    // Keyboard controls
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('open')) return;
        if (e.key === 'Tab') {
            const controls = Array.from(lightbox.querySelectorAll('button')).filter(button => !button.disabled);
            const next = controls.findIndex(button => button === document.activeElement) + (e.shiftKey ? -1 : 1);
            controls[(next + controls.length) % controls.length].focus();
            e.preventDefault();
        }
        if (e.key === 'Escape') return closeLightbox();
        if (content.classList.contains('magnified') && ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) {
            e.preventDefault();
            content.scrollBy({left: e.key === 'ArrowLeft' ? -100 : e.key === 'ArrowRight' ? 100 : 0,
                              top: e.key === 'ArrowUp' ? -100 : e.key === 'ArrowDown' ? 100 : 0});
            return;
        }
        if (e.key === 'ArrowLeft') return showLightboxIndex(lightboxIndex - 1);
        if (e.key === 'ArrowRight') return showLightboxIndex(lightboxIndex + 1);
    });

    // Swipe on mobile
    content.addEventListener('touchstart', (e) => {
        const t = e.touches && e.touches[0];
        if (!t) return;
        lightboxTouchStartX = t.clientX;
        lightboxTouchStartY = t.clientY;
    }, { passive: true });

    content.addEventListener('touchend', (e) => {
        if (content.classList.contains('magnified')) return;
        const t = e.changedTouches && e.changedTouches[0];
        if (!t) return;
        const dx = t.clientX - lightboxTouchStartX;
        const dy = t.clientY - lightboxTouchStartY;
        // Horizontal swipe only
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
            if (dx > 0) showLightboxIndex(lightboxIndex - 1);
            else showLightboxIndex(lightboxIndex + 1);
        }
    }, { passive: true });

    lightboxInitialized = true;
}

function openLightbox(images, startIndex = 0) {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox || !Array.isArray(images) || images.length === 0) return;
    lightboxImages = images.slice();
    lightboxIndex = Math.max(0, Math.min(startIndex, lightboxImages.length - 1));
    previousFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    lightbox.classList.add('open');
    lightbox.inert = false;
    showLightboxIndex(lightboxIndex);
    lightbox.querySelectorAll('.lightbox-nav').forEach(button => { button.toggleAttribute('disabled', images.length === 1); });
    document.getElementById('lightboxClose').focus();
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.inert = true;
    document.body.style.overflow = '';
    previousFocus?.focus({ preventScroll: true });
}

function showLightboxIndex(nextIndex) {
    const viewport = document.getElementById('lightboxContent');
    viewport.classList.remove('magnified');
    const scale = document.getElementById('studyScale');
    if (scale) {
        scale.textContent = 'Увеличить +';
        scale.setAttribute('aria-pressed', 'false');
    }
    /** @type {HTMLImageElement} */
    let img = viewport.querySelector('img');
    if (!img) {
        img = new Image();
        img.id = 'lightboxImage';
        img.className = 'lightbox-image';
        document.getElementById('lightboxContent').append(img);
    }
    if (!img || !Array.isArray(lightboxImages) || lightboxImages.length === 0) return;
    const len = lightboxImages.length;
    lightboxIndex = (nextIndex % len + len) % len;
    img.src = lightboxImages[lightboxIndex];
    img.alt = `${product.title}, изображение ${lightboxIndex + 1} из ${len}`;
}

function enableKeyboardZoom(element, label) {
    element.tabIndex = 0;
    element.setAttribute('role', 'button');
    element.setAttribute('aria-label', 'Увеличить изображение. ' + label);
    element.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            element.click();
        }
    });
}

function wireLightboxForCurrentProduct(heroImageContainer) {
    if (!heroImageContainer) return;

    // For multi-hero images (apps), bind clicks on actual <img>
    const heroImgs = heroImageContainer.querySelectorAll('.hero-multi-img');
    if (heroImgs && heroImgs.length > 0) {
        const imgs = Array.from(heroImgs).map(el => el.getAttribute('src')).filter(Boolean);
        heroImgs.forEach((el, idx) => {
            el.alt = `${product.title}, экран ${idx + 1}`;
            enableKeyboardZoom(el, el.alt);
            el.style.cursor = 'pointer';
            el.addEventListener('click', () => openLightbox(imgs, idx));
        });
        return;
    }

    // For hero preview projects: use previewImages if present, else fallback
    const images = Array.isArray(product.previewImages) && product.previewImages.length > 0
        ? product.previewImages
        : (Array.isArray(product.images) && product.images.length > 0 ? product.images : (product.image ? [product.image] : []));

    if (images.length === 0) return;

    // Click on hero opens lightbox. Try to match current background image to index.
    enableKeyboardZoom(heroImageContainer, product.title);
    heroImageContainer.style.cursor = 'pointer';
    heroImageContainer.onclick = () => {
        const bg = heroImageContainer.style.backgroundImage || '';
        const match = bg.match(/url\(['"]?(.*?)['"]?\)/i);
        const innerImg = heroImageContainer.querySelector('img');
        const current = (match && match[1])
            ? match[1]
            : (innerImg && innerImg.getAttribute('src') ? innerImg.getAttribute('src') : images[0]);
        const idx = Math.max(0, images.indexOf(current));
        openLightbox(images, idx);
    };

    // Also make thumbs clickable (they already switch hero; lightbox opens by clicking big hero)
}

