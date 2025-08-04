// npm --v
// local dependency - this project
// npm i <packageName>

// global dependency - any project
// npm install -g <packageName>

// package.json - manifest file (store important info about project)
// manual approach >> (create package.json in the root, create properties etc)
// npm init >> (step by step, press enter to skip)
// npm init -y >> (everything is default)

const _ = require('lodash')

const items = [1,[2,[3,[4]]]]
const newItems = _.flattenDeep(items)
console.log(newItems)