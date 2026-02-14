
class ChatBot {
    constructor() {
        this.responses = [
            "That's interesting!",
            "Thanks for sharing!",
            "Great insight!",
            "Welcome to the Makerspace!",
            "Keep learning!"
        ];
    }

    respond() {
        const randomIndex = Math.floor(Math.random() * this.responses.length);
        console.log(`ChatBot: ${this.responses[randomIndex]}`);
    }
}
