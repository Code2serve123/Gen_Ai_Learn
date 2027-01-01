// Jai Ma Shri Radhe

import dotenv from "dotenv";
dotenv.config();
// copied from : https://docs.langchain.com/oss/javascript/integrations/providers/openai

import { ChatPromptTemplate } from "@langchain/core/prompts";
import { ChatOpenAI } from "@langchain/openai";

// First, import it and create an instance :
import { StringOutputParser } from "@langchain/core/output_parsers";
const parser = new StringOutputParser(); // parser will be used to parse.
// Above are the import statements :- ----------------------------------------

// Step 1: Configure the LLM model :-
const llmModel = new ChatOpenAI(
  // we need to pass an object inside ChatOpenAi
  {
    model: "gpt-6.2-sol",

    apiKey: process.env.OPENAI_API_KEY,
  },
);

const userResponse =
  "My name is Danish. I have four years of experience. I am a MERN stack developer. I know React JS, Node JS, MongoDB, Express JS. My current location is Kolkata.";

const prompt = ChatPromptTemplate.fromMessages([
  {
    role: "system",
    content:
      "You are a helpful assistant that converts user input into a JSON object with the following keys: name, experience, skills, and location.",
  },
  {
    role: "user",
    content: userResponse,
  },
]);

const chain = prompt.pipe(llmModel).pipe(parser);

const response = await chain.invoke({}); // Since our prompt template does not contain any placeholders,
// we can pass an empty object while invoking the chain.

console.log(response);
/*
Output in the form of : string , but structure is like :
{
  "name": "Danish",
  "experience": "4 years as a MERN stack developer",
  "skills": ["React.js", "Node.js", "MongoDB", "Express.js"],
  "location": "Kolkata"
}
*/

console.log(typeof response); // string


/*
TL;DR — What to remember before moving ahead
- We instructed the LLM to return JSON using the system message.
- Although the response looked like a JSON object, it was actually a string.
- StringOutputParser does not convert a JSON-formatted string into a JavaScript object.
- We want predictable fields with specific data types.
- Zod helps us define and validate that expected structure.
*/