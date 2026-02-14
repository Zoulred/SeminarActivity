
class GuestbookApp {
    static init() {
        // Event Listeners
        document.addEventListener('DOMContentLoaded', UI.displayEntries);
        
        document.querySelector('#guestbook-form').addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.querySelector('#nameInput').value;
            const learn = document.querySelector('#learnInput').value;

            if(name === '' || learn === '') {
                UI.showAlert('Please fill in both fields', 'error');
            } else {
                const entry = { name, learn };
                
                UI.addEntryToList(entry);
                Storage.addEntry(entry);
                UI.clearFields();
                
                // ChatBot interaction
                const bot = new ChatBot();
                bot.respond();
            }
        });
    }
}

// Initialize App
GuestbookApp.init();
