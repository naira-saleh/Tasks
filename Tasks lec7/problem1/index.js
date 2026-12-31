function isRepdigit(num){

    if(num<0){
        return false
    }
    let number = String(num)
 
     for (let digit of number) {
    if (digit !== number[0]) {
      return false;
    }
}
 return true
}
