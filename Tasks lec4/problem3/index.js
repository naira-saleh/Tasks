let n = 6
let a = [1,3,2,3,5,0]
let c = 0

for(let i =0;i<n;i++)
{
   if(a.includes(a[i]+1)){
    c++
   }
}
console.log(c)