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

// There is a concept of maxConcurrency, and we will use : returnExceptions
const response_batch = await chain.batch(
  inputs,
  { maxConcurrency: 2 },
  { returnExceptions: true },
  // { returnExceptions: true } : Allows individual errors to be returned in the array. So that, the program doesn't crash in between as we have handled it via exceptions. Could have used try-catch, but in the world of Gen-Ai it is the standard, as it reduces the length of program. So, get adapted with it with the : forEach loop below.
);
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
// 1. Why do we need returnExceptions?
// Suppose we have three inputs, but the third request fails because of a server issue.
/*
  Without returnExceptions :
  The batch throws an error instead of returning the response array.

  With { returnExceptions: true } object :-
  Successful responses and errors are returned together in an array.
*/

console.log("---------------------------------------");
// console.log("\n response_batch :\n", response_batch); // we have commented this, as because, if any server error occurs, atleast the program will keep on running, as we have using : { returnExceptions: true }

/*
  for (let i = 0; i < response_batch.length; i++) {
    // To print each response :
    console.log("\n", inputs[i].topic, "->", response_batch[i]);
    console.log("type :", typeof response_batch[i]);
  }
*/

// please use this loop and we have practiced it during React Days : forEach((item, index)=>{}); Here, r : item {in React} ie. response in GenAi, i : index. Basics : "response_batch" is an array and in JS, we can use forEach() method, with an array.
response_batch.forEach((r, i) => {
  // In small technical detail :

  if (r instanceof Error) {
    // Error : is a "JS" Class. We are checking whether, r is an instance of Error class . { r : an object referenced via variable named as "r" }
    console.log(inputs[i].topic, "-> Error:", r.message);
  } else {
    // If r is not an instance of Error class, it is clear that no server error has occured, we will get the response.
    // Radhe Radhe
    console.log(inputs[i].topic, "->", r); // print the response "r"
  }
});

console.log("---------------------------------------");

// * LLM model does not remember history , we need to provice it the previous message.

// * The OpenAI API has already returned the response object, which contains the usage property.
