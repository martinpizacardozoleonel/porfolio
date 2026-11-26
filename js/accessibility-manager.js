/**
 * AccessibilityManager - Manages focus and keyboard navigation in side panel
 */
class AccessibilityManager {
  constructor(panelElement) {
    this.panel = panelElement;
    this.previousFocus = null;
    this.focusableElements = [];
    this.tabKeyHandler = null;
  }

  /**
   * Called when panel opens
   */
  onPanelOpen() {
    // Store element that triggered panel
    this.previousFocus = document.activeElement;
    
    // Get all focusable elements in panel
    this.updateFocusableElements();
    
    // Set focus to close button
    const closeBtn = this.panel.querySelector('.panel-close');
    if (closeBtn) {
      setTimeout(() => closeBtn.focus(), 350); // After animation
    }
    
    // Add focus trap
    this.tabKeyHandler = (event) => this.handleTabKey(event);
    this.panel.addEventListener('keydown', this.tabKeyHandler);
  }

  /**
   * Called when panel closes
   */
  onPanelClose() {
    // Return focus to trigger element
    if (this.previousFocus && this.previousFocus.focus) {
      setTimeout(() => {
        if (this.previousFocus && this.previousFocus.focus) {
          this.previousFocus.focus();
        }
      }, 50);
    }
    
    // Remove focus trap
    if (this.tabKeyHandler) {
      this.panel.removeEventListener('keydown', this.tabKeyHandler);
      this.tabKeyHandler = null;
    }
  }

  /**
   * Updates list of focusable elements
   */
  updateFocusableElements() {
    const selector = 'a[href], button:not([disabled]), input:not([disabled]), ' +
                     'textarea:not([disabled]), select:not([disabled]), ' +
                     '[tabindex]:not([tabindex="-1"])';
    
    this.focusableElements = Array.from(
      this.panel.querySelectorAll(selector)
    );
  }

  /**
   * Handles Tab key for focus trapping
   */
  handleTabKey(event) {
    if (event.key !== 'Tab') return;

    // Update focusable elements in case DOM changed
    this.updateFocusableElements();

    if (this.focusableElements.length === 0) {
      event.preventDefault();
      return;
    }

    const firstElement = this.focusableElements[0];
    const lastElement = this.focusableElements[this.focusableElements.length - 1];

    if (event.shiftKey) {
      // Shift + Tab (backwards)
      if (document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      }
    } else {
      // Tab (forwards)
      if (document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }
  }
}
