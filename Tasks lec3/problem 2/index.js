let a = 12
let b = 8

for(let i = 1;i<=Math.min(a,b);i++){
    if(a%i==0 && b%i==0){
       
        result = i

    }
}
console.log(result)