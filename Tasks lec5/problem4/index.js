let array = ["mavis","senaida","letty"]

let newArray =[]

for(let i = 0;i<array.length;i++){
let capMe = array[i].slice(0,1).toUpperCase()
let restName = array[i].slice(1).toLowerCase()
newArray.push(capMe+restName)
}
console.log(newArray)