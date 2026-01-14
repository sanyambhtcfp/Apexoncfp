let items = [
    {name: "apple", type: "fruit"},
    {name: "carrot", type: "vegetable"},
    {name: "banana", type: "fruit"}

];

let grouped = [];
for(let i =0;i<items.length;i++){
    let key =items[i].type;
    if(grouped[key]===undefined){
        grouped[key]=[];
    }
    grouped[key].push(items[i]);
}
console.log(grouped);