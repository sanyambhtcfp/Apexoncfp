let arr = [1, [2, 3], [4, [5, 6]], 7, [[8, 9]]];
let flat =[];

function flattenArray(a){
    for (let i =0 ; i<a.length;i++){
        if(typeof a[i] === "number"){
            flat[flat.length]=a[i];
        }
        else{
            flattenArray(a[i]);
        }
    }
}

flattenArray(arr);
console.log(flat);
