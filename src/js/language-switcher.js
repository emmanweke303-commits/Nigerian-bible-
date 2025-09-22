/**
 * Nigerian Bible App - Language Switcher
 * Handles language switching functionality for the app
 */

class LanguageSwitcher {
    constructor() {
        this.currentLanguage = 'hausa'; // Default language
        this.languageButtons = document.querySelectorAll('.language-btn');
        this.languageElements = document.querySelectorAll('[data-lang]');
        
        this.init();
    }
    
    init() {
        // Add event listeners to language buttons
        this.languageButtons.forEach(button => {
            button.addEventListener('click', () => {
                const language = button.getAttribute('data-lang');
                this.switchLanguage(language);
            });
        });
        
        // Initialize with default language
        this.updateLanguageUI();
    }
    
    switchLanguage(language) {
        if (this.currentLanguage === language) return;
        
        // Update current language
        this.currentLanguage = language;
        
        // Update UI to reflect language change
        this.updateLanguageUI();
        
        // Update Bible content based on language
        this.updateBibleContent();
        
        // Save language preference to localStorage
        localStorage.setItem('preferredLanguage', language);
        
        // Dispatch custom event for other components to respond to language change
        const event = new CustomEvent('languageChanged', { detail: { language } });
        document.dispatchEvent(event);
    }
    
    updateLanguageUI() {
        // Update active state on language buttons
        this.languageButtons.forEach(button => {
            const buttonLang = button.getAttribute('data-lang');
            if (buttonLang === this.currentLanguage) {
                button.classList.add('active');
            } else {
                button.classList.remove('active');
            }
        });
        
        // Update UI elements with language-specific text
        this.updateUIText();
    }
    
    updateUIText() {
        // Update navigation items
        const navTexts = {
            bible: {
                english: 'Bible',
                hausa: 'Littafi Mai-Tsarki',
                yoruba: 'Bíbélì',
                igbo: 'Bible'
            },
            plans: {
                english: 'Reading Plans',
                hausa: 'Tsarin Karatu',
                yoruba: 'Àwọn Ètò Kíkà',
                igbo: 'Atụmatụ Ịgụ'
            },
            search: {
                english: 'Search',
                hausa: 'Bincike',
                yoruba: 'Àwárí',
                igbo: 'Chọọ'
            },
            notes: {
                english: 'Notes',
                hausa: 'Bayani',
                yoruba: 'Àkọsílẹ̀',
                igbo: 'Ndetu'
            }
        };
        
        // Update navigation text
        document.querySelectorAll('.main-nav a').forEach(link => {
            const section = link.getAttribute('data-section');
            if (section && navTexts[section]) {
                link.textContent = navTexts[section][this.currentLanguage];
            }
        });
        
        // Update section headings
        const sectionHeadings = {
            'plans-section': {
                english: 'Reading Plans',
                hausa: 'Tsarin Karatu',
                yoruba: 'Àwọn Ètò Kíkà',
                igbo: 'Atụmatụ Ịgụ'
            },
            'search-section': {
                english: 'Search the Bible',
                hausa: 'Binciken Littafi Mai-Tsarki',
                yoruba: 'Àwárí nínú Bíbélì',
                igbo: 'Chọọ na Bible'
            },
            'notes-section': {
                english: 'My Notes & Highlights',
                hausa: 'Bayani Na & Fitattun Abubuwa',
                yoruba: 'Àkọsílẹ̀ Mi & Àwọn Àmì',
                igbo: 'Ndetu M & Mkpọsa'
            }
        };
        
        // Update section headings
        Object.keys(sectionHeadings).forEach(sectionId => {
            const heading = document.querySelector(`#${sectionId} h2`);
            if (heading) {
                heading.textContent = sectionHeadings[sectionId][this.currentLanguage];
            }
        });
        
        // Update search placeholder
        const searchPlaceholders = {
            english: 'Enter keywords or reference (e.g., love, John 3:16)',
            hausa: 'Shigar da kalmomi ko aya (misali, ƙauna, Yahaya 3:16)',
            yoruba: 'Tẹ àwọn ọ̀rọ̀ tàbí ìtọ́kasí (f.a., ìfẹ́, Jòhánù 3:16)',
            igbo: 'Tinye okwu ma ọ bụ ihe mmata (dịka, ịhụnanya, Jọn 3:16)'
        };
        
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.placeholder = searchPlaceholders[this.currentLanguage];
        }
        
        // Update search button text
        const searchButtonTexts = {
            english: 'Search',
            hausa: 'Bincike',
            yoruba: 'Àwárí',
            igbo: 'Chọọ'
        };
        
        const searchButton = document.querySelector('.search-btn');
        if (searchButton) {
            // Keep the icon and update only the text
            const icon = searchButton.querySelector('i');
            searchButton.innerHTML = '';
            if (icon) searchButton.appendChild(icon);
            searchButton.innerHTML += ' ' + searchButtonTexts[this.currentLanguage];
        }
        
        // Update footer text
        const footerTitle = document.querySelector('.footer-title');
        if (footerTitle) {
            const footerTitles = {
                english: 'Nigerian Bible App',
                hausa: 'Manhajin Littafi Mai-Tsarki na Nijeriya',
                yoruba: 'Ìwé Bíbélì Nàìjíríà',
                igbo: 'Ngwa Ọrụ Bible Nigeria'
            };
            footerTitle.textContent = footerTitles[this.currentLanguage];
        }
        
        // Update footer description
        const footerDescription = document.querySelector('.footer-section p');
        if (footerDescription) {
            const descriptions = {
                english: 'Access the Bible in Nigeria\'s major languages: Hausa, Yoruba, and Igbo. Read, listen, and study God\'s Word anywhere.',
                hausa: 'Samun damar Littafi Mai-Tsarki a harsuna manya na Nijeriya: Hausa, Yoruba, da Igbo. Karanta, saurara, ka kuma koya Kalmar Allah a ko\'ina.',
                yoruba: 'Wọlé sí Bíbélì ní àwọn èdè Nàìjíríà: Hausa, Yorùbá, àti Igbo. Ka, gbọ́, kí o sì kọ́ Ọ̀rọ̀ Ọlọ́run níbikíbi.',
                igbo: 'Nweta Bible n\'asụsụ ndị buru ibu na Naịjirịa: Hausa, Yoruba, na Igbo. Gụọ, ṅaa ntị, mụkwaa Okwu Chineke n\'ebe ọ bụla.'
            };
            footerDescription.textContent = descriptions[this.currentLanguage];
        }
        
        // Update quick links
        const quickLinkTexts = {
            home: {
                english: 'Home',
                hausa: 'Gida',
                yoruba: 'Ilé',
                igbo: 'Ụlọ'
            },
            about: {
                english: 'About',
                hausa: 'Game da Mu',
                yoruba: 'Nípa Wa',
                igbo: 'Maka Anyị'
            },
            help: {
                english: 'Help',
                hausa: 'Taimako',
                yoruba: 'Ìrànlọ́wọ́',
                igbo: 'Enyemaka'
            },
            privacy: {
                english: 'Privacy Policy',
                hausa: 'Manufar Sirri',
                yoruba: 'Ìlànà Àṣírí',
                igbo: 'Iwu Nzuzo'
            }
        };
        
        const quickLinks = document.querySelectorAll('.footer-links li a');
        if (quickLinks.length >= 4) {
            quickLinks[0].textContent = quickLinkTexts.home[this.currentLanguage];
            quickLinks[1].textContent = quickLinkTexts.about[this.currentLanguage];
            quickLinks[2].textContent = quickLinkTexts.help[this.currentLanguage];
            quickLinks[3].textContent = quickLinkTexts.privacy[this.currentLanguage];
        }
        
        // Update copyright text
        const copyright = document.querySelector('.copyright p');
        if (copyright) {
            const copyrightTexts = {
                english: '© 2025 Nigerian Bible App. All rights reserved.',
                hausa: '© 2025 Manhajin Littafi Mai-Tsarki na Nijeriya. Duk hakkin mallaka.',
                yoruba: '© 2025 Ìwé Bíbélì Nàìjíríà. Gbogbo ẹ̀tọ́ wà ní pàtàkì.',
                igbo: '© 2025 Ngwa Ọrụ Bible Nigeria. Ikike niile echekwabara.'
            };
            copyright.textContent = copyrightTexts[this.currentLanguage];
        }
    }
    
    updateBibleContent() {
        // This will be implemented in bible-reader.js
        // Here we just dispatch an event for the Bible reader to handle
        const event = new CustomEvent('updateBibleContent', { 
            detail: { language: this.currentLanguage } 
        });
        document.dispatchEvent(event);
    }
    
    // Get the current language
    getCurrentLanguage() {
        return this.currentLanguage;
    }
    
    // Load saved language preference from localStorage
    loadSavedLanguage() {
        const savedLanguage = localStorage.getItem('preferredLanguage');
        if (savedLanguage) {
            this.switchLanguage(savedLanguage);
        }
    }
}

// Initialize the language switcher when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.languageSwitcher = new LanguageSwitcher();
    
    // Load saved language preference
    window.languageSwitcher.loadSavedLanguage();
});