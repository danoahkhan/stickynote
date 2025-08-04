class MobileStickyNotes {
    constructor() {
        this.notes = [];
        this.noteCounter = 0;
        this.selectedColor = 'yellow';
        this.editingNoteId = null;

        // DOM elements
        this.addBtn = document.getElementById('addBtn');
        this.addNoteForm = document.getElementById('addNoteForm');
        this.noteText = document.getElementById('noteText');
        this.saveBtn = document.getElementById('saveBtn');
        this.cancelBtn = document.getElementById('cancelBtn');
        this.notesContainer = document.getElementById('notesContainer');
        this.notesGrid = document.getElementById('notesGrid');
        this.emptyState = document.getElementById('emptyState');
        this.editModal = document.getElementById('editModal');
        this.editNoteText = document.getElementById('editNoteText');
        this.saveEditBtn = document.getElementById('saveEditBtn');
        this.cancelEditBtn = document.getElementById('cancelEditBtn');
        this.deleteNoteBtn = document.getElementById('deleteNoteBtn');
        this.closeModal = document.getElementById('closeModal');
        this.colorOptions = document.querySelectorAll('.color-option');
        this.editColorOptions = document.getElementById('editColorOptions');

        this.init();
    }

    init() {
        this.loadNotes();
        this.bindEvents();
        this.renderNotes();
    }

    bindEvents() {
        // Add note form
        this.addBtn.addEventListener('click', () => this.showAddForm());
        this.saveBtn.addEventListener('click', () => this.saveNote());
        this.cancelBtn.addEventListener('click', () => this.hideAddForm());

        // Edit modal
        this.saveEditBtn.addEventListener('click', () => this.saveEditedNote());
        this.cancelEditBtn.addEventListener('click', () => this.hideEditModal());
        this.deleteNoteBtn.addEventListener('click', () => this.deleteNote());
        this.closeModal.addEventListener('click', () => this.hideEditModal());

        // Color selection for add form
        this.colorOptions.forEach(option => {
            option.addEventListener('click', () => {
                this.colorOptions.forEach(o => o.classList.remove('active'));
                option.classList.add('active');
                this.selectedColor = option.dataset.color;
            });
        });

        // Color selection for edit modal
        this.editColorOptions.addEventListener('click', (e) => {
            if (e.target.classList.contains('color-option')) {
                this.editColorOptions.querySelectorAll('.color-option').forEach(o => o.classList.remove('active'));
                e.target.classList.add('active');
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (this.addNoteForm.style.display !== 'none') {
                    this.hideAddForm();
                } else if (this.editModal.style.display !== 'none') {
                    this.hideEditModal();
                }
            }
        });

        // Click outside modal to close
        this.editModal.addEventListener('click', (e) => {
            if (e.target === this.editModal) {
                this.hideEditModal();
            }
        });

        // Auto-resize textareas
        [this.noteText, this.editNoteText].forEach(textarea => {
            textarea.addEventListener('input', () => this.autoResize(textarea));
        });
    }

    showAddForm() {
        this.addNoteForm.style.display = 'block';
        this.noteText.focus();
        // Reset form
        this.noteText.value = '';
        this.selectedColor = 'yellow';
        this.colorOptions.forEach(o => o.classList.remove('active'));
        this.colorOptions[0].classList.add('active');
    }

    hideAddForm() {
        this.addNoteForm.style.display = 'none';
    }

    showEditModal(noteId) {
        const note = this.notes.find(n => n.id === noteId);
        if (!note) return;

        this.editingNoteId = noteId;
        this.editNoteText.value = note.text;
        
        // Set color selection
        this.editColorOptions.querySelectorAll('.color-option').forEach(o => o.classList.remove('active'));
        const colorOption = this.editColorOptions.querySelector(`[data-color="${note.color}"]`);
        if (colorOption) colorOption.classList.add('active');

        this.editModal.style.display = 'flex';
        this.editNoteText.focus();
        this.autoResize(this.editNoteText);
    }

    hideEditModal() {
        this.editModal.style.display = 'none';
        this.editingNoteId = null;
    }

    saveNote() {
        const text = this.noteText.value.trim();
        if (!text) {
            alert('Please enter some text for your note!');
            return;
        }

        const note = {
            id: ++this.noteCounter,
            text: text,
            color: this.selectedColor,
            timestamp: new Date().toISOString(),
            createdAt: new Date().toLocaleString()
        };

        this.notes.unshift(note); // Add to beginning of array
        this.saveToStorage();
        this.renderNotes();
        this.hideAddForm();

        // Show success feedback
        this.showToast('Note created successfully!');
    }

    saveEditedNote() {
        const text = this.editNoteText.value.trim();
        if (!text) {
            alert('Please enter some text for your note!');
            return;
        }

        const note = this.notes.find(n => n.id === this.editingNoteId);
        if (!note) return;

        const selectedColorOption = this.editColorOptions.querySelector('.color-option.active');
        const newColor = selectedColorOption ? selectedColorOption.dataset.color : note.color;

        note.text = text;
        note.color = newColor;
        note.updatedAt = new Date().toLocaleString();

        this.saveToStorage();
        this.renderNotes();
        this.hideEditModal();

        // Show success feedback
        this.showToast('Note updated successfully!');
    }

    deleteNote() {
        if (!confirm('Are you sure you want to delete this note?')) {
            return;
        }

        this.notes = this.notes.filter(n => n.id !== this.editingNoteId);
        this.saveToStorage();
        this.renderNotes();
        this.hideEditModal();

        // Show success feedback
        this.showToast('Note deleted successfully!');
    }

    renderNotes() {
        if (this.notes.length === 0) {
            this.emptyState.style.display = 'block';
            this.notesGrid.style.display = 'none';
        } else {
            this.emptyState.style.display = 'none';
            this.notesGrid.style.display = 'grid';
            
            this.notesGrid.innerHTML = this.notes.map(note => `
                <div class="note-card ${note.color}" onclick="app.showEditModal(${note.id})">
                    <div class="note-content">${this.escapeHtml(note.text)}</div>
                    <div class="note-timestamp">${note.updatedAt || note.createdAt}</div>
                </div>
            `).join('');
        }
    }

    loadNotes() {
        try {
            const savedNotes = localStorage.getItem('mobile-sticky-notes');
            if (savedNotes) {
                this.notes = JSON.parse(savedNotes);
                // Update counter to prevent ID conflicts
                this.noteCounter = Math.max(...this.notes.map(n => n.id), 0);
            }
        } catch (error) {
            console.error('Error loading notes:', error);
            this.notes = [];
        }
    }

    saveToStorage() {
        try {
            localStorage.setItem('mobile-sticky-notes', JSON.stringify(this.notes));
        } catch (error) {
            console.error('Error saving notes:', error);
            alert('Error saving notes. Your device storage might be full.');
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    autoResize(textarea) {
        textarea.style.height = 'auto';
        textarea.style.height = Math.min(textarea.scrollHeight, 200) + 'px';
    }

    showToast(message) {
        // Create toast element
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: #2d3436;
            color: white;
            padding: 12px 24px;
            border-radius: 25px;
            font-size: 14px;
            font-weight: 600;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
            pointer-events: none;
            font-family: 'Josefin Sans', sans-serif;
        `;

        document.body.appendChild(toast);

        // Animate in
        setTimeout(() => {
            toast.style.opacity = '1';
        }, 100);

        // Remove after 3 seconds
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }

    // Utility method to export notes (for backup/sync)
    exportNotes() {
        const dataStr = JSON.stringify(this.notes, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = 'sticky-notes-backup.json';
        link.click();
    }

    // Utility method to import notes
    importNotes(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const importedNotes = JSON.parse(e.target.result);
                if (Array.isArray(importedNotes)) {
                    this.notes = importedNotes;
                    this.noteCounter = Math.max(...this.notes.map(n => n.id), 0);
                    this.saveToStorage();
                    this.renderNotes();
                    this.showToast('Notes imported successfully!');
                } else {
                    throw new Error('Invalid file format');
                }
            } catch (error) {
                alert('Error importing notes. Please check the file format.');
            }
        };
        reader.readAsText(file);
    }

    // Search functionality
    searchNotes(query) {
        if (!query.trim()) {
            this.renderNotes();
            return;
        }

        const filteredNotes = this.notes.filter(note => 
            note.text.toLowerCase().includes(query.toLowerCase())
        );

        // Temporarily replace notes for rendering
        const originalNotes = this.notes;
        this.notes = filteredNotes;
        this.renderNotes();
        this.notes = originalNotes;
    }
}

// Initialize the app
const app = new MobileStickyNotes();

// Add service worker for PWA functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Handle install prompt for PWA
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    
    // Show custom install button if you want
    // You could add an install button to the header
});

// Add some touch gestures for better mobile experience
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', e => {
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', e => {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeDistance = touchStartY - touchEndY;
    const minSwipeDistance = 50;

    // Pull to refresh (swipe down)
    if (swipeDistance < -minSwipeDistance && window.pageYOffset === 0) {
        app.showToast('Notes refreshed!');
        app.renderNotes();
    }
}