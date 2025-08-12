/**
 * Manages the search functionality for the phrases tab.
 */
const PhraseSearch = {
    init() {
        const searchInput = document.getElementById('phrase-search');
        if (!searchInput) {
            return;
        }

        searchInput.addEventListener('input', this.filterPhrases);
    },

    filterPhrases(event) {
        const searchTerm = event.target.value.toLowerCase().trim();
        const phraseItems = document.querySelectorAll('.phrase-item');
        const phraseCategories = document.querySelectorAll('.phrase-category');

        phraseItems.forEach(item => {
            const italianText = item.querySelector('.phrase-italian').textContent.toLowerCase();
            const translations = Array.from(item.querySelectorAll('.phrase-lang')).map(lang => lang.textContent.toLowerCase());
            const fullText = [italianText, ...translations].join(' ');

            if (fullText.includes(searchTerm)) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });

        // Hide category titles if all phrases within are hidden
        phraseCategories.forEach(category => {
            const visibleItems = category.querySelectorAll('.phrase-item[style*="display: flex"]');
            if (visibleItems.length > 0) {
                category.style.display = 'block';
            } else {
                category.style.display = 'none';
            }
        });
    }
};

export default PhraseSearch;
