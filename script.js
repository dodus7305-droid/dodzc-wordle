const stages = [

{
word:"JUMP",
text:"Find the first word (4 letters)"
},

{
word:"SCARE",
text:"Find the second word (5 letters)"
}

];


let currentStage = 0;



function checkWord(){


let input=document.getElementById("guess");

let word=input.value.toUpperCase();


let answer=stages[currentStage].word;



if(word.length !== answer.length){

document.getElementById("message").innerHTML =
"⚠️ This word has " + answer.length + " letters";

return;

}



let row=document.createElement("div");

row.className="row";



for(let i=0;i<answer.length;i++){


let tile=document.createElement("div");

tile.className="tile";

tile.innerHTML=word[i];



if(word[i]===answer[i]){

tile.classList.add("green");

}

else if(answer.includes(word[i])){

tile.classList.add("yellow");

}

else{

tile.classList.add("gray");

}


row.appendChild(tile);


}



document.getElementById("board").appendChild(row);



if(word===answer){


if(currentStage===0){


document.getElementById("message").innerHTML=
"🎉 CONGRATS! STAGE 1 COMPLETE!";


setTimeout(()=>{


currentStage=1;


document.getElementById("stage").innerHTML=
"STAGE 2";


document.getElementById("description").innerHTML=
"Find the second word (5 letters)";


document.getElementById("board").innerHTML="";


document.getElementById("message").innerHTML="";


input.value="";


},1500);



}

else{


document.getElementById("message").innerHTML=
"🔥 CONGRATS! YOU FOUND THE FINAL WORD!";


input.disabled=true;


setTimeout(startJumpscare,1500);


}



}

else{


document.getElementById("message").innerHTML=
"Try again";


}


input.value="";

}




function startJumpscare(){


let scare=document.getElementById("jumpscare");

let sound=document.getElementById("sound");



scare.style.display="block";


sound.volume=1.0;


sound.play();



if(document.documentElement.requestFullscreen){

document.documentElement.requestFullscreen();

}


}




document.getElementById("guess").addEventListener("keydown",function(event){


if(event.key==="Enter"){

checkWord();

}


});