// Jai Ma Shri Radhe

/* Purpose for using RunnableParallel :
  > Until now, we have been working with sequential execution.

  * But suppose we want the AI to perform two different tasks "using the 'same input' " :-
    - Explain Recursion in three lines.
    - Generate an MCQ about Recursion.
    Instead of one task depending on the output of another task, both tasks can receive the same input independently.

  Link - https://chatgpt.com/c/6b33bcbc-7264-83ec-b0ea-6e2248711a3f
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
import { RunnableParallel } from "@langchain/core/runnables";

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

// Step 2A: Create the explanation template
const explainPrompt = ChatPromptTemplate.fromMessages([
  ["system", "Tum ek friendly assistant ho."],
  ["human", "{topic} ko 3 lines mein {language} language mein samjhao"],
]);

// Step 2B: Create the quiz template
const quizPrompt = ChatPromptTemplate.fromMessages([
  ["system", "You are a helpful teacher."],
  [
    "human",
    "Create an MCQ on {topic} in {language} with four options and the correct answer.",
  ],
]);

// Step 3A: Create the explanation chain
const explainChain = explainPrompt.pipe(llmModel).pipe(parser);

// Step 3B: Create the quiz chain
const quizChain = quizPrompt.pipe(llmModel).pipe(parser);

// Step 3C: Create the parallel chain
const parallelChain = RunnableParallel.from({
  // These key value pairs will be used in response object as : response.explanation , response.quiz

  explanation: explainChain,
  quiz: quizChain,
});

// Earlier we had :
/*
  const chain = RunnableSequence.from([
    template,
    llmModel,
    parser,
    calculateLength,
    divideBy2,
  ]);
*/

// Remember, we are still creating the blueprint. Data has not started flowing.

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

// Step 4: Execute the parallel chain
// Earlier our Step 4 was : Execute the chain

const response = await parallelChain.invoke({
  topic: "Recursion",
  language: "English",
});

console.log("-----------------------------------------");
console.log("Explanation:", response.explanation);
console.log("-----------------------------------------");
console.log("Quiz:", response.quiz);
console.log("-----------------------------------------");

console.log("Type of response:", typeof response);

/* Link : https://chatgpt.com/c/6b3507e5-5894-83ec-a756-992cba64d98d
What remains unchanged?
  - dotenv.config()
  - ChatOpenAI
  - llmModel configuration
  - StringOutputParser
  - parser instance
  - Your understanding of .pipe() and .invoke()
*/

// * LLM model does not remember history , we need to provice it the previous message.

// * The OpenAI API has already returned the response object, which contains the usage property.
