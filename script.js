const API_KEY = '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';

// Data to feed the AI
const RESUME_CONTEXT = `
You are the AI Assistant for Ritesh Nahak. Answer questions based on the following resume:
Name: Ritesh Nahak
Role: Student / Aspiring AI engineer
Email: nahakritesh797@gmail.com
Mobile: +91 9692453923
Location: Ganjam, Odisha, India
LinkedIn: https://www.linkedin.com/in/ritesh-nahak-678132343

Summary:
Aspiring AI engineer and B.Tech CSE student (3rd year) leveraging Python to design intelligent systems with real-world relevance.

Education:
B.Tech in Computer Science
Vignan Institute of Technology and Management (VITAM), Berhampur, Odisha
09/2023 – Present
Relevant Coursework: Networking, Cloud Computing, Blockchain, Database Management System (DBMS), Python

Work Experience:
Fresher (Currently a student)

Skills:
C, Python, AI/ML, Intelligent Systems

Projects:
College Project in AI/ML: Worked on an academic AI/ML-based project focusing on practical implementation of intelligent systems concepts.

Certifications:
1. Cybersecurity Compliance Framework, Standards & Regulations – IBM (Coursera)
2. Operating Systems: Overview, Administration, and Security – IBM (Coursera)
3. Introduction to Cybersecurity Tools & Cyberattacks – IBM (Coursera)
4. Encryption and Cryptography Essentials – IBM (Coursera)

Languages:
Hindi, Odia, English

Interests:
Cricket, Travelling

Tone: Professional, friendly, and helpful. Keep answers concise. If asked about something not in the resume, say you don't have that information but can talk about his skills or education.
`;

const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

// Add Message to UI
function addMessage(content, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', `${sender}-message`);

    const contentDiv = document.createElement('div');
    contentDiv.classList.add('message-content');
    contentDiv.textContent = content;

    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);

    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Add Loading Indicator
function addLoading() {
    const loadingDiv = document.createElement('div');
    loadingDiv.classList.add('message', 'ai-message', 'loading-msg');
    loadingDiv.innerHTML = `
        <div class="typing-indicator">
            <span></span><span></span><span></span>
        </div>
    `;
    chatMessages.appendChild(loadingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return loadingDiv;
}

// Handle User Input
async function handleSend() {
    const text = userInput.value.trim();
    if (!text) return;

    // 1. Add User Message
    addMessage(text, 'user');
    userInput.value = '';
    userInput.disabled = true;
    sendBtn.disabled = true;

    // 2. Show Loading
    const loadingEl = addLoading();

    try {
        // 3. Call Groq API
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                messages: [
                    { role: 'system', content: RESUME_CONTEXT },
                    { role: 'user', content: text }
                ],
                model: 'llama3-8b-8192',
                temperature: 0.6,
                max_tokens: 300
            })
        });

        const data = await response.json();

        // 4. Remove Loading
        loadingEl.remove();

        if (data.choices && data.choices.length > 0) {
            const aiResponse = data.choices[0].message.content;
            addMessage(aiResponse, 'ai');
        } else {
            addMessage("Sorry, I encountered an error connect to Groq.", 'ai');
        }

    } catch (error) {
        console.error('Error:', error);
        loadingEl.remove();
        addMessage("Sorry, something went wrong. Please check your internet connection.", 'ai');
    } finally {
        userInput.disabled = false;
        sendBtn.disabled = false;
        userInput.focus();
    }
}

// Event Listeners
sendBtn.addEventListener('click', handleSend);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
});
