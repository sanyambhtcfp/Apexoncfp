let people = [
    {name:"A", age : 30},
    {name:"B", age : 20},
    {name: "C", age: 25},
];

for(let i=0;i<people.length-1;i++){
    for(let j=0;j<people.length-1-i;j++){
        if(people[j].age > people[j+1].age){
            let temp =people[j];
            people[j]= people[j+1];
            people[j+1]=temp;
        }
    }
}
console.log(people);