function capitalize(str){
    return str.charAt(0).toUpperCase() + str.slice(1)
}

function reverseString(str){
    return str.split('').reverse().join('')
}

const calculator = {
    add: (a, b) => a + b, 
    subtract: (a, b) => a - b,
    divide: (a, b) => a / b,
    multiply: (a, b) => a * b,
}

function caesarCipher(str, shifter){
    const shift = ((shifter % 26) + 26) % 26
        return str.split('').map(char => {
        const code = char.charCodeAt(0)
        if (code >= 97 && code <= 122) {
            return String.fromCharCode(((code - 97 + shift) % 26) + 97)
        }
        if (code >= 65 && code <= 90) {
            return String.fromCharCode(((code - 65 + shift) % 26) + 65)
        }
        return char
    }).join('')
}

function analyzeArray(arr){
    if(arr.length === 0) {
        return {
            average: 0,
            min: 0,
            max: 0,
            length: 0
        }
    }
    const sum = arr.reduce((a, b) => a + b, 0)
    const avg = sum / arr.length
    const min = Math.min(...arr)
    const max = Math.max(...arr)
    return {
        average: avg,
        min: min,
        max: max,
        length: arr.length
    }
}

module.exports = {capitalize, reverseString, calculator, caesarCipher, analyzeArray}