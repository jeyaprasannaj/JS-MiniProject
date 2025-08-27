let inputbox=document.getElementById("input");
const cf=document.getElementById("cf");
const fc=document.getElementById("fc");
const submitbtn=document.getElementById("submitbtn");
const ans=document.getElementById("myh3");

submitbtn.onclick=function(){
    
    if(cf.checked){
        let result=Number(inputbox.value);
        result=result*(9/5)+32;
        ans.textContent=result;
    }
    else if(fc.checked){
        let result=Number(inputbox.value);
        result=(5/9)*(result-32);
        ans.textContent=result;
    }
    else{
        ans.textContent="Select a unit";
    }
    
}