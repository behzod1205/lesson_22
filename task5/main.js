import { allInfo } from "./index.js"

const systemInfo = allInfo()

console.log(">>> System Information <<<")
console.log("Memory:", systemInfo.memory)
console.log("---------------------------------------------------")
console.log("Process:", systemInfo.process)
console.log("---------------------------------------------------")
console.log("Uptime:", systemInfo.uptime)