 let word = "automation"

 let isPrefix = "auto-"

 let cleanPrefix = isPrefix.slice(0,-1)

 let start = word.slice(0,cleanPrefix.length)

 console.log(start==cleanPrefix)


let word2 = "vocation"

let isSuffix = "-logy"

let cleanSuffix = isSuffix.slice(1)

let end = word2.slice(word2.length-cleanSuffix.length)

console.log(end==cleanSuffix)