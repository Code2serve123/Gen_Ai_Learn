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

// Here, we will see multiple inputs :
const inputs = [
  // see the await chai.invoke(), there since we only pass only one object , hence no need to pass array. But, here we can pass array of objects.
  {
    profession: "Physics teacher",
    topic: "Black Hole",
    lineCount: 3,
  },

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

// We will wrap a for-of loop around step 4 and step 5 :
for (const input of inputs) {
  // * for aesthetics :
  // *------------------------------
  console.log("\nTopic:", input.topic);
  // *------------------------------

  // Real part of wrapping :
  // Step 4: Execute the chain using .stream().
  const response_stream = await chain.stream(input);

  // Step 5: Print each chunk as it arrives.
  for await (const part of response_stream) {
    // process.stdout.write(part) starts writing the next chunk from exactly
    // where the previous chunk ended, without adding a new line.

    process.stdout.write(part);
    // process.stdout.write() ek baar mein yaad rakhna, no need to go : process.stdout, then process.stdout.write() bcoz that is not needed in this new era of interview and learning, as so many important things are there.
  }

  // each input is like :
  /*
    >> this object we used to send inside .stream()
    {
      profession: "Physics teacher",
      topic: "Black Hole",
      lineCount: 3,
    }
  */

  // Step 6: For better output formatting,
  // add a newline after each stream completes.
  // * As a result output looks good and segregated.
  console.log(); // Start a new line after streaming ends.
}

// * LLM model does not remember history , we need to provice it the previous message.

// * The OpenAI API has already returned the response object, which contains the usage property.
