// Jai Ma Shri Radhe

/*
1. PromptTemplate,


2. ".pipe( )"
const call = template.pipe(llmModel);

3. ChatPromptTemplate :
We can use this to remember the history too. 

*/

import dotenv from "dotenv";

// copied from : https://docs.langchain.com/oss/javascript/integrations/providers/openai
import { PromptTemplate } from "@langchain/core/prompts";
import { ChatOpenAI } from "@langchain/openai";

// Here, we have to do this for .env file : even while working in backend we saw that. We went one step ahead and gave path of the .env file { Syntactical thing I am discussing }.
dotenv.config();

/*
  >> Both approaches are perfectly valid - We can even do : 
  1. Configuration of the LLM, and then : 2. Create the prompt template.

  >> But, I am here following my approach : 1. I will first create prompt template and then 2. configure LLM model.
*/

// creating the prompt template and configuring the LLM model are independent operations.

// Step 1: Create the prompt template
const template = PromptTemplate.fromTemplate(
  // Example 1 :
  // "What is the capital of {country}?",

  "Tell me about {topicName} in {lineCount} lines.",
);

// Step 2: Configure the LLM model
const llmModel = new ChatOpenAI(
  // we need to pass an object inside ChatOpenAi
  {
    model: "gpt-6.2-sol",
    apiKey: process.env.OPENAI_API_KEY, // this is the key : we got from OpenAI

    /*
      > Inside the configuration of the model, we can pass some parameters like temperature, max_tokens, etc.
      > If we do not pass any value of temperature, then the default value of the temperature will be used by the model.
    */
  },
);

// Step 3: Create the chain // 1 liner
// We pass the configured llmModel object inside the ".pipe()" method.
// const chain = template.pipe(llmModel);
const call = template.pipe(llmModel);

// Step 4 : Use the "chain" to generate the response. In short : Execute the chain

// promise will be returned, hence, we need to use : "await"
const response = await call.invoke({
  // The below things will be used in the place where we created the template.

  topicName: "JavaScript",
  lineCount: 2,
});

// const response2 = await chain.invoke({

//   // The below things will be used in the place where we created the template.

//   topicName: "java",
//   lineCount: 2,
// });

console.log(
  response.content,
  "\ntype of response.content : ",
  typeof response.content,
);

// console.log(response2.content, "\ntype of response2.content : ", typeof response2.content);

// ---------------------------------------------------------------
// Directly executing the LLM model : Here, you are directly invoking llmModel. Neither the template nor the chain is being used.
// const response = await llmModel.invoke([
//   {
//     role: "system", // it means : Tells the AI how to behave and what to do.
//     content: "You are a teacher who explains each topic in 1 line.",

//     /*
//         > No need to add this in content : Label each translation with its respective language and do not provide any additional explanation.

//         >> How and what to do's behaviour content is : content here, content : "<the query>", but when it is given to the system, then it becomes : context, and when the content is used with role as "user" , it becomes the query that we want the system to work upon.
//       */
//   },

// Link : // https://chatgpt.com/c/6b2e60c9-6c34-83ee-ac73-db9dbc1cbb04

//   {
//     role: "user", // it means that : tum - jo sawaal poochoge, you as role are a user. Provides the question or input to the AI.
//     content: "Who is PM of India ?", // content : "<the query>"
//   },
// ]);
// console.log("AI Response:", response.content); // AI
// LLM model does not remember history , we need to provice it the previous message.
// To some extent, session and cookie type thing.

// const ai_response = response.content;

// const response2 = await llmModel.invoke([
//   {
//     role: "ai", // it means : Tells the AI how to behave and what to do.

// * LLM model does not remember history , we need to provice it the previous message.
//   content: ai_response, // previous thing : response.content;
// },

// Link : // https://chatgpt.com/c/6b2e60c9-6c34-83ee-ac73-db9dbc1cbb04

//   {
//     role: "user",
//     content: "What is the name of the city he resides at the present moment ?", // content : "<the query>"
//   },
// ]);

// console.log("AI Response with history:", response2.content); // AI Response with history

// ---------------------------------------------------------------------------

// * The OpenAI API has already returned the response object, which contains the usage property.
