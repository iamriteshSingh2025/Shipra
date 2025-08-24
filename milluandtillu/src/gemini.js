let apiKey="AIzaSyBmEEwResJIcYvFVzKNED3O9BUFcv8syMk"
import {
    GoogleGenerativeAI,
    Harmcategory,
    HarmBlockThreshold,
} from "@Google/generative-ai";


const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
});
const generationConfig = {
    temperature: 1,
    topP: 0.95,
    topK: 40,
    maxOutputTokens: 8192,
    responseMimeType: "text/plain",

};
    async function run(prompt) {
        const chatSession = model.startChat({
            generationConfig,
            history:[

            ],
        });

        const result = await chatSession.sendMessage(prompt);
        console.log(result.response.text());
    
}
export default run();