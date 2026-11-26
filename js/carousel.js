/**
 * CarouselComponent - Image carousel with navigation and touch support
 */
class CarouselComponent {
  constructor(images, containerElement) {
    this.images = images;
    this.container = containerElement;
    this.currentIndex = 0;
    this.touchStartX = 0;
    this.touchEndX = 0;
    this.carouselElement = null;
  }

  /**
   * Renders the carousel HTML structure
   */
  render() {
    // Create carousel HTML structure
    const isSingleImage = this.images.length === 1;
    const carouselClass = isSingleImage ? 'project-carousel carousel-single' : 'project-carousel';
    
    this.carouselElement = document.createElement('div');
    this.carouselElement.className = carouselClass;
    
    const carouselContainer = document.createElement('div');
    carouselContainer.className = 'carousel-container';
    
    // Previous button
    if (!isSingleImage) {
      const prevBtn = document.createElement('button');
      prevBtn.className = 'carousel-btn carousel-prev';
      prevBtn.setAttribute('aria-label', 'Imagen anterior');
      prevBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>`;
      prevBtn.addEventListener('click', () => this.prev());
      carouselContainer.appendChild(prevBtn);
    }
    
    // Images container
    const imagesWrapper = document.createElement('div');
    imagesWrapper.className = 'carousel-images';
    
    this.images.forEach((imagePath, index) => {
      const img = document.createElement('img');
      img.src = `IMG/${imagePath}`;
      img.alt = `Captura de proyecto ${index + 1}`;
      img.loading = 'lazy';
      img.className = index === 0 ? 'carousel-image active' : 'carousel-image';
      img.addEventListener('error', () => this.handleImageError(img));
      imagesWrapper.appendChild(img);
    });
    
    carouselContainer.appendChild(imagesWrapper);
    
    // Next button
    if (!isSingleImage) {
      const nextBtn = document.createElement('button');
      nextBtn.className = 'carousel-btn carousel-next';
      nextBtn.setAttribute('aria-label', 'Siguiente imagen');
      nextBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>`;
      nextBtn.addEventListener('click', () => this.next());
      carouselContainer.appendChild(nextBtn);
    }
    
    this.carouselElement.appendChild(carouselContainer);
    
    // Counter
    if (!isSingleImage) {
      const counter = document.createElement('div');
      counter.className = 'carousel-counter';
      counter.setAttribute('aria-live', 'polite');
      counter.setAttribute('aria-atomic', 'true');
      counter.innerHTML = `<span class="current">1</span> / <span class="total">${this.images.length}</span>`;
      this.carouselElement.appendChild(counter);
    }
    
    this.container.appendChild(this.carouselElement);
    
    // Set up event listeners
    if (!isSingleImage) {
      this.setupKeyboardNavigation();
      this.setupTouchNavigation();
      this.updateNavigationState();
    }
  }

  /**
   * Navigate to next image
   */
  next() {
    if (this.currentIndex < this.images.length - 1) {
      this.goToImage(this.currentIndex + 1);
    }
  }

  /**
   * Navigate to previous image
   */
  prev() {
    if (this.currentIndex > 0) {
      this.goToImage(this.currentIndex - 1);
    }
  }

  /**
   * Go to specific image index
   * @param {number} index - Target image index
   */
  goToImage(index) {
    if (index < 0 || index >= this.images.length) return;
    
    // Hide current image
    const currentImg = this.carouselElement.querySelector('.carousel-image.active');
    if (currentImg) {
      currentImg.classList.remove('active');
    }
    
    // Show new image
    const images = this.carouselElement.querySelectorAll('.carousel-image');
    images[index].classList.add('active');
    
    this.currentIndex = index;
    
    // Update counter
    const currentSpan = this.carouselElement.querySelector('.carousel-counter .current');
    if (currentSpan) {
      currentSpan.textContent = index + 1;
    }
    
    this.updateNavigationState();
  }

  /**
   * Updates navigation button states based on current position
   */
  updateNavigationState() {
    const prevBtn = this.carouselElement.querySelector('.carousel-prev');
    const nextBtn = this.carouselElement.querySelector('.carousel-next');
    
    if (prevBtn) {
      prevBtn.disabled = this.currentIndex === 0;
    }
    
    if (nextBtn) {
      nextBtn.disabled = this.currentIndex === this.images.length - 1;
    }
  }

  /**
   * Sets up keyboard navigation (arrow keys)
   */
  setupKeyboardNavigation() {
    this.keyboardHandler = (event) => {
      if (event.key === 'ArrowLeft') {
        this.prev();
      } else if (event.key === 'ArrowRight') {
        this.next();
      }
    };
    
    document.addEventListener('keydown', this.keyboardHandler);
  }

  /**
   * Sets up touch swipe navigation for mobile
   */
  setupTouchNavigation() {
    const imagesWrapper = this.carouselElement.querySelector('.carousel-images');
    
    imagesWrapper.addEventListener('touchstart', (e) => {
      this.touchStartX = e.touches[0].clientX;
    }, { passive: true });
    
    imagesWrapper.addEventListener('touchend', (e) => {
      this.touchEndX = e.changedTouches[0].clientX;
      this.handleSwipe();
    }, { passive: true });
  }

  /**
   * Handles touch swipe gestures
   */
  handleSwipe() {
    const swipeThreshold = 50; // Minimum distance for swipe
    const diff = this.touchStartX - this.touchEndX;
    
    if (Math.abs(diff) < swipeThreshold) return;
    
    if (diff > 0) {
      // Swipe left - next image
      this.next();
    } else {
      // Swipe right - previous image
      this.prev();
    }
  }

  /**
   * Handles image load errors
   * @param {HTMLImageElement} img - Image element that failed to load
   */
  handleImageError(img) {
    img.onerror = null; // Prevent infinite loop
    img.alt = 'Imagen no disponible';
    img.classList.add('image-error');
    // Set a placeholder SVG
    img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"%3E%3Crect width="400" height="300" fill="%23rgba(255,255,255,0.03)"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="monospace" font-size="14" fill="%23rgba(228,228,237,0.3)"%3EImagen no disponible%3C/text%3E%3C/svg%3E';
  }

  /**
   * Cleanup method to remove event listeners
   */
  destroy() {
    if (this.keyboardHandler) {
      document.removeEventListener('keydown', this.keyboardHandler);
    }
  }
}
