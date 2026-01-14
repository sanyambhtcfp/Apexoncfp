// let str = "palidrome";
// let isPalidrome=true;

// for(let i = 0; i<str.length/2;i++){
//     if(str[i]!=str[str.length -1 -i]){
//         isPalidrome=false;
//         break;
//     }
// }
// if(isPalidrome){
//     console.log("palidrome");
// }else{
//     console.log("not palidrome");
// }

// check for number as palidrome 

let num = 121;
let rev = 0 ;
let originalNum = num;

while(num>0){
    let digit  = num%10;
    rev =digit + rev*10;
    num = Math.floor(num /10);
}

if(rev == originalNum){
    console.log("palidrome");
}
else{
    console.log("not palidrome");
}
