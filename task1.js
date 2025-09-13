class CaesarCipher{
    constructor(shift){
        this.shift = shift
    }

    encode(text){
        let newText = text.toUpperCase()
        let result = ""
        for (let ch of newText){
            if (ch.match(/[A-Z]/i)){
                let code = ch.charCodeAt(0) + this.shift
                if (code > 90){
                    code = 65 + (code - 91)
                    result += String.fromCharCode(code)
                }else{
                    result += String.fromCharCode(code)
                }
            }else{
                result += ch
            }
        }
        return result
    }

    decode(text){
        let newText = text.toUpperCase()
        let result = ""
        for (let ch of newText){
            if (ch.match(/[A-Z]/i)){
                let code = ch.charCodeAt(0) - this.shift
                if (code < 65){
                    code = 90 - (64 - code)
                    result += String.fromCharCode(code)
                }else{
                    result += String.fromCharCode(code)
                }
            }else{
                result += ch
            }
        }
        return result
    }
}

let c = new CaesarCipher(5)

console.log(c.encode("Codewars"))
console.log(c.decode("BFKKQJX"))
console.log(c.encode("z!"))