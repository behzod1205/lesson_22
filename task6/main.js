import { objectToArray, arrayToObject, stringToBoolean } from "./converters/index.js"

const type = process.argv[2]
const value = process.argv[3]

let result;

    switch(type){
        case "Object":
            result = objectToArray(JSON.parse(value))
            break
        case "Array":
            result = arrayToObject(JSON.parse(value))
            break
        case "String":
            result = stringToBoolean(value)
            break
        case "Boolean":
            result = value === "true" || value === "1"
            break
        default:
            result = "Error! Invalid Type!"
    }
console.log(result)