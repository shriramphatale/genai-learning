import {get_encoding} from 'tiktoken'

const encoderForGpt2 = get_encoding("gpt2");

const encode = encoderForGpt2.encode('Hello, i am shriram') // tokens
console.log(encode)

const deco = encoderForGpt2.decode(encode) // tokens -> text
console.log(new TextDecoder().decode(deco))



// Uint32Array(7) [  // tokens
//   15496,  11, // token Ids
//    1312, 716,
//   10157, 343,
//     321
// ]