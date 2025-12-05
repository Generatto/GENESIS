const API_KEY = 'AIzaSyD7r3Oe58XkK-EKpyLGHNEpo5RI4eFQLZE';
const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models?key=' + API_KEY;

async function listModels() {
    console.log("Listing Models...");
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        if (data.models) {
            data.models.forEach(m => console.log(m.name));
        } else {
            console.log("No models found or error structure:", JSON.stringify(data));
        }
    } catch (e) {
        console.error(e);
    }
}

listModels();
