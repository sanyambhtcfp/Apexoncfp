let str= "hello world";
let freq={};
for(let i = 0 ; i<str.length;i++){
    let ch=str[i];


if(freq[ch]===undefined){
    freq[ch]=1;

}
else{
    freq[ch]++;
}}
console.log(freq);