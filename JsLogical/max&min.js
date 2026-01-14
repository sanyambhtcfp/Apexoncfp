let arr = [99,100,101,102,103,104];
let max= 0;
let min = Infinity;

for(let i=0;i<arr.length;i++){
    if(arr[i]>max){
        max=arr[i];
    }
    if(arr[i]<min){
        min=arr[i];
    }
}
console.log("max", max);
console.log("min", min);