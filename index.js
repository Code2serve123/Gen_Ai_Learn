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

import { AIMessage, HumanMessage } from "@langchain/core/messages";
import {
  ChatPromptTemplate,
  MessagesPlaceholder,
} from "@langchain/core/prompts";

// HumanMessage, AIMessage mein wrap karke hum apna messasge bhej sakte hai.

// So, that when saving, these : MessagesPlaceholder, HumanMessage, AIMessage do not get removed.
console.log(MessagesPlaceholder, HumanMessage, AIMessage);

// MessagesPlaceholder : To keep history. In Real projects, it is not directly like this, for that we use "array" in real projects.

dotenv.config();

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

const template = ChatPromptTemplate.fromMessages([
  [
    "system", // 1st index : role
    "Tum ek friendly assistant ho.",
    // 2nd index : content
  ],

  // Now, we will pass old messages we had with Ai, virtually samjho, as if we had old messages with Ai. Sort of context.

  new MessagesPlaceholder("history"), // yahan puraane messages dena hai, and "history" is the field which we will use now.

  [
    // Inside the child array, the first index : role, second index : content
    "human", // 1st index : role

    "{input}", // 2nd index : content
  ], // the first index is the role : "human", second index is the content : <message>
]);

// Step 3: Create the chain // 1 liner

// template1.pipe()
const chain = template.pipe(llmModel); // call object has an invoke() method which will be used to "get the response" by "executing the chain" .

// Step 4 : Use the "chain" to generate the response. In short : Execute the chain

// promise will be returned, hence, we need to use : "await"
const response = await chain.invoke({
  // We will use :
  // AIMessage, HumanMessage
  // topic: "JavaScript",
  // lineCount: 2,
  // Earlier, these were the place holders inside the template, now, we will use : AIMessage, HumanMessage and these are classes, as we saw in the : console.log(MessagesPlaceholder, HumanMessage, AIMessage);
  /*
    Inside the template :
     new MessagesPlaceholder("history"), // yahan puraane messages dena hai, and "history" is the field which we will use now. 
  */

  // Code starts here :
  history: [
    // AIMessage, HumanMessage : These are classes.
    // first human messaged :
    new HumanMessage("Mera naam Rahul hai"),

    // Ai responded :
    new AIMessage("Hi Rahul ! Kaise help karun ?"),
  ],

  input: "Mera Naam kya hai ?", // we also have "input" placeholder inside the template.  // think of it as the new message, {input} is there in the content where the role is "Human"
});

console.log("Response.content : ", response.content);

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
