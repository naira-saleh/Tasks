let n = 5

let a = [5,6,2,3,2]

let min = 0

for(let i=0;i<n;i++)
{
  if(a[i]<a[min]){
    min=i
  }  
}
console.log(a[min],min+1)