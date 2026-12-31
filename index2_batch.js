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
  // pass an object inside ChatOpenAi
  {
    model: "gpt-6.2-sol",
    apiKey: process.env.OPENAI_API_KEY,
  },
);

// * Step 1: Create a template
const template = ChatPromptTemplate.fromMessages([
  ["system", "You are a {profession}."],
  ["human", "Explain {topic} in {lineCount} lines."],
]);

// Step 2 : Create the chain : we have only used the template, llmModel, and parser for creating the structure of the chain involving template :

const chain = template.pipe(llmModel).pipe(parser);
// Till here, we have only created the template and the chain.

// * --------------------- Using .batch() -----------------

const inputs = [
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
    lineCount: 4,
  },
  {
    profession: "Cricketer",
    topic: "Sachin and Virat similarities",
    lineCount: 5,
  },
];

// There is a concept of maxConcurrency,
const response_batch = await chain.batch(inputs, { maxConcurrency: 2 });

console.log("---------------------------------------");
console.log("\n response_batch :\n", response_batch);

console.log(response_batch[0], "\ntype :", typeof response_batch[0]);
console.log(response_batch[1], "\ntype :", typeof response_batch[1]);
console.log(response_batch[2], "\ntype :", typeof response_batch[2]);
console.log("---------------------------------------");

// * LLM model does not remember history , we need to provice it the previous message.

// * The OpenAI API has already returned the response object, which contains the usage property.
