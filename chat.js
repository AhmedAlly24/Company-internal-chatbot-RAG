import readline from 'node:readline/promises';
import Groq from 'groq-sdk';
import { vectorStore } from './prepare.js';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function chat() {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

    while (true) {
        const question = await rl.question('You: ');
        if (question === '/bye') {
            break;
        }

        // Retrieval
        const relevantChunks = await vectorStore.similaritySearch(question, 3);
        const context = relevantChunks.map((chunk) => chunk.pageContent).join('\n\n');

        const SYSTEM_PROMPT = `You are an assistant for question-answering tasks. Use the following relevant pieces of retrieved context to answer the question. If you don't know the answer, say I don't know.`;

        const userQuery = `Question: ${question}
        Relevant context: ${context}
        Answer:`;
        const completion = await groq.chat.completions.create({
            messages: [
                {
                    role: 'system',
                    content: SYSTEM_PROMPT,
                },
                {
                    role: 'user',
                    content: userQuery,
                },
            ],
            model: 'llama-3.3-70b-versatile',
        });

        console.log(`Assistant: ${completion.choices[0].message.content}`);
    }

    rl.close();
}

chat();




















// import * as pdfjsLib from 'pdfjs-dist';

// // Then use it in your code
// pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

// // Rest of your chat.js code...

// import readline from 'node:readline/promises';
// import Groq from 'groq-sdk';
// import { vectorStore } from './prepare.js';


// const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// export async function chat() {
//     const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

//     while (true) {
//         const question = await rl.question('You: ');
//         if (question === '/bye') {
//             break;
//         }

//         // retrieval
//         const relevantChunks = await vectorStore.similaritySearch(question, 3);
//         const context = relevantChunks.map((chunk) => chunk.pageContent).join('\n\n');

//         const SYSTEM_PROMPT = `You are an assistant for question-answering tasks. Use the following relevant pieces of retrieved context to answer the question. If you don't know the answer, say I don't know.`;

//         const userQuery = `Question: ${question}
//         Relevant context: ${context}
//         Answer:`;
//         const completion = await groq.chat.completions.create({
//             messages: [
//                 {
//                     role: 'system',
//                     content: SYSTEM_PROMPT,
//                 },
//                 {
//                     role: 'user',
//                     content: userQuery,
//                 },
//             ],
//             model: 'llama-3.3-70b-versatile',
//         });

//         console.log(`Assistant: ${completion.choices[0].message.content}`);
//     }

//     rl.close();
// }

// chat();
























// // import Groq from "groq-sdk";
// // import readline from 'node:readline/promises'
// // import {vectorStore}  from './prepare.js'

// // const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
   

// //    export  async function chat(){
// //     const rl =readline.createInterface({input:process.stdin,output:process.stdout})

// //     while(true){
// //     const question = await rl.question('You: ')

// //     if(question === '/bye'){
// //       break;
// //     }

// //     //Retrieval
// //      const relevantChunks=await vectorStore.similaritySearch(question,3)

// //     const context=relevantChunks.map(chunk =>chunk.pageContent).join('\n\n');
// //     // console.log(context);

// //    const SYSTEM_PROMPT=`You are an assistant  for question  answering task.Use the following
// //    relevent pieces of retrieved context to answer the question.If you don't kmow the answer say
// //     i don't know`;

// //     const userQuery =`Question:${question}
// //      Relevent content:${context} 
// //      answer:`

// //       const completion = await groq.chat.completions.create({
// //     messages: [
// //       {
// //       role:'system',
// //       content:SYSTEM_PROMPT
// //       },
// //       {
// //         role: "user",
// //         content: userQuery,
// //       },
// //     ],
// //     model: "openai/gpt-oss-20b",
// // })
// // console.log(`Assistant: ${completion.choices[0].message.content}`);
// // }

// // rl.close();
// // }

// // chat();
// import readline from 'node:readline/promises';
// import Groq from 'groq-sdk';
// import { vectorStore } from './prepare.js';

// const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// export async function chat() {
//     const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

//     while (true) {
//         const question = await rl.question('You: ');
//         if (question === '/bye') {
//             break;
//         }

//         // retrieval
//         const relevantChunks = await vectorStore.similaritySearch(question, 3);
//         const context = relevantChunks.map((chunk) => chunk.pageContent).join('\n\n');

//         const SYSTEM_PROMPT = `You are an assistant for question-answering tasks. Use the following relevant pieces of retrieved context to answer the question. If you don't know the answer, say I don't know.`;

//         const userQuery = `Question: ${question}
//         Relevant context: ${context}
//         Answer:`;
        
//         const completion = await groq.chat.completions.create({
//             messages: [
//                 {
//                     role: 'system',
//                     content: SYSTEM_PROMPT,
//                 },
//                 {
//                     role: 'user',
//                     content: userQuery,
//                 },
//             ],
//             model: 'llama-3.3-70b-versatile',
//         });

//         console.log(`Assistant: ${completion.choices[0].message.content}`);
//     }

//     rl.close();
// }

// chat();
