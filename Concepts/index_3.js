// Jai Ma Shri Radhe

/*
  1. PromptTemplate,


  2. ".pipe( )"
  const call = template.pipe(llmModel);

  3. ChatPromptTemplate :
  - Instead of PromptTemplate, we use ChatPromptTemplate, which supports separate messages with different roles.

  - We can use this to remember the history too.
*/

import dotenv from "dotenv";

// copied from : https://docs.langchain.com/oss/javascript/integrations/providers/openai
import { ChatOpenAI } from "@langchain/openai";

// import ChatPromptTemplate :
import { ChatPromptTemplate } from "@langchain/core/prompts";

// ChatPromptTemplate

// Here, we have to do this for ".env" file : even while working in backend we saw that. We went one step ahead and gave path of the ".env" file { Syntactical thing I am discussing }.
dotenv.config();

/*
  >> Both approaches are perfectly valid - We can even do : 
  1. Configuration of the LLM, and then : 2. Create the prompt template.

  >> But, I am here following my approach : 1. I will first create prompt template and then 2. configure LLM model.
*/

// creating the prompt template and configuring the LLM model are independent operations.

/*
  Step 1: Create the prompt template
  const template = PromptTemplate.fromTemplate(
    // Example 1 :
    // "What is the capital of {country}?",

    "Tell me about {topicName} in {lineCount} lines.",
  );
*/

// Step 1: Create the chat prompt template
const template = ChatPromptTemplate.fromMessages(
  // as arguement in ".fromMessages()"
  // sort of 2-day array :
  [
    // parent array's 1st index
    [
      // Inside the child array, the first index : role, second index : content
      "system", // 1st index : role
      "You are a teacher who explains each topic in {lineCount} line(s).",
      // 2nd index : content
    ],

    // parent array's 2nd index
    [
      // Inside the child array, the first index : role, second index : content
      "human", // 1st index : role

      // {question}
      "Explain {topic} ?", // 2nd index : content  // earlier it was : {question}
    ], // the first index is the role : "human", second index is the content : <message>
  ],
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

const call = template.pipe(llmModel); // call object has an invoke() method which will be used to "get the response" by "executing the chain" .

// Step 4 : Use the "chain" to generate the response. In short : Execute the chain

// promise will be returned, hence, we need to use : "await"
const response = await call.invoke({
  // The below things will be used in the place where we created the template.

  // topicName: "JavaScript",  // there is no variable to replace : "topicName" in any of the array inside the function call of : ChatPromptTemplate.fromMessages(  );

  topic: "JavaScript",
  lineCount: 2,

  // question : Explain Javascript ? // I commented it, because earlier in my 2nd array in the parent array of ChatPromptTemplate.fromMessages(  ), I had used : {question} as a whole .
});

console.log(
  response.content,
  "\ntype of response.content : ",
  typeof response.content,
  "\n",
);

console.log(
  "To check whether the response contains \n :",
  response.content.includes("\n"),
);
// * LLM model does not remember history , we need to provice it the previous message.

// * The OpenAI API has already returned the response object, which contains the usage property.
