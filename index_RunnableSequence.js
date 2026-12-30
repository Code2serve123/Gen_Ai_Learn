// Jai Ma Shri Radhe

/*
  1. PromptTemplate,

  2. ".pipe( )"
  const call = template.pipe(llmModel);

  3. ChatPromptTemplate :
  - Instead of PromptTemplate, we use ChatPromptTemplate, which supports separate messages with different roles.

  - We can use this to remember the history too.
*/

// We have upgraded thing as "runnable sequence" : RunnableSequence

import dotenv from "dotenv";
dotenv.config();
// copied from : https://docs.langchain.com/oss/javascript/integrations/providers/openai
import { ChatOpenAI } from "@langchain/openai";

import { AIMessage, HumanMessage } from "@langchain/core/messages";
import {
  ChatPromptTemplate,
  MessagesPlaceholder,
} from "@langchain/core/prompts";

// We will do import of RunnableSequence :
import { RunnableSequence } from "@langchain/core/runnables";
/*
  > HumanMessage, AIMessage mein wrap karke hum apna messasge bhej sakte hai.
  > So, that when saving, these : MessagesPlaceholder, HumanMessage, AIMessage do not get removed.
*/

// First, import it and create an instance :
import { StringOutputParser } from "@langchain/core/output_parsers";
const parser = new StringOutputParser(); // parser will be used to parse.
/*
  > It takes the model's output (AIMessage object) and extracts its textual content as a string.
  > One small technical correction to your tutor's explanation: it does not convert the entire object into a string. It extracts the text content from the object.
*/

console.log(MessagesPlaceholder, HumanMessage, AIMessage);

// MessagesPlaceholder : To keep history. In Real projects, it is not directly like this, for that we use "array" in real projects.

// Step 1: Configure the LLM model :-
const llmModel = new ChatOpenAI(
  // we need to pass an object inside ChatOpenAi
  {
    model: "gpt-6.2-sol", // Sir, for explaining the video used : "gpt-4o-mini" and gave the temperature : 0.7 , and told us that we can use any model of our choice.

    apiKey: process.env.OPENAI_API_KEY, // this is the key : we got from OpenAI

    /*
      > Inside the configuration of the model, we can pass some parameters like temperature, max_tokens, etc.
      > If we do not pass any value of temperature, then the default value of the temperature will be used by the model.
    */
  },
);

// Step 2A: Create the chat prompt template :-
const template = ChatPromptTemplate.fromMessages([
  [
    "system", // 1st index : role
    "Tum ek friendly assistant ho.",
    // 2nd index : content
  ],

  /*
    > Now, we will pass old messages we had with Ai, virtually samjho, as if we had old messages with Ai. Sort of context.

    > Let's comment it for now :
    > new MessagesPlaceholder("history"), // yahan puraane messages dena hai, and "history" is the field which we will use now.
  */

  [
    // Inside the child array, the first index : role, second index : content
    "human", // 1st index : role
    "{topic} ko 3 lines mein {language} language mein samjhao",
    // 2nd index : content
  ],
]);

// Custom JavaScript functions

const calculateLength = (text) => {
  // * Will be used in template.pipe(llmModel).pipe(parser).pipe. ...(calculateLength) .......

  /*
    Link - https://chatgpt.com/c/6b34d671-ba28-83ec-b85b-e208e7f9cb0c
    console.log("Generated text :", text); // topic: "Recursion", and every time, same response will not be generated, hence, the length of the text will also change.

    console.log("Length of text :", text.length);
  */

  console.log(
    "------------ We are inside calculateLength function -----------",
  );
  console.log("Generated text :", text);
  console.log("----------------------------------------------");

  // whatever the output is , that output's length will be returned.
  return text.length;
};

const divideBy2 = (length) => {
  // * Will be used in template.pipe(llmModel).pipe(parser).pipe.pipe(divideBy2);

  // Whatever output's length, will be that length will be divided by 2.
  return length / 2;
};

// Step 3: Create the chain :-
// Remember this : Please virtually visualize { virtually matlabh, not in real sense, ie. not whatever what is real as it is. } as if the data is moving from one stage to another, and not in the technical manner, visualizing the output, bcoz that is complicated.
/*
  - Imagine data flowing from one stage to the next,
  where the output of one stage becomes the input of the next.

  - No need to visualize the complicated intermediate chain objects
  returned by each .pipe() call.

  > .pipe() connects the stages.
  > .invoke() executes the chain and makes the data flow.
*/
// https://chatgpt.com/c/6b34a915-6ca4-83ee-b23c-87932609142d
// const chain = template
//   .pipe(llmModel)
//   .pipe(parser)
//   .pipe(calculateLength)
//   .pipe(divideBy2);

// We have replaced that with :
// Step 3: Create the chain
const chain = RunnableSequence.from([
  template,
  llmModel,
  parser,
  calculateLength,
  divideBy2,
]);

// * There is no need to change anything else in your existing code.

/*
  Visualize as if we are doing : 
    const chain1 = template.pipe(llmModel);

    const chain2 = chain1.pipe(parser);

    const chain3 = chain2.pipe(calculateLength);

    const chain4 = chain3.pipe(divideBy2);

    >> Execute the chain :
    const response = await chain4.invoke({ topic: "Recursion",
    language: "English", })
*/

// Step 4: Execute the chain
const response = await chain.invoke({
  topic: "Recursion",
  language: "English",
});

console.log("Response :", response);
console.log("Type of response :", typeof response);

// * LLM model does not remember history , we need to provice it the previous message.

// * The OpenAI API has already returned the response object, which contains the usage property.
