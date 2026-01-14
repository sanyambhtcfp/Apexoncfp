function SecLargestno(arr){
    let max = -Infinity;
    let secMax = -Infinity;
    for(let i =0;i<arr.length;i++){
        if(arr[i]>max){
            secMax = max;
            max = arr[i];
        }
        else if(arr[i]> secMax && arr[i]!=max){
            secMax=arr[i];
        }
    }
    return secMax;

}
console.log(SecLargestno([1,2,3,4,5,6,7,8,9]));