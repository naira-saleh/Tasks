let x = 4
let y = 9

let sum = 0
for(let i=Math.min(x,y)+1;i<Math.max(x,y);i++){

    if(i%2!==0){
        sum+=i
    }
}
console.log(sum)