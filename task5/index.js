import * as os from "node:os"
import { uptime } from "./uptime.js"
import { processInfo } from "./process.js"
import { memory } from "./memory.js"

export function allInfo(){
    return {
        uptime: uptime(os.uptime()),
        process: processInfo(),
        memory: memory(os.freemem(), os.totalmem())
    }
}