let n = 5

let a = [1,2,3,4,5]

let r = []

while(a.length>0){
r.push(a.shift())
if(a.length>0){
    r.push(a.pop())
}
}
console.log(r.join())