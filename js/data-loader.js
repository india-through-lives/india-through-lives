/* ========================================= INDIA THROUGH LIVES COMMON DATA LOADER ========================================= */

(function () { const cache = {};

async function loadJSON(filePath) { if (cache[filePath]) { return cache[filePath]; } try { const response = await fetch(filePath); if (!response.ok) { throw new Error( `Unable to load ${filePath}: ${response.status}` ); } const data = await response.json(); cache[filePath] = data; return data; } catch (error) { console.error("ITL Data Error:", error); throw error; } } async function getBySlug(filePath, slug) { const data = await loadJSON(filePath); return data.find(item => item.slug === slug) || null; } async function getAll(filePath) { return await loadJSON(filePath); } window.ITLData = { loadJSON, getBySlug, getAll }; 

})();

