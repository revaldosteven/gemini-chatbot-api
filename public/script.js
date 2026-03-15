document.addEventListener('DOMContentLoaded', () => {
    const chatArea = document.getElementById('chat-area');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const suggestionBtns = document.querySelectorAll('.suggestion-btn');

    // Function to scroll chat area to the bottom
    const scrollToBottom = () => {
        chatArea.scrollTop = chatArea.scrollHeight;
    };

    // Function to add a message to the chat area
    const addMessage = (sender, text) => {
        // Remove typing indicator if it exists
        const typingIndicator = document.querySelector('.typing');
        if (typingIndicator) {
            typingIndicator.remove();
        }

        const messageElement = document.createElement('div');
        messageElement.classList.add('chat-bubble', sender);
        messageElement.textContent = text;
        chatArea.appendChild(messageElement);
        scrollToBottom();
    };

    // Function to show typing indicator
    const showTypingIndicator = () => {
        const typingElement = document.createElement('div');
        typingElement.classList.add('chat-bubble', 'bot', 'typing');
        typingElement.textContent = 'TripMate is typing...';
        chatArea.appendChild(typingElement);
        scrollToBottom();
    };
    
    // Function to simulate a bot response
    const simulateBotResponse = (userMessage) => {
        showTypingIndicator();
        
        setTimeout(() => {
            let botReply = "Sorry, I'm just a demo. I can't process that yet!";
            const lowerCaseMessage = userMessage.toLowerCase();

            if (lowerCaseMessage.includes("plan my trip") || lowerCaseMessage.includes("ke mana")) {
                botReply = "Of course! Where are you thinking of going?";
            } else if (lowerCaseMessage.includes("3 day vacation") || lowerCaseMessage.includes("bali")) {
                botReply = "A 3-day trip to Bali sounds amazing! What's your budget like for this trip?";
            } else if (lowerCaseMessage.includes("budget travel")) {
                botReply = "Great! I can help with that. What's your maximum budget per person?";
            } else if (lowerCaseMessage.includes("beach destination")) {
                botReply = "I love beaches! Are you looking for a local or international beach destination?";
            } else if (lowerCaseMessage.includes("halo") || lowerCaseMessage.includes("hi")) {
                botReply = "Hello! I am TripMate AI. How can I assist you with your travel plans today?";
            }

            addMessage('bot', botReply);
        }, 1500); // Simulate a 1.5-second delay
    };

    // Handle form submission
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const userMessage = chatInput.value.trim();

        if (userMessage) {
            addMessage('user', userMessage);
            chatInput.value = '';
            simulateBotResponse(userMessage);
        }
    });

    // Handle suggestion button clicks
    suggestionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const suggestionText = btn.textContent;
            addMessage('user', suggestionText);
            simulateBotResponse(suggestionText);
        });
    });

    // Initial welcome message from the bot
    const showWelcomeMessage = () => {
        addMessage('bot', 'Hello! Where would you like to travel?');
    };

    // Use a small timeout to make the welcome message appear after the UI loads
    setTimeout(showWelcomeMessage, 500);
});
