
class UI {
    static displayEntries() {
        const entries = Storage.getEntries();
        entries.forEach((entry) => UI.addEntryToList(entry));
    }

    static addEntryToList(entry) {
        const list = document.querySelector('#guest-list');
        const row = document.createElement('li');
        row.className = 'guest-entry';
        
        // Security: Escape HTML to prevent XSS
        const safeName = UI.escapeHTML(entry.name);
        const safeLearn = UI.escapeHTML(entry.learn);

        row.innerHTML = `
            <div class="guest-info">
                <strong>${safeName}</strong>
                <span>Learned: ${safeLearn}</span>
            </div>
        `;
        list.appendChild(row);
    }

    static clearFields() {
        document.querySelector('#nameInput').value = '';
        document.querySelector('#learnInput').value = '';
    }

    static showAlert(message, className) {
        const form = document.querySelector('.entry-form');
        form.classList.add('shake');
        
        // Remove animation class after it finishes
        setTimeout(() => form.classList.remove('shake'), 500);
        
        // Standard alert as per original functionality, but could be enhanced
        alert(message);
    }

    static escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag]));
    }
}
