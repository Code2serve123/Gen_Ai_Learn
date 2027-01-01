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

// * --------------------- Approach C -----------------

// Approach C : Using Stream :-

// Step 4: Execute the chain using .stream().
const response_stream = await chain.stream({
  profession: "Software engineer",
  topic: "System Design",
  lineCount: 4,
});

// Step 5: Print each chunk as it arrives.
for await (const part of response_stream) {
  // process.stdout.write(part) starts writing the next chunk from exactly
  // where the previous chunk ended, without adding a new line.

  process.stdout.write(part);
}

// Step 6: For better output formatting,
// add a newline after each stream completes.
console.log(); // Start a new line after streaming ends.

// * LLM model does not remember history , we need to provice it the previous message.

// * The OpenAI API has already returned the response object, which contains the usage property.
