let freeShipping={
    "Monopoly": 11.99, 
    "Secret Hitler": 35.99, 
    "Bananagrams": 13.99 
}

let total=0
for(let item in freeShipping){
    total=total+freeShipping[item]
}
if(total>50){
    console.log(true)
}else{
        console.log(false)

}
