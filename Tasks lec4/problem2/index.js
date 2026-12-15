let n = 7
let a = [1,2,0,4,0,5,6]

for(let i=0;i<n;i++)
{
    if(a[i]==0){
        let b = a.slice(0,i).reverse();
        for(let j=0;j<i;j++){
            a[j]=b[j];
        }
    }
}
console.log(a.join());