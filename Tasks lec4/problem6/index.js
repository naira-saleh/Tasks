let t = 1

let n = 4

let a = [20,1,9,4]

let r = 0

let smallestSum = a[0]+a[1]+1-0

for(let i=0;i<n;i++){
    for(let j=i+1;j<n;j++)
    {
      r = a[i]+a[j]+j-i
    if(r<smallestSum){
         smallestSum=r
    }
    }
}

console.log(smallestSum)