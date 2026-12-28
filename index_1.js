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

// Step 1: Configure the LLM model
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

// Step 2A: Create the chat prompt template
// One Approach : Having Array inside parent array
const template1 = ChatPromptTemplate.fromMessages(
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

// Step 2B: Create the chat prompt template
// Another Approach :
// I am creating template, but this time, by the way we learnt earlier :
// https://chatgpt.com/c/6b2fc100-fc90-83ee-a872-f54d325cd224
const template2 = ChatPromptTemplate.fromMessages(
  // old school way : the way we learnt at the first, keeping parity with that.
  // Objects inside array.
  [
    {
      role: "system",
      content:
        "You are a {profession} and then say what you can do in {lineCount} lines.?",

      /*
          > this part is redundant and confusing : "and then say what you can do ?"
          > Hence, we have added : "in {countlines} lines.?"
        */
    },
    {
      role: "user",
      content: "Tell me about yourself ?",
    },
  ],
);

// Step 3: Create the chain // 1 liner
/*
  > We pass the configured llmModel object inside the ".pipe()" method.
  > const chain = template.pipe(llmModel);
*/

// template1.pipe()
const chain1 = template1.pipe(llmModel); // call object has an invoke() method which will be used to "get the response" by "executing the chain" .

// template2.pipe()
const chain2 = template2.pipe(llmModel); // call object has an invoke() method which will be used to "get the response" by "executing the chain" .

// Step 4 : Use the "chain" to generate the response. In short : Execute the chain

// promise will be returned, hence, we need to use : "await"
const response1 = await chain1.invoke({
  // The below things will be used in the place where we created the template.

  /* Earlier we had given this :-
    > topicName: "JavaScript",  
    > there is no variable to replace : "topicName" in any of the array inside the function call of : ChatPromptTemplate.fromMessages(  );
  */

  topic: "JavaScript",
  lineCount: 2,

  /*
    > question : Explain Javascript ? 
    >I commented it, because earlier in my 2nd array in the parent array of ChatPromptTemplate.fromMessages(  ), I had used : {question} as a whole .
  */
});

// I am creating another response, ie. "response2"
const response2 = await chain2.invoke({
  profession: "Proffesor",
  lineCount: 2,
});

console.log(
  response1.content,
  "\ntype of response1.content : ",
  typeof response1.content,
  "\n",
);

console.log(
  response2.content,
  "\ntype of response2.content : ",
  typeof response2.content,
  "\n",
);

/*
Gist for your revision notes :
  - System: Establish the AI's role, behaviour and general instructions.
  - User: Provide the specific question or task.

  *** Avoid unnecessarily repeating instructions across system and user messages.
*/

/*
  Root cause vs immediate cause
  - Root cause: You connected chain2 to template1 instead of template2.
  - Immediate cause: The required placeholder topic did not receive a value.


  Gist for your revision notes :
  - The property names of the object passed to .invoke() must match the placeholder names defined in the prompt template associated with that chain.
*/

// * LLM model does not remember history , we need to provice it the previous message.

// * The OpenAI API has already returned the response object, which contains the usage property.
