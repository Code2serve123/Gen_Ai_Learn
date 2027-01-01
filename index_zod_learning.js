console.log("Radhe Radhe");
console.log("Learning zod");
// Jai Ma Shri Radhe

import dotenv from "dotenv";
dotenv.config();
// copied from : https://docs.langchain.com/oss/javascript/integrations/providers/openai

import { ChatPromptTemplate } from "@langchain/core/prompts";
import { ChatOpenAI } from "@langchain/openai";

// We actually do not need this : StringOutputParser
/*
  import { StringOutputParser } from "@langchain/core/output_parsers";
  const parser = new StringOutputParser(); // parser will be used to parse.
*/

// importing zod :
import { z } from "zod";

// Above are the import statements :- ----------------------------------------

// Step 1: Configure the LLM model :-
const llmModel = new ChatOpenAI(
  // we need to pass an object inside ChatOpenAi
  {
    model: "gpt-6.2-sol",

    apiKey: process.env.OPENAI_API_KEY,
  },
);

// Step 2: Create a schema
// * Virtually visualize the schema as a blueprint for the expected response. Remember: Creating a schema does not generate the actual data. We are only defining what the data should look like.
// https://chatgpt.com/c/6b377c9f-9a38-83ee-b34e-ee9238857132
const aiResponseSchema = z.object({
  /*
      > Why we are using zod ? Do not go deep, while using zod, for now, just focus on copy and pasting of code.
      > https://chatgpt.com/c/6b37d635-15b8-83ee-b0a8-f150f4bb772e  
  */

  // Earlier it was response: z.string(), and it is not correct.
  // response: z.string(),
  // https://chatgpt.com/c/6b37d635-15b8-83ee-b0a8-f150f4bb772e

  // * Corrected :- name : z.string(),
  name: z.string(),

  experience: z.number(),

  // Since, a person can have multiple skills, we use an array of strings.
  skills: z.array(z.string()),
  // Skills can be multiple like express, mongodb, react, node, etc., hence, we can use array of strings

  location: z.string(),
});

// Step 3: Create the structured model
// "aiResponseSchema" from step 2 is being used here.
const structuredModel = llmModel.withStructuredOutput(aiResponseSchema);

// Step 4: User input
const userResponse =
  "My name is Danish. I have four years of experience. I am a MERN stack developer. I know React JS, Node JS, MongoDB, Express JS. My current location is Kolkata.";

// Step 5: Create the prompt template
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

// Step 6: Create the chain
/*
  > Here we passed : "structuredModel" and we expect a json object as the output.
  > No need to use StringOutputParser and from it parser , no need to use : parser. Till here, we created the chain, the blueprint of the chain and for output, we need to use : .invoke()
*/
/*
We are using from Step 3, where we created the structured model
const structuredModel = llmModel.withStructuredOutput(aiResponseSchema);
*/
const chain = prompt.pipe(structuredModel);

// Step 7: Invoke the chain
// Since the prompt template has no placeholders for now, we can simply pass an empty object.
const response = await chain.invoke({});

// Step 8: Display the response
console.log("Response:", response);

console.log("-----------------------------------------------");
console.log("Type of response:", typeof response); // object
console.log("-----------------------------------------------");

console.log("\n-----------------------------------------------");
// Access individual fields
console.log(
  "Experience:",
  response.experience,
  "\ntype :",
  typeof response.experience,
);
console.log("Name:", response.name, "\ntype :", typeof response.name);
console.log("Skills:", response.skills, "\ntype :", typeof response.skills);
console.log(
  "Location:",
  response.location,
  "\ntype :",
  typeof response.location,
);
console.log("-----------------------------------------------");

/*
  Relevant things :-

    We already told the system to : converts user input into object having the following keys: name, experience, skills, and location, 
    
    and in userResponse we have - "My name is Danish. I have four years of experience. I am a MERN stack developer. I know React JS, Node JS, MongoDB, Express JS. My current location is Kolkata.";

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


  >> Step 4: User input
  const userResponse =
    "My name is Danish. I have four years of experience. I am a MERN stack developer. I know React JS, Node JS, MongoDB, Express JS. My current location is Kolkata.";

    

*/

/* ChatGPT gave this :
https://chatgpt.com/c/6b377c9f-9a38-83ee-b34e-ee9238857132
  Relevant things to remember:

  1. System message:
     We have already instructed the LLM to extract information
     from the user's input into an object containing four keys:
     name, experience, skills, and location.

  2. User message:
     We have supplied the actual resume text through userResponse.

  3. Zod schema:
     We define the expected fields and their respective data types.

  4. withStructuredOutput():
     We connect the Zod schema with the LLM to obtain
     a structured JavaScript object.
*/
