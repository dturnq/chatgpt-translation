import OpenAI from 'openai';

const client = new OpenAI();

async function translateText(text, targetLanguage) {
  const response = await client.responses.create({
    model: 'gpt-5-nano',
    input: `Translate the following text to ${targetLanguage}. Only return the translation, nothing else.\n\nText to translate: ${text}`,
  });

  return response.output_text;
}

// Example usage
const translatedText = await translateText('Hello, how are you?', 'German');
console.log(translatedText);
