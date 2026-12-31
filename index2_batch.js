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
/* Link : https://chatgpt.com/c/6b35eeeb-acb4-83ee-b006-8270896473a1
  > Suppose we have 10 inputs. Without an explicit concurrency limit, LangChain may attempt to process all 10 concurrently.

  Cons : Greater chance of hitting API rate limits
  Imagine doing this with 1,000 inputs instead of 10.
  - With respect to user experience, some more time can be taken to show response, the waiting time may be higher, as a maximum of two requests can remain in progress at any given time.
    - Link : https://chatgpt.com/c/6b35eeeb-acb4-83ee-b006-8270896473a1
    - tldraw link : https://www.tldraw.com/f/u_xOtq6BkPRwl8ZE76vI_?d=v-92.-48.1357.955.PNYF2OraGNBRt6bKbeRbZ

  Radhe Radhe
  * > maxConcurrency: 2 allows a maximum of two calls/ two requests to be "in progress" at any given time.

  > maxConcurrency controls concurrent processing,
    not the order of the returned responses.
    - maxConcurrency controls how many requests can be
    processed at the same time.

    - It does not change the order of the responses in
    the final array.

    - Even if a later request finishes before an earlier
    request, the responses are returned in the same
    order as the original inputs.
*/

console.log("---------------------------------------");
console.log("\n response_batch :\n", response_batch);

for (let i = 0; i < response_batch.length; i++) {
  // To print each response :
  console.log("\n", inputs[i].topic, "->", response_batch[i]);
  console.log("type :", typeof response_batch[i]);
}

console.log("---------------------------------------");

// * LLM model does not remember history , we need to provice it the previous message.

// * The OpenAI API has already returned the response object, which contains the usage property.
