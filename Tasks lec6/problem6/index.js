let students = [
  { "name": "John", "notes": [3, 5, 4] },
  { "name": "Max", "notes": [1, 4, 6] },
  { "name": "Zygmund", "notes": [1, 2, 3] }
]

let array = []

for(let student of students){
    let top=Math.max(0,...student.notes)
    array.push({name:student.name,topNote:top})
}
console.log(array)