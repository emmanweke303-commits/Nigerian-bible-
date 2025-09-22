/**
 * Nigerian Bible App - Main Application
 * Handles overall app functionality and navigation
 */

class NigerianBibleApp {
    constructor() {
        // DOM elements
        this.navLinks = document.querySelectorAll('.main-nav a');
        this.sections = document.querySelectorAll('.section-content');
        this.searchForm = document.getElementById('searchForm');
        this.searchInput = document.getElementById('searchInput');
        this.searchResults = document.getElementById('searchResults');
        this.nightModeToggle = document.getElementById('nightModeToggle');
        
        // State
        this.currentSection = 'bible';
        this.isDarkMode = false;
        
        this.init();
    }
    
    init() {
        // Add event listeners for navigation
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = link.getAttribute('data-section');
                this.navigateToSection(section);
            });
        });
        
        // Add event listener for search form
        if (this.searchForm) {
            this.searchForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.performSearch();
            });
        }
        
        // Add event listener for night mode toggle
        if (this.nightModeToggle) {
            this.nightModeToggle.addEventListener('click', () => {
                this.toggleNightMode();
            });
        }
        
        // Load saved preferences
        this.loadSavedPreferences();
        
        // Initialize with default section
        this.navigateToSection(this.currentSection);
    }
    
    navigateToSection(section) {
        // Update active state on navigation links
        this.navLinks.forEach(link => {
            if (link.getAttribute('data-section') === section) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
        
        // Show the selected section and hide others
        this.sections.forEach(sectionElement => {
            if (sectionElement.id === `${section}-section`) {
                sectionElement.classList.add('active');
            } else {
                sectionElement.classList.remove('active');
            }
        });
        
        // Update current section
        this.currentSection = section;
        
        // Save preference
        localStorage.setItem('currentSection', section);
    }
    
    performSearch() {
        const query = this.searchInput.value.trim();
        if (!query) return;
        
        // Clear previous results
        this.searchResults.innerHTML = '';
        
        // Get current language
        const currentLanguage = window.languageSwitcher ? window.languageSwitcher.getCurrentLanguage() : 'english';
        
        // In a real app, we would search the Bible content for the query
        // For this demo, we'll just show some sample results
        
        // Show loading indicator
        const loadingElement = document.createElement('div');
        loadingElement.className = 'search-loading';
        
        const loadingText = {
            english: 'Searching...',
            hausa: 'Ana bincike...',
            yoruba: 'Ń ṣàwárí...',
            igbo: 'Na-achọ...'
        };
        
        loadingElement.textContent = loadingText[currentLanguage];
        this.searchResults.appendChild(loadingElement);
        
        // Simulate search delay
        setTimeout(() => {
            // Remove loading indicator
            this.searchResults.removeChild(loadingElement);
            
            // Sample search results
            const sampleResults = [
                {
                    reference: 'John 3:16',
                    text: {
                        english: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.',
                        hausa: 'Gama Allah ya ƙaunaci duniya sosai, har ya ba da Ɗansa haifaffe guda ɗaya, domin duk wanda ya gaskata da shi kada yă hallaka, sai dai yă sami rai madawwami.',
                        yoruba: 'Nítorí pé Ọlọ́run fẹ́ aráyé tó bẹ́ẹ̀ gẹ́ẹ́, tí ó fi ọmọ rẹ̀ kan ṣoṣo fún ni, kí ẹnikẹ́ni tí ó bá gbà á gbọ́ má bà á ṣègbé, bí kò ṣe kí ó ní ìyè àìnípẹ̀kun.',
                        igbo: 'N\'ihi na Chineke huru uwa n\'anya otua, na O nyere Ọkpara Ọ muru nanị Ya, ka onye ọ bula nke kwere na Ya ghara ila n\'iyi, kama ka o nwee ndu ebighi ebi.'
                    }
                },
                {
                    reference: 'Psalm 23:1',
                    text: {
                        english: 'The LORD is my shepherd; I shall not want.',
                        hausa: 'Ubangiji ne mai kiwona; Ba zan rasa kome ba.',
                        yoruba: 'Olúwa ni olùṣọ́-àgùntàn mi; Èmi kì yóò ṣe aláìní.',
                        igbo: 'Onye-nwe bu onye nche aturu m; Agaghi m enwe mkpa.'
                    }
                },
                {
                    reference: 'Genesis 1:1',
                    text: {
                        english: 'In the beginning God created the heaven and the earth.',
                        hausa: 'A farko Allah ya halicci sama da ƙasa.',
                        yoruba: 'Ni ipilẹṣẹ Ọlọrun dá ọrun on ilẹ.',
                        igbo: 'Na mbu Chineke kere elu-igwe na uwa.'
                    }
                }
            ];
            
            // Display results
            if (sampleResults.length > 0) {
                const resultsHeading = document.createElement('h3');
                
                const headingText = {
                    english: 'Search Results',
                    hausa: 'Sakamakon Bincike',
                    yoruba: 'Àwọn Èsì Àwárí',
                    igbo: 'Nsoputara Nchọcha'
                };
                
                resultsHeading.textContent = headingText[currentLanguage];
                this.searchResults.appendChild(resultsHeading);
                
                sampleResults.forEach(result => {
                    const resultElement = document.createElement('div');
                    resultElement.className = 'search-result';
                    
                    const referenceElement = document.createElement('div');
                    referenceElement.className = 'result-reference';
                    referenceElement.textContent = this.translateReference(result.reference, currentLanguage);
                    
                    const textElement = document.createElement('div');
                    textElement.className = 'result-text';
                    textElement.textContent = result.text[currentLanguage] || result.text.english;
                    
                    resultElement.appendChild(referenceElement);
                    resultElement.appendChild(textElement);
                    
                    this.searchResults.appendChild(resultElement);
                });
            } else {
                const noResultsElement = document.createElement('p');
                
                const noResultsText = {
                    english: 'No results found for your search.',
                    hausa: 'Ba a sami sakamakon bincike ba.',
                    yoruba: 'Kò sí èsì tí a rí fún àwárí rẹ.',
                    igbo: 'Ọ dịghị nsoputara a hụrụ maka nchọcha gị.'
                };
                
                noResultsElement.textContent = noResultsText[currentLanguage];
                this.searchResults.appendChild(noResultsElement);
            }
        }, 1000);
    }
    
    translateReference(reference, language) {
        // Translate Bible references to the selected language
        // For example, "John 3:16" to "Yohanna 3:16" in Hausa
        
        const bookTranslations = {
            'Genesis': { hausa: 'Farawa', yoruba: 'Genesisi', igbo: 'Jenesis' },
            'Psalm': { hausa: 'Zabura', yoruba: 'Orin Dafidi', igbo: 'Abụ Ọma' },
            'John': { hausa: 'Yohanna', yoruba: 'Johanu', igbo: 'Jon' }
        };
        
        if (language === 'english') return reference;
        
        // Extract book name and chapter/verse
        const parts = reference.split(' ');
        const bookName = parts[0];
        const chapterVerse = parts.slice(1).join(' ');
        
        // Check if we have a translation for this book
        if (bookTranslations[bookName] && bookTranslations[bookName][language]) {
            return `${bookTranslations[bookName][language]} ${chapterVerse}`;
        }
        
        // Return original if no translation available
        return reference;
    }
    
    toggleNightMode() {
        this.isDarkMode = !this.isDarkMode;
        
        if (this.isDarkMode) {
            document.body.classList.add('night-mode');
            this.nightModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            document.body.classList.remove('night-mode');
            this.nightModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
        
        // Save preference
        localStorage.setItem('darkMode', this.isDarkMode ? 'true' : 'false');
    }
    
    loadSavedPreferences() {
        // Load saved section
        const savedSection = localStorage.getItem('currentSection');
        if (savedSection) {
            this.currentSection = savedSection;
        }
        
        // Load dark mode preference
        const darkMode = localStorage.getItem('darkMode');
        if (darkMode === 'true') {
            this.isDarkMode = true;
            document.body.classList.add('night-mode');
            if (this.nightModeToggle) {
                this.nightModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            }
        }
    }
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.nigerianBibleApp = new NigerianBibleApp();
});