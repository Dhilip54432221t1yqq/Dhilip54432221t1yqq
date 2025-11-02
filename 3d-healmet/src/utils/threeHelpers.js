import { Color } from 'three';

/**
 * Convert hex color to Three.js Color object
 * @param {string} hex - Hex color string (e.g., '#ff0000')
 * @returns {Color} Three.js Color object
 */
export const hexToColor = (hex) => {
  return new Color(hex);
};

/**
 * Apply colors to mesh materials
 * @param {THREE.Mesh} mesh - The mesh to apply colors to
 * @param {Object} colorMap - Object mapping material names/indices to colors
 */
export const applyColorsToMesh = (mesh, colorMap) => {
  if (!mesh || !mesh.material) return;

  if (Array.isArray(mesh.material)) {
    mesh.material.forEach((material, index) => {
      if (colorMap[index]) {
        material.color.set(colorMap[index]);
      }
    });
  } else {
    // If there's a name property, try to match by name
    if (mesh.name && colorMap[mesh.name]) {
      mesh.material.color.set(colorMap[mesh.name]);
    } else if (colorMap.default) {
      mesh.material.color.set(colorMap.default);
    }
  }
};

/**
 * Recursively traverse scene and apply colors
 * @param {THREE.Object3D} object - The object to traverse
 * @param {Object} colorMap - Object mapping material names to colors
 */
export const applyColorsRecursive = (object, colorMap) => {
  if (!object) return;

  object.traverse((child) => {
    if (child.isMesh) {
      const meshName = child.name.toLowerCase();
      
      // Match common helmet part names
      if (meshName.includes('shell') || meshName.includes('body')) {
        if (colorMap.shell) {
          child.material.color.set(colorMap.shell);
        }
      } else if (meshName.includes('visor')) {
        if (colorMap.visor) {
          child.material.color.set(colorMap.visor);
          // Make visor semi-transparent
          child.material.transparent = true;
          child.material.opacity = 0.7;
        }
      } else if (meshName.includes('trim') || meshName.includes('accent')) {
        if (colorMap.trim) {
          child.material.color.set(colorMap.trim);
        }
      } else if (meshName.includes('logo') || meshName.includes('brand')) {
        if (colorMap.logo) {
          child.material.color.set(colorMap.logo);
        }
      }
    }
  });
};

