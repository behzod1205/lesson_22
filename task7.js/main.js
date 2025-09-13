import { filterArray, sortArray, convertToASCII, changeCase } from "./index.js"

const command = process.argv[2]
const value = process.argv[3]
const condition = process.argv[4]

let result;

switch(command){
    case "filter":
        result = filterArray(JSON.parse(value), condition)
        break
    case "sort":
        result = sortArray(JSON.parse(value))
        break
    case "ascii":
        result = convertToASCII(value)
        break
    case "uppercase":
        result = changeCase(value, "uppercase")
        break
    case "lowercase":
        result = changeCase(value, "lowercase")
        break

    default:
        result = "Error! Invalid Command!"
}

console.log(result)