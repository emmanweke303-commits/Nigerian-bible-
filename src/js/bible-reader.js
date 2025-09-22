/**
 * Nigerian Bible App - Bible Reader
 * Handles Bible content display, navigation, and audio playback
 */

class BibleReader {
    constructor() {
        // DOM elements
        this.bookSelect = document.getElementById('book-select');
        this.chapterSelect = document.getElementById('chapter-select');
        this.chapterTitle = document.querySelector('.chapter-title');
        this.chapterText = document.querySelector('.chapter-text');
        this.prevButton = document.getElementById('prevChapter');
        this.nextButton = document.getElementById('nextChapter');
        this.playPauseBtn = document.getElementById('playPauseBtn');
        this.audioProgress = document.getElementById('audioProgress');
        this.audioTimeDisplay = document.getElementById('audioTime');
        
        // State
        this.currentBook = 'genesis';
        this.currentChapter = 1;
        this.currentLanguage = 'hausa'; // Default language
        this.isPlaying = false;
        this.audio = null;
        
        this.init();
    }
    
    init() {
        // Populate book select dropdown
        this.populateBookSelect();
        
        // Add event listeners
        this.bookSelect.addEventListener('change', this.handleBookChange.bind(this));
        this.chapterSelect.addEventListener('change', this.handleChapterChange.bind(this));
        this.prevButton.addEventListener('click', this.goToPreviousChapter.bind(this));
        this.nextButton.addEventListener('click', this.goToNextChapter.bind(this));
        this.playPauseBtn.addEventListener('click', this.toggleAudio.bind(this));
        
        // Listen for language change events
        document.addEventListener('languageChanged', (event) => {
            this.currentLanguage = event.detail.language;
            this.updateBookSelect();
            this.loadChapter();
        });
        
        // Listen for updateBibleContent events
        document.addEventListener('updateBibleContent', (event) => {
            this.currentLanguage = event.detail.language;
            this.loadChapter();
        });
        
        // Initialize with default content
        this.loadChapter();
    }
    
    populateBookSelect() {
        // Clear existing options
        this.bookSelect.innerHTML = '';
        
        // Add Old Testament books
        const otGroup = document.createElement('optgroup');
        otGroup.label = 'Old Testament';
        
        bibleBooks.oldTestament.forEach(book => {
            const option = document.createElement('option');
            option.value = book.id;
            option.textContent = book.name.english;
            otGroup.appendChild(option);
        });
        
        this.bookSelect.appendChild(otGroup);
        
        // Add New Testament books
        const ntGroup = document.createElement('optgroup');
        ntGroup.label = 'New Testament';
        
        bibleBooks.newTestament.forEach(book => {
            const option = document.createElement('option');
            option.value = book.id;
            option.textContent = book.name.english;
            ntGroup.appendChild(option);
        });
        
        this.bookSelect.appendChild(ntGroup);
        
        // Set default selection
        this.bookSelect.value = this.currentBook;
    }
    
    updateBookSelect() {
        // Update book names based on current language
        const language = this.currentLanguage;
        
        // Update Old Testament book names
        const otGroup = this.bookSelect.querySelector('optgroup[label="Old Testament"]');
        if (otGroup) {
            const otOptions = otGroup.querySelectorAll('option');
            otOptions.forEach((option, index) => {
                const book = bibleBooks.oldTestament[index];
                option.textContent = book.name[language] || book.name.english;
            });
        }
        
        // Update New Testament book names
        const ntGroup = this.bookSelect.querySelector('optgroup[label="New Testament"]');
        if (ntGroup) {
            const ntOptions = ntGroup.querySelectorAll('option');
            ntOptions.forEach((option, index) => {
                const book = bibleBooks.newTestament[index];
                option.textContent = book.name[language] || book.name.english;
            });
        }
        
        // Update optgroup labels
        const optgroups = this.bookSelect.querySelectorAll('optgroup');
        const labels = {
            english: ['Old Testament', 'New Testament'],
            hausa: ['Tsohon Alkawari', 'Sabon Alkawari'],
            yoruba: ['Májẹ́mú Láéláé', 'Májẹ́mú Titun'],
            igbo: ['Agba Ochie', 'Agba Ọhụrụ']
        };
        
        if (optgroups.length >= 2) {
            optgroups[0].label = labels[language][0];
            optgroups[1].label = labels[language][1];
        }
    }
    
    populateChapterSelect(bookId) {
        // Find the book
        const book = [...bibleBooks.oldTestament, ...bibleBooks.newTestament].find(b => b.id === bookId);
        if (!book) return;
        
        // Clear existing options
        this.chapterSelect.innerHTML = '';
        
        // Add chapter options
        for (let i = 1; i <= book.chapters; i++) {
            const option = document.createElement('option');
            option.value = i;
            
            // Translate "Chapter" based on language
            const chapterText = {
                english: `Chapter ${i}`,
                hausa: `Sura ${i}`,
                yoruba: `Ori ${i}`,
                igbo: `Isi ${i}`
            };
            
            option.textContent = chapterText[this.currentLanguage];
            this.chapterSelect.appendChild(option);
        }
        
        // Set default selection
        this.chapterSelect.value = this.currentChapter;
    }
    
    handleBookChange() {
        this.currentBook = this.bookSelect.value;
        this.currentChapter = 1; // Reset to chapter 1 when book changes
        this.populateChapterSelect(this.currentBook);
        this.loadChapter();
    }
    
    handleChapterChange() {
        this.currentChapter = parseInt(this.chapterSelect.value);
        this.loadChapter();
    }
    
    goToPreviousChapter() {
        // Find current book index
        const allBooks = [...bibleBooks.oldTestament, ...bibleBooks.newTestament];
        const currentBookIndex = allBooks.findIndex(b => b.id === this.currentBook);
        
        if (this.currentChapter > 1) {
            // Go to previous chapter in same book
            this.currentChapter--;
        } else if (currentBookIndex > 0) {
            // Go to last chapter of previous book
            const previousBook = allBooks[currentBookIndex - 1];
            this.currentBook = previousBook.id;
            this.currentChapter = previousBook.chapters;
            this.bookSelect.value = this.currentBook;
            this.populateChapterSelect(this.currentBook);
        }
        
        this.chapterSelect.value = this.currentChapter;
        this.loadChapter();
    }
    
    goToNextChapter() {
        // Find current book
        const allBooks = [...bibleBooks.oldTestament, ...bibleBooks.newTestament];
        const currentBookIndex = allBooks.findIndex(b => b.id === this.currentBook);
        const currentBook = allBooks[currentBookIndex];
        
        if (this.currentChapter < currentBook.chapters) {
            // Go to next chapter in same book
            this.currentChapter++;
        } else if (currentBookIndex < allBooks.length - 1) {
            // Go to first chapter of next book
            this.currentBook = allBooks[currentBookIndex + 1].id;
            this.currentChapter = 1;
            this.bookSelect.value = this.currentBook;
            this.populateChapterSelect(this.currentBook);
        }
        
        this.chapterSelect.value = this.currentChapter;
        this.loadChapter();
    }
    
    loadChapter() {
        // Update chapter title
        this.updateChapterTitle();
        
        // In a real app, we would fetch the content from an API
        // For this demo, we'll use the sample content if available, or placeholder text
        
        // Clear existing content
        this.chapterText.innerHTML = '';
        
        // Check if we have sample content for this book and chapter
        if (sampleBibleContent[this.currentBook] && 
            sampleBibleContent[this.currentBook][this.currentChapter] &&
            sampleBibleContent[this.currentBook][this.currentChapter][this.currentLanguage]) {
            
            // Load sample content
            const verses = sampleBibleContent[this.currentBook][this.currentChapter][this.currentLanguage];
            verses.forEach((verse, index) => {
                const verseElement = document.createElement('p');
                verseElement.className = 'bible-verse';
                
                const verseNumber = document.createElement('span');
                verseNumber.className = 'verse-number';
                verseNumber.textContent = index + 1;
                
                verseElement.appendChild(verseNumber);
                verseElement.appendChild(document.createTextNode(verse));
                
                this.chapterText.appendChild(verseElement);
            });
        } else {
            // Display placeholder message
            const placeholderMessages = {
                english: `Content for ${this.getBookName()} ${this.currentChapter} is not available in the demo. In the full app, this would load from the Bible API.`,
                hausa: `Abinda ke cikin ${this.getBookName()} ${this.currentChapter} ba ya samuwa a wannan kwanan wasan gwaji. A cikakken manhaja, za a ɗebo shi daga API ɗin Littafi Mai-Tsarki.`,
                yoruba: `Àkóónú fún ${this.getBookName()} ${this.currentChapter} kò sí nínú ìfihàn yìí. Nínú app kíkún, èyí yóò gbé láti inú API Bíbélì.`,
                igbo: `Ọdịnaya maka ${this.getBookName()} ${this.currentChapter} adịghị na ngosi a. Na ngwa zuru ezu, nke a ga-ebudata site na API Bible.`
            };
            
            const placeholderElement = document.createElement('p');
            placeholderElement.className = 'bible-verse placeholder';
            placeholderElement.textContent = placeholderMessages[this.currentLanguage];
            
            this.chapterText.appendChild(placeholderElement);
        }
        
        // Reset audio player
        this.stopAudio();
    }
    
    updateChapterTitle() {
        const bookName = this.getBookName();
        
        // Translate "Chapter" based on language
        const chapterText = {
            english: `Chapter`,
            hausa: `Sura`,
            yoruba: `Ori`,
            igbo: `Isi`
        };
        
        this.chapterTitle.textContent = `${bookName} ${chapterText[this.currentLanguage]} ${this.currentChapter}`;
    }
    
    getBookName() {
        // Find the book
        const book = [...bibleBooks.oldTestament, ...bibleBooks.newTestament].find(b => b.id === this.currentBook);
        if (!book) return this.currentBook;
        
        // Return the name in the current language, or fall back to English
        return book.name[this.currentLanguage] || book.name.english;
    }
    
    toggleAudio() {
        if (this.isPlaying) {
            this.pauseAudio();
        } else {
            this.playAudio();
        }
    }
    
    playAudio() {
        // In a real app, we would load the audio file for the current chapter
        // For this demo, we'll just simulate audio playback
        
        if (!this.audio) {
            // Create a new audio element (in a real app, this would be a real audio file)
            this.audio = document.createElement('audio');
            
            // For demo purposes, we're not actually loading an audio file
            // In a real app, we would set the src to the appropriate audio file
            // this.audio.src = `assets/audio/${this.currentLanguage}/${this.currentBook}/${this.currentChapter}.mp3`;
            
            this.audio.addEventListener('timeupdate', this.updateAudioProgress.bind(this));
            this.audio.addEventListener('ended', this.audioEnded.bind(this));
            
            // Simulate audio duration (5 minutes)
            this.audio.duration = 300;
            this.audio.currentTime = 0;
        }
        
        // Update UI
        this.isPlaying = true;
        this.playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        
        // Simulate audio playing
        this.audioInterval = setInterval(() => {
            if (this.audio.currentTime < this.audio.duration) {
                this.audio.currentTime += 1;
                this.updateAudioProgress();
            } else {
                this.audioEnded();
            }
        }, 1000);
    }
    
    pauseAudio() {
        this.isPlaying = false;
        this.playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        
        // Clear the interval that simulates audio playing
        clearInterval(this.audioInterval);
    }
    
    stopAudio() {
        this.pauseAudio();
        
        if (this.audio) {
            this.audio.currentTime = 0;
            this.updateAudioProgress();
        }
    }
    
    updateAudioProgress() {
        if (!this.audio) return;
        
        // Update progress bar
        const percent = (this.audio.currentTime / this.audio.duration) * 100;
        this.audioProgress.style.width = `${percent}%`;
        
        // Update time display
        const currentMinutes = Math.floor(this.audio.currentTime / 60);
        const currentSeconds = Math.floor(this.audio.currentTime % 60);
        const totalMinutes = Math.floor(this.audio.duration / 60);
        const totalSeconds = Math.floor(this.audio.duration % 60);
        
        this.audioTimeDisplay.textContent = 
            `${currentMinutes.toString().padStart(2, '0')}:${currentSeconds.toString().padStart(2, '0')} / ` +
            `${totalMinutes.toString().padStart(2, '0')}:${totalSeconds.toString().padStart(2, '0')}`;
    }
    
    audioEnded() {
        this.isPlaying = false;
        this.playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        clearInterval(this.audioInterval);
        
        if (this.audio) {
            this.audio.currentTime = 0;
            this.updateAudioProgress();
        }
    }
}

// Initialize the Bible reader when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.bibleReader = new BibleReader();
});