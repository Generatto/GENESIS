const API_KEY = 'AIzaSyD7r3Oe58XkK-EKpyLGHNEpo5RI4eFQLZE';
const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' + API_KEY;

async function testGemini() {
    console.log("Testing Gemini API...");
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: "Hello, are you there?" }]
                }]
            })
        });

        if (!response.ok) {
            console.error('Network response was not ok');
            console.error('Status:', response.status);
            const text = await response.text();
            console.error('Body:', text);
            return;
        }

        const data = await response.json();
        console.log('Success! Response:');
        console.log(JSON.stringify(data, null, 2));
    } catch (error) {
        console.error('Error calling Gemini:', error);
    }
}

testGemini();
