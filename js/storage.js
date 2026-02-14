
class Storage {
    static getEntries() {
        let entries;
        if (localStorage.getItem('guestbook_entries') === null) {
            entries = [];
        } else {
            entries = JSON.parse(localStorage.getItem('guestbook_entries'));
        }
        return entries;
    }

    static addEntry(entry) {
        const entries = Storage.getEntries();
        entries.push(entry);
        localStorage.setItem('guestbook_entries', JSON.stringify(entries));
    }
}
