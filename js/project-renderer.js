/**
 * ProjectRenderer - Renders project content in the side panel
 */
class ProjectRenderer {
  constructor(panelElement) {
    this.panel = panelElement;
    this.sanitizer = new ContentSanitizer();
    this.carousel = null;
  }

  /**
   * Renders complete project data into panel
   * @param {Object} projectData - Project data from JSON
   */
  render(projectData) {
    // Clear existing content
    const contentArea = this.panel.querySelector('.panel-content');
    if (!contentArea) return;
    
    contentArea.innerHTML = '';

    // Render components in order with stagger delay data attributes
    this.renderHeader(projectData, contentArea, 0);
    this.renderCarousel(projectData, contentArea, 1);
    this.renderDescription(projectData, contentArea, 2);
    this.renderDetailedExplanation(projectData, contentArea, 3);
    this.renderTechnologies(projectData, contentArea, 4);
    this.renderLinks(projectData, contentArea, 5);
  }

  /**
   * Renders header with category and title
   */
  renderHeader(data, container, staggerIndex) {
    const header = document.createElement('div');
    header.className = 'panel-header panel-content-item';
    header.style.transitionDelay = `${staggerIndex * 100}ms`;
    
    const category = document.createElement('span');
    category.className = 'panel-category';
    category.textContent = data.category;
    
    const title = document.createElement('h2');
    title.className = 'panel-title';
    title.id = 'panel-title';
    title.textContent = this.sanitizer.escapeHtml(data.name);
    
    header.appendChild(category);
    header.appendChild(title);
    container.appendChild(header);
  }

  /**
   * Renders image carousel
   */
  renderCarousel(data, container, staggerIndex) {
    if (!data.images || data.images.length === 0) return;
    
    const carouselWrapper = document.createElement('div');
    carouselWrapper.className = 'carousel-wrapper panel-content-item';
    carouselWrapper.style.transitionDelay = `${staggerIndex * 100}ms`;
    
    // Clean up previous carousel if exists
    if (this.carousel) {
      this.carousel.destroy();
    }
    
    // Initialize carousel component
    this.carousel = new CarouselComponent(data.images, carouselWrapper);
    this.carousel.render();
    
    container.appendChild(carouselWrapper);
  }

  /**
   * Renders short description
   */
  renderDescription(data, container, staggerIndex) {
    const desc = document.createElement('p');
    desc.className = 'panel-description panel-content-item';
    desc.style.transitionDelay = `${staggerIndex * 100}ms`;
    desc.textContent = this.sanitizer.escapeHtml(data.shortDescription);
    container.appendChild(desc);
  }

  /**
   * Renders detailed technical explanation
   */
  renderDetailedExplanation(data, container, staggerIndex) {
    const section = document.createElement('div');
    section.className = 'panel-section panel-content-item';
    section.style.transitionDelay = `${staggerIndex * 100}ms`;
    
    const heading = document.createElement('h3');
    heading.textContent = 'Detalles Técnicos';
    
    const content = document.createElement('p');
    content.className = 'panel-explanation';
    content.textContent = this.sanitizer.escapeHtml(data.detailedExplanation);
    
    section.appendChild(heading);
    section.appendChild(content);
    container.appendChild(section);
  }

  /**
   * Renders technology tags
   */
  renderTechnologies(data, container, staggerIndex) {
    if (!data.technologies || data.technologies.length === 0) return;
    
    const section = document.createElement('div');
    section.className = 'panel-section panel-content-item';
    section.style.transitionDelay = `${staggerIndex * 100}ms`;
    
    const heading = document.createElement('h3');
    heading.textContent = 'Tecnologías Utilizadas';
    
    const tags = document.createElement('div');
    tags.className = 'tech-tags';
    
    for (const tech of data.technologies) {
      const tag = document.createElement('span');
      tag.className = 'tech-tag';
      tag.textContent = this.sanitizer.escapeHtml(tech);
      tags.appendChild(tag);
    }
    
    section.appendChild(heading);
    section.appendChild(tags);
    container.appendChild(section);
  }

  /**
   * Renders external links
   */
  renderLinks(data, container, staggerIndex) {
    if (!data.links || data.links.length === 0) return;
    
    const section = document.createElement('div');
    section.className = 'panel-section panel-content-item';
    section.style.transitionDelay = `${staggerIndex * 100}ms`;
    
    const heading = document.createElement('h3');
    heading.textContent = 'Enlaces';
    
    const linksContainer = document.createElement('div');
    linksContainer.className = 'panel-links';
    
    for (const link of data.links) {
      const anchor = document.createElement('a');
      anchor.href = this.sanitizer.sanitizeUrl(link.url);
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.className = 'panel-link';
      
      // Add icon based on link type
      const icon = this.getLinkIcon(link.type);
      anchor.innerHTML = `${icon} ${this.sanitizer.escapeHtml(link.label)}`;
      
      linksContainer.appendChild(anchor);
    }
    
    section.appendChild(heading);
    section.appendChild(linksContainer);
    container.appendChild(section);
  }

  /**
   * Gets SVG icon for link type
   */
  getLinkIcon(type) {
    const icons = {
      demo: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><path d="M15 3h6v6"/><path d="M10 14L21 3"/></svg>',
      github: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>',
      live: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>',
      documentation: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg>'
    };
    return icons[type] || icons.demo;
  }

  /**
   * Cleanup method
   */
  destroy() {
    if (this.carousel) {
      this.carousel.destroy();
      this.carousel = null;
    }
  }
}
