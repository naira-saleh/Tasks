function lonelyInteger(array){
    for(let num of array){
        if(!array.includes(-num)){
            return num
        }
    }
}