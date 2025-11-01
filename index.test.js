const {capitalize, reverseString, calculator, caesarCipher, analyzeArray} = require('./index');

test('Capitalize first letter', () => {
    expect(capitalize('character')).toBe('Character')
})
test('Capitalize already capitalized word', () => {
    expect(capitalize('Character')).toBe('Character')
})
test('Capitalize single letter', () => {
    expect(capitalize('a')).toBe('A')
})
test('Capitalize empty string', () => {
    expect(capitalize('')).toBe('')
})

test('Reverse string', () => {
    expect(reverseString('hello')).toBe('olleh')
})
test('Reverse single character', () => {
    expect(reverseString('a')).toBe('a')
})
test('Reverse empty string', () => {
    expect(reverseString('')).toBe('')
})

test('Calculator add', () => {
    expect(calculator.add(2, 3)).toBe(5)
})
test('Calculator subtract', () => {
    expect(calculator.subtract(5, 3)).toBe(2)
})
test('Calculator divide', () => {
    expect(calculator.divide(6, 3)).toBe(2)
})
test('Calculator multiply', () => {
    expect(calculator.multiply(4, 3)).toBe(12)
})
test('Calculator divide by zero', () => {
    expect(calculator.divide(5, 0)).toBe(Infinity)
})
test('Calculator one prameter', () => {
    expect(calculator.add(5)).toBeNaN()
})

test('caesarCipher test1', () => {
    expect(caesarCipher('abc', 1)).toBe('bcd')
})
test('caesarCipher test2', () => {
    expect(caesarCipher('xyz', 3)).toBe('abc')
})
test('caesarCipher zero shifter', () => {
    expect(caesarCipher('ab', 0)).toBe('ab')
})
test('caesarCipher empty String', () => {
    expect(caesarCipher('', 4)).toBe('')
})
test('caesarCipher upper cases', () => {
    expect(caesarCipher('Abc', 1)).toBe('Bcd')
})
test('caesarCipher non alphabetical chars', () => {
    expect(caesarCipher('abc!', 1)).toBe('bcd!')
})

test('analyzeArray test1', () => {
    expect(analyzeArray([1,2,3,4,5])).toEqual({average: 3, min: 1, max: 5, length: 5})
})
test('analyzeArray test2', () => {
    expect(analyzeArray([1,8,3,4,2,6])).toEqual({average: 4, min: 1, max: 8, length: 6})
})
test('analyzeArray one element', () => {
    expect(analyzeArray([1])).toEqual({average: 1, min: 1, max: 1, length: 1})
})
test('analyzeArray zerp element', () => {
    expect(analyzeArray([])).toEqual({average: 0, min: 0, max: 0, length: 0})
})