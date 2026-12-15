let n = 5

let a = [4,1,3,10,8]
 let minIndex = 0
 let maxIndex = 0
for(let i=1;i<n;i++)
{
    if(a[i]<a[minIndex]) minIndex=i
 if(a[i]>a[maxIndex]) maxIndex=i
}

let minValue=a[minIndex]

let maxValue=a[maxIndex]

a[minIndex]=maxValue
a[maxIndex]=minValue
console.log(a.join())