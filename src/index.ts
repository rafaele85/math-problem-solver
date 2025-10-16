import { ChatOpenAI } from "@langchain/openai";
import { ChatPromptTemplate } from "@langchain/core/prompts";

process.env.LANGCHAIN_TRACING_V2 = "false";
process.env.LANGCHAIN_VERBOSE = "false";

const question = process.argv.slice(2).join(" ");
if (!question) {
    console.error("Usage: npx tsx src/index.ts '<math question>'");
    process.exit(1);
}

const model = new ChatOpenAI({
    apiKey: "dummy", // llama.cpp ignores this
    modelName: "local-llama",
    configuration: {
        baseURL: "http://localhost:8080/v1", // llama.cpp HTTP server
    },
});

const prompt = ChatPromptTemplate.fromMessages([
    ["system", "You are a precise math assistant. Compute the exact numeric answer."],
    ["human", "{question}"],
]);

const chain = prompt.pipe(model);
const result = await chain.invoke({ question });

const raw = result.content.toString();

const match = raw.match(/(-?\d+(\.\d+)?)(?!.*\d)/);
const clean = match ? match[1] : "Could not extract number.";

console.log(clean);
