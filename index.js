// Jai Ma Shri Radhe

/* 
  Topic : Invoke vs Batch vs Stream
*/

import dotenv from "dotenv";
dotenv.config();
// copied from : https://docs.langchain.com/oss/javascript/integrations/providers/openai
import { ChatOpenAI } from "@langchain/openai";

import { AIMessage, HumanMessage } from "@langchain/core/messages";
import {
  ChatPromptTemplate,
  MessagesPlaceholder,
} from "@langchain/core/prompts";

// Step 1: Import RunnableParallel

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

// * Although, not necessary here, but I have still kept it, for revision purpose, to see in the output that these are classes.
console.log(MessagesPlaceholder, HumanMessage, AIMessage);

// MessagesPlaceholder : To keep history. In Real projects, it is not directly like this, for that we use "array" in real projects.

// Step 1: Configure the LLM model :-
const llmModel = new ChatOpenAI(
  // we need to pass an object inside ChatOpenAi
  {
    model: "gpt-6.2-sol",

    apiKey: process.env.OPENAI_API_KEY,
  },
);

// * Step 1: Create a common template
const template = ChatPromptTemplate.fromMessages([
  ["system", "You are a {profession}."],
  ["human", "Explain {topic} in {lineCount} lines."],
]);

// Create the chain : we have only used the template, llmModel, and parser for creating the structure of the chain involving template :

const chain = template.pipe(llmModel).pipe(parser);
// Till here, we have only created the blueprint.

// * --------------------- Approach A -----------------
// * Approach A : Using .invoke() :-

// Step 2 : Using .invoke() :-
// Scenario: I want an explanation of only one topic.
const response = await chain.invoke({
  profession: "Physics teacher",
  topic: "Black Hole",
  lineCount: 3,
});

console.log("---------------------------------------");
console.log(response); // no need to use response.content
console.log(typeof response); // string, bcoz of parser being used.
console.log("---------------------------------------");

// * --------------------- Approach B -----------------

// Approach B : Using Batch :-

// we can even pass the inputs inside the await chain.batch() :
/*
  const inputs = [
    [
      {
        role: "system",
        content: "You are a Physics teacher.",
      },
      {
        role: "user",
        content: "Explain Black Hole in 3 lines.",
      },
    ],
    [
      {
        role: "system",
        content: "You are a Software engineer.",
      },
      {
        role: "user",
        content: "Explain System Design in 5 lines.",
      },
    ],
  ];
*/

const response_batch = await chain.batch([
  // see the await chai.invoke(), there since we only pass only one object , hence no need to pass array. But, here we can pass array of objects.

  // first batch :
  {
    profession: "Physics teacher",
    topic: "Black Hole",
    lineCount: 3,
  },
  // second batch :
  {
    profession: "Software engineer",
    topic: "System Design",
    lineCount: 5,
  },
]);

console.log("---------------------------------------");
console.log("\n response_batch :\n", response_batch);

// Checking whether response_batch references to an array or not :
console.log(Array.isArray(response_batch)); // true

// console.log(response[0].content);
console.log(response_batch[0], "\ntype :", typeof response_batch[0]);
console.log(response_batch[1], "\ntype :", typeof response_batch[1]);
console.log("---------------------------------------");

// * LLM model does not remember history , we need to provice it the previous message.

// * The OpenAI API has already returned the response object, which contains the usage property.
