// =====================================
// INDIA THROUGH LIVES
// Dynamic Personality Engine
// =====================================

const DATA_URL = "./data/personalities.json";

let allPersonalities = [];

// DOM Elements
const personalityGrid = document.getElementById("personalityGrid");
const searchInput = document.getElementById("personalitySearch");
const categoryFilter = document.getElementById("categoryFilter");

// Load personality database
async function loadPersonalities() {
    try {
        const response = await fetch(DATA_URL);

        if (!response.ok) {
            throw new Error("Unable to load personality database");
        }

        allPersonalities = await response.json();

        displayPersonalities(allPersonalities);
        populateCategories();

    } catch (error) {
        console.error("Database Error:", error);

        if (personalityGrid) {
            personalityGrid.innerHTML =
                "<p>Unable to load personalities. Please try again later.</p>";
        }
    }
}

// Generate personality cards
function displayPersonalities(personalities) {

    if (!personalityGrid) return;

    if (personalities.length === 0) {
        personalityGrid.innerHTML =
            "<p>No personalities found.</p>";
        return;
    }

    personalityGrid.innerHTML = personalities.map(person => {

        const imageContent = person.image
            ? `<img src="${escapeHTML(person.image)}"
                    alt="${escapeHTML(person.name)}"
                    loading="lazy">`
            : `<div class="person-placeholder">✦</div>`;

        return `
            <article class="person-card">

                <div class="person-image">
                    ${imageContent}
                </div>

                <div class="person-info">

                    <span class="person-category">
                        ${escapeHTML(person.category)}
                    </span>

                    <h3>${escapeHTML(person.name)}</h3>

                    <p>${escapeHTML(person.shortDescription)}</p>

                    <div class="person-years">
                        ${escapeHTML(person.birth)}
                        –
                        ${escapeHTML(person.death || "Present")}
                    </div>

                    <a href="profile.html?slug=${encodeURIComponent(person.slug)}"
                       class="profile-button">
                        Explore Profile →
                    </a>

                </div>

            </article>
        `;

    }).join("");
}

// Populate category dropdown
function populateCategories() {

    if (!categoryFilter) return;

    const categories = [
        ...new Set(allPersonalities.map(person => person.category))
    ].sort();

    categoryFilter.innerHTML =
        `<option value="">All Categories</option>` +
        categories.map(category =>
            `<option value="${escapeHTML(category)}">
                ${escapeHTML(category)}
            </option>`
        ).join("");
}

// Search personalities
function searchPersonalities() {

    const query = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const selectedCategory = categoryFilter
        ? categoryFilter.value
        : "";

    const filtered = allPersonalities.filter(person => {

        const searchableText = [
            person.name,
            person.category,
            person.era,
            person.shortDescription,
            ...(person.tags || [])
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(query);

        const matchesCategory =
            !selectedCategory ||
            person.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayPersonalities(filtered);
}

// Escape text before inserting database values into HTML
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Event listeners
if (searchInput) {
    searchInput.addEventListener("input", searchPersonalities);
}

if (categoryFilter) {
    categoryFilter.addEventListener("change", searchPersonalities);
}

// Start engine
loadPersonalities();
