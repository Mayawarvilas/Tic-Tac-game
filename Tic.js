let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset-btn");
let msg_Winner=document.querySelector("#msg-Winner");
let new_continer=document.querySelector(".newcontiner");
let new_btn=document.querySelector("#newGame");
let matchDraw=document.querySelector("#match-draw");
let turn0 = true; //playerX,PlayerY
let count=0;
const winPatter=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

boxes.forEach((box)=>{
   box.addEventListener("click",() =>{
   
    if(turn0){
        box.innerText="O";//player X,player O
        turn0=false;
        
    }else{
        box.innerText="X";
        turn0=true;
        
    }
    box.disabled=true;
    count++;
   let iswinner= checkWinner();
   if(count==9 && !iswinner){
    gamedraw();
   }
   });
});
const gamedraw=()=>{
    msg_Winner.innerText=`Game was Draw`;
    new_continer.classList.remove("hide");
    disabledFun();
};
const resetgame=()=>{
    turn0=true;
    enbledFun();
    new_continer.classList.add("hide");

};
const disabledFun=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};
const enbledFun=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};

const showWinner= (value) =>{
     msg_Winner.innerText= `Congrulastions ,Winner is ${value}`;
     new_continer.classList.remove("hide");
     disabledFun();
};
const checkWinner=()=>{
    for(let pattern of winPatter){
     let psvalu1=boxes[pattern[0]].innerText;
     let psvalu2 =boxes[pattern[1]].innerText;
     let psvalu3=boxes[pattern[2]].innerText;

     if(psvalu1 !="" && psvalu2 !="" && psvalu3 !=""){
       
        if(psvalu1===psvalu2 && psvalu2===psvalu3){
            console.log("winnner",psvalu1);
            showWinner(psvalu1);
            return true;
        }
        }
        
      
    }
    
};
new_btn.addEventListener("click",resetgame);
resetBtn.addEventListener("click",resetgame);