import { add } from "./math/add.js"
import { sub } from "./math/sub.js"
import { div } from "./math/div.js"
import { mul } from "./math/mul.js"


const valuveA = Number(process.argv[2])
const input = process.argv[3]
const valuveB = Number(process.argv[4])



let result;

switch(input){
    case "+":
        result = add(valuveA, valuveB)
        break
    case "-":
        result = sub(valuveA, valuveB)
        break
    case "/":
        result = div(valuveA, valuveB)
        break
    case "*":
        result = mul(valuveA, valuveB)
        break  
    default:
        result = "Error! invalid operator!"  
}

console.log(result)