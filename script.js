// Leave io() completely empty. 
// This forces it to automatically connect to whatever domain hosts it (localhost OR Render).
const socket = io(); 

// UI Elements
const chatBox = document.getElementById('chat-box');
const messageInput = document.getElementById('message-input');
const sendBtn = document.getElementById('send-btn');

// Modal Elements
const nameModal = document.getElementById('name-modal');
const usernameInput = document.getElementById('username-input');
const joinBtn = document.getElementById('join-btn');

let currentUsername = "";

// 1. Handle Username Submission
function joinChat() {
    const name = usernameInput.value.trim();
    if (name !== "") {
        currentUsername = name;
        nameModal.style.display = 'none'; // Hide the login box overlay
    }
}

joinBtn.addEventListener('click', joinChat);
usernameInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') joinChat(); });

// 2. Sending full package data (Name + Message) to the server
function sendMessage() {
    const text = messageInput.value.trim();
    if (text === "" || currentUsername === "") return;

    // Package the name and text data together
    const dataPackage = {
        sender: currentUsername,
        message: text
    };

    socket.emit('chat message', dataPackage);
    messageInput.value = "";
}

// 3. Receiving package data and structuring alignments
socket.on('chat message', function(dataPackage) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');

    // Check if the message came from you or someone else
    if (dataPackage.sender === currentUsername) {
        messageDiv.classList.add('sent'); // Aligns to the right side
    } else {
        messageDiv.classList.add('received'); // Aligns to the left side
    }

    // Build the inside content: Name tag + message text
    messageDiv.innerHTML = `<span class="username-tag">${dataPackage.sender}</span> ${dataPackage.message}`;

    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
});

// Click and keyboard triggers
sendBtn.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
});