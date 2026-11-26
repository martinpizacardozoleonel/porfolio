/**
 * DataLoader - Fetches and validates JSON project data with caching
 */
class DataLoader {
  constructor() {
    this.cache = new Map();
    this.basePath = './projects-data/';
    // Datos incluidos en línea: permiten abrir el portafolio con file://
    this.inlineData = (typeof window !== 'undefined' && window.PROJECTS_DATA) || null;
  }

  /**
   * Loads project data from JSON file
   * @param {string} projectId - Unique project identifier
   * @returns {Promise<Object>} - Project data object
   */
  async loadProject(projectId) {
    // Check cache first
    if (this.cache.has(projectId)) {
      return this.cache.get(projectId);
    }

    try {
      let data;

      // Preferir los datos en línea (funciona con file:// sin CORS)
      if (this.inlineData && Object.prototype.hasOwnProperty.call(this.inlineData, projectId)) {
        data = this.inlineData[projectId];
      } else {
        // Fallback para cuando se sirve por HTTP
        const response = await fetch(`${this.basePath}${projectId}.json`);

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        data = await response.json();
      }

      // Validate schema
      this.validateProjectData(data);
      
      // Cache result
      this.cache.set(projectId, data);
      
      return data;
    } catch (error) {
      console.error(`Failed to load project ${projectId}:`, error);
      throw error;
    }
  }

  /**
   * Validates project data against expected schema
   * @param {Object} data - Project data to validate
   * @throws {Error} - If validation fails
   * @returns {boolean} - True if valid
   */
  validateProjectData(data) {
    // Required fields
    const required = ['id', 'name', 'category', 'shortDescription', 
                      'detailedExplanation', 'technologies', 'images'];
    
    for (const field of required) {
      if (!(field in data)) {
        throw new Error(`Missing required field: ${field}`);
      }
    }

    // Type validations
    if (!Array.isArray(data.technologies)) {
      throw new Error('technologies must be an array');
    }

    if (!Array.isArray(data.images)) {
      throw new Error('images must be an array');
    }

    // Validate relative paths in images
    for (const imagePath of data.images) {
      if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
        throw new Error('Image paths must be relative, not absolute URLs');
      }
    }

    return true;
  }

  /**
   * Clears the cache
   */
  clearCache() {
    this.cache.clear();
  }

  /**
   * Gets cache size
   * @returns {number} - Number of cached projects
   */
  getCacheSize() {
    return this.cache.size;
  }
}
