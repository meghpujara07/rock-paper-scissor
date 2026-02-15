let rock=document.querySelector("#a1");
let paper=document.querySelector("#a2");
let scissor=document.querySelector("#a3");



function getRand( min, max){
    return Math.floor(Math.random()*(max-min+1)+min);
}

function win(){
     document.querySelector(".res").innerText+="You win";
     let score=document.querySelector(".display-self").innerHTML;
     score++;
     document.querySelector(".display-self").innerHTML=score;   
}
function lose(){
     document.querySelector(".res").innerText+="You lose";
     let score=document.querySelector(".display-opp").innerHTML;
     score++;
     document.querySelector(".display-opp").innerHTML=score; 
}
function one(){
    document.querySelector(".res").innerText="Oppenent Chooses Rock  ";
}
function two(){
    document.querySelector(".res").innerText="Oppenent Chooses Paper ";
}
function three(){
    document.querySelector(".res").innerText="Oppenent Chooses Scissor  ";
}
paper.addEventListener("click",()=>{
        let d=getRand(1,3);
        if(d==1){
            one();
           win();
        }else if(d==2){
           two();
            document.querySelector(".res").innerText+="It is draw";
        }else{
            three();
           lose();
        }
})

scissor.addEventListener("click",()=>{
        let d=getRand(1,3);
        if(d==1){
            one();
          lose();
        }else if(d==2){
            two();
            win();
        }else{
            three();
            document.querySelector(".res").innerText="Draw";
        }
})

rock.addEventListener("click",()=>{
        let d=getRand(1,3);
        if(d==1){
            one();
            document.querySelector(".res").innerText="It is draw";
        }else if(d==2){
            two();
            lose();
        }else{
            three();
          win();
        }
})















