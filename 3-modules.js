//   In CommonJS library every file is module (by default)
//   Modules - encapsulated code (only in minimum)

//   Destructuring steps
//   1. Alamin mo yung variables ng object, yung pagkakasunod-sunod
//   2. Copy their names, this properties will have their own variable

const sayHi = require('./5-utils.js')
const { name1, name2, name3 } = require('./4-names.js')
const data = require('./6-alternative_flavor.js')
require('./7-mind_grenade(IIFE).js')

// console.log(data)
// sayHi(name1)
// sayHi(name2)
// sayHi(name3)
