import * as os from "node:os"
import { checkMemory } from "./check_memory.js"

const freeMemory = os.freemem()

const input = process.argv[2]

if (input === "check-memory"){
    console.log("Free Memory:", checkMemory(freeMemory))
}else{
    console.log("no command provided!")
}

console.log("Total Memory:", checkMemory(os.totalmem()))