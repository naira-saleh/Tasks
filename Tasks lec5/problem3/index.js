let sentence = "I am finding Nemo"

let index = sentence.split(" ").indexOf("Nemo")

if(index==-1){
    console.log("I can't find Nemo :(")
}else{
    console.log("I found Nemo at " + (index+1) + "!")
}