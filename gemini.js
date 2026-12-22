
const{ GoogleGenAI }= require("@google/genai");
const { configDotenv } = require("dotenv");
Dotenv.config()
const ai = new GoogleGenAI({apiKey:process.env.GEMINIAPIKEY})

 async function apicall(){
   const interaction = await ai.interactions.create({
  model: "gemini-3.5-flash-lite",
  input:'query',
});

return interaction.output_text

  }


module.exports=apicall


