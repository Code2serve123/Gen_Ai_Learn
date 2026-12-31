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
dotenv.config();
// copied from : https://docs.langchain.com/oss/javascript/integrations/providers/openai
import { ChatOpenAI } from "@langchain/openai";

import { AIMessage, HumanMessage } from "@langchain/core/messages";
import {
  ChatPromptTemplate,
  MessagesPlaceholder,
} from "@langchain/core/prompts";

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

// Step 3: Create the chain :-
// 1 liner
// We have just added : .pipe(parser); // added another pipe() to pipe()
/*
  Yes, conceptually. However, more technically, we are calling the same .pipe() method again to extend the chain.

  * You can also visualize your one-liner as:
  const initialChain = template.pipe(llmModel);
  const chain = initialChain.pipe(parser);
*/

const chain = template.pipe(llmModel).pipe(parser); // is cheez ko syntax ke way se mat samajho, best remember : .pipe() connects the template with the LLM model.
// Second .pipe() extends the resulting chain by connecting the chain, resulted from the first .pipe() with the parser.
// Step 4 : Use the "chain" to generate the response. In short : Execute the chain :-
const response = await chain.invoke({
  /*
    > We will use :
    > AIMessage, HumanMessage
    > topic: "JavaScript",
    > lineCount: 2,
    > Earlier, these were the place holders inside the template, now, we will use : AIMessage, HumanMessage and these are classes, as we saw in the : console.log(MessagesPlaceholder, HumanMessage, AIMessage);
  */
  /*
    Inside the template :
     new MessagesPlaceholder("history"), // yahan puraane messages dena hai, and "history" is the field which we will use now. 
  */
  // Code starts here :
  /*
    history: [
      // AIMessage, HumanMessage : These are classes.
      // first human messaged :
      new HumanMessage("Mera naam Rahul hai"),

      // Ai responded :
      new AIMessage("Hi Rahul ! Kaise help karun ?"),
    ],
  */
  topic: "Recursion",
  language: "English",
});

// console.log("Response.content : ", response.content);
console.log("Response : ", response, "\ntype of response : ", typeof response);
// bcoz we have done : const chain = template.pipe(llmModel).pipe(parser);

/* 
 >> In today's video : We will understaind : template.pipe() . We are doing piping here. And in today's video, we will understand why piping is important. So in your introduction..."
*/

// * LLM model does not remember history , we need to provice it the previous message.

// * The OpenAI API has already returned the response object, which contains the usage property.
