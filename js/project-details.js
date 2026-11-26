/**
 * SidePanelController - Main controller for project details side panel
 */
class SidePanelController {
  constructor(options = {}) {
    this.panelElement = null;
    this.overlayElement = null;
    this.isOpen = false;
    this.currentProjectId = null;
    this.animationDuration = options.animationDuration || 300;
    
    // Initialize sub-components
    this.dataLoader = new DataLoader();
    this.renderer = null;
    this.accessibilityManager = null;
    
    // Create panel and overlay
    this.createPanelHTML();
  }

  /**
   * Creates the panel and overlay DOM structure
   */
  createPanelHTML() {
    // Create overlay
    this.overlayElement = document.createElement('div');
    this.overlayElement.className = 'project-panel-overlay';
    this.overlayElement.addEventListener('click', () => this.close());
    document.body.appendChild(this.overlayElement);
    
    // Create panel
    this.panelElement = document.createElement('div');
    this.panelElement.className = 'project-side-panel';
    this.panelElement.setAttribute('role', 'dialog');
    this.panelElement.setAttribute('aria-modal', 'true');
    this.panelElement.setAttribute('aria-labelledby', 'panel-title');
    
    // Close button
    const closeBtn = document.createElement('button');
    closeBtn.className = 'panel-close';
    closeBtn.setAttribute('aria-label', 'Cerrar panel de detalles');
    closeBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>`;
    closeBtn.addEventListener('click', () => this.close());
    this.panelElement.appendChild(closeBtn);
    
    // Content area
    const contentArea = document.createElement('div');
    contentArea.className = 'panel-content';
    this.panelElement.appendChild(contentArea);
    
    document.body.appendChild(this.panelElement);
    
    // Initialize renderer and accessibility manager
    this.renderer = new ProjectRenderer(this.panelElement);
    this.accessibilityManager = new AccessibilityManager(this.panelElement);
    
    // Add Escape key handler
    this.escapeKeyHandler = (event) => this.handleEscapeKey(event);
    document.addEventListener('keydown', this.escapeKeyHandler);
  }

  /**
   * Opens the panel with project data
   * @param {string} projectId - Project identifier
   */
  async open(projectId) {
    if (this.isOpen) return;
    
    try {
      // Show loading state
      const contentArea = this.panelElement.querySelector('.panel-content');
      contentArea.innerHTML = '<div class="panel-loading">Cargando proyecto...</div>';
      
      // Fetch project data
      const projectData = await this.dataLoader.loadProject(projectId);
      
      // Render content
      this.renderer.render(projectData);
      
      // Apply enter animation to content items
      requestAnimationFrame(() => {
        const items = this.panelElement.querySelectorAll('.panel-content-item');
        items.forEach(item => {
          item.classList.add('panel-content-enter');
        });
      });
      
      // Animate panel in
      this.isOpen = true;
      this.currentProjectId = projectId;
      
      // Prevent body scroll
      document.body.classList.add('panel-open');
      
      // Show overlay
      this.overlayElement.classList.add('active');
      
      // Show panel
      requestAnimationFrame(() => {
        this.panelElement.classList.add('active');
      });
      
      // Setup accessibility
      this.accessibilityManager.onPanelOpen();
      
    } catch (error) {
      console.error('Failed to open project details:', error);
      
      // Show error in panel
      const contentArea = this.panelElement.querySelector('.panel-content');
      contentArea.innerHTML = `
        <div class="panel-error">
          <h3>Error al cargar el proyecto</h3>
          <p>No se pudo cargar la información del proyecto. Por favor, intenta nuevamente.</p>
          <button class="btn" onclick="sidePanelController.close()">Cerrar</button>
        </div>
      `;
      
      // Still show the panel with error message
      this.isOpen = true;
      document.body.classList.add('panel-open');
      this.overlayElement.classList.add('active');
      this.panelElement.classList.add('active');
    }
  }

  /**
   * Closes the panel
   */
  close() {
    if (!this.isOpen) return;
    
    // Fade out content first
    const items = this.panelElement.querySelectorAll('.panel-content-item');
    items.forEach(item => {
      item.classList.remove('panel-content-enter');
      item.classList.add('panel-content-exit');
    });
    
    // Wait a bit then close panel
    setTimeout(() => {
      // Hide panel
      this.panelElement.classList.remove('active');
      
      // Hide overlay
      this.overlayElement.classList.remove('active');
      
      // Restore body scroll after animation
      setTimeout(() => {
        document.body.classList.remove('panel-open');
        
        // Clear content
        const contentArea = this.panelElement.querySelector('.panel-content');
        contentArea.innerHTML = '';
        
        this.isOpen = false;
        this.currentProjectId = null;
      }, this.animationDuration);
      
      // Restore focus
      this.accessibilityManager.onPanelClose();
      
      // Cleanup renderer
      this.renderer.destroy();
      
    }, 150); // Quick fade out before slide
  }

  /**
   * Handles Escape key press
   */
  handleEscapeKey(event) {
    if (event.key === 'Escape' && this.isOpen) {
      this.close();
    }
  }

  /**
   * Cleanup method
   */
  destroy() {
    if (this.escapeKeyHandler) {
      document.removeEventListener('keydown', this.escapeKeyHandler);
    }
    
    if (this.renderer) {
      this.renderer.destroy();
    }
    
    if (this.panelElement) {
      this.panelElement.remove();
    }
    
    if (this.overlayElement) {
      this.overlayElement.remove();
    }
  }
}

// Global controller instance
let sidePanelController;

/**
 * Initializes project details feature
 */
function initProjectDetails() {
  // Create side panel controller instance
  sidePanelController = new SidePanelController({
    animationDuration: 300
  });
  
  console.log('Project details feature initialized');
}

/**
 * Opens project details panel
 * @param {string} projectId - Project identifier
 */
async function openProjectDetails(projectId) {
  if (!sidePanelController) {
    console.error('Project details not initialized');
    return;
  }
  
  try {
    await sidePanelController.open(projectId);
  } catch (error) {
    console.error('Failed to open project details:', error);
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initProjectDetails);
} else {
  initProjectDetails();
}
