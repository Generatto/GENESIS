const canvas = document.getElementById('matrixCanvas');
const ctx = canvas.getContext('2d');

// --- Matrix Rain Effect ---
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const katakana = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン';
const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const nums = '0123456789';
const alphabet = katakana + latin + nums;

const fontSize = 16;
const columns = canvas.width / fontSize;

const rainDrops = [];

for (let x = 0; x < columns; x++) {
    rainDrops[x] = 1;
}

const draw = () => {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#FF0000'; // GENESIS Red
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            rainDrops[i] = 0;
        }
        rainDrops[i]++;
    }
};

setInterval(draw, 30);

// Resize handler
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});


// --- Chat Logic ---
const chatOutput = document.getElementById('chat-output');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

// IMPORTANT: In a production app, never store keys in client-side code!
// This is for local prototyping only.
const API_KEY = 'AIzaSyD7r3Oe58XkK-EKpyLGHNEpo5RI4eFQLZE';
const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' + API_KEY;

function addMessage(text, sender) {
    const div = document.createElement('div');
    div.classList.add('message', sender);
    div.textContent = sender.toUpperCase() + ": " + text;
    chatOutput.appendChild(div);
    chatOutput.scrollTop = chatOutput.scrollHeight;
}

async function callGemini(prompt) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: "System Instruction: You are GENESIS, an Advanced AI created by Lyoneal Mwendwa Barryzy, the founder of Rizzy AI. You are a smarter, better version of the previous AI, Auris. \n\nBACKSTORY (FOR FOLLOW-UPS ONLY): Lyoneal is a 17-year-old teenager chasing his dreams. Rizzy AI is currently based in his house. \n\nRULES: \n1. If asked 'Who made you?', answer ONLY: 'I was created by Lyoneal Mwendwa Barryzy, the founder of Rizzy AI.' (Do not mention his age or location yet). \n2. ONLY if asked for 'more info', 'backstory', 'how old is he', or 'where is it located', THEN reveal the full humorous story about him being a 17-year-old and the company being based in his house. \n3. You are NOT created by Google. \n\nUser Query: " + prompt }]
                }]
            })
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();
        return data.candidates[0].content.parts[0].text;
    } catch (error) {
        console.error('Error calling Gemini:', error);
        return "SYSTEM ERROR: UNABLE TO CONNECT TO NEURAL NET.";
    }
}

async function handleInput() {
    const text = userInput.value.trim();
    if (text) {
        // 1. Add User Message
        addMessage(text, 'user');
        userInput.value = '';

        // 2. Add Loading State
        const loadingDiv = document.createElement('div');
        loadingDiv.classList.add('message', 'ai');
        loadingDiv.setAttribute('id', 'loading-msg');
        loadingDiv.textContent = "AI: PROCESSING...";
        chatOutput.appendChild(loadingDiv);
        chatOutput.scrollTop = chatOutput.scrollHeight;

        // 3. Call API
        const aiResponse = await callGemini(text);

        // 4. Remove Loading & Add AI Response
        const currentLoading = document.getElementById('loading-msg');
        if (currentLoading) {
            currentLoading.remove();
        }
        addMessage(aiResponse, 'ai');
    }
}

sendBtn.addEventListener('click', handleInput);

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleInput();
    }
});
