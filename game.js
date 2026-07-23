// STARMINER IDLE
// Full Game Engine


let game = {

    ore:0,
    titanium:0,
    crystal:0,
    uranium:0,

    credits:100,

    power:1,


    droneLevel:0,
    droneCost:10,


    laserLevel:0,
    laserCost:100,


    offlineEfficiency:0.5,


    knowledge:0,


    totalMined:0,


    achievements:[],


    lastSave:Date.now()

};




// NUMBER FORMATTER

function format(n){

    if(n>=1000000000)
        return (n/1000000000).toFixed(2)+"B";


    if(n>=1000000)
        return (n/1000000).toFixed(2)+"M";


    if(n>=1000)
        return (n/1000).toFixed(2)+"K";


    return Math.floor(n);

}




// UPDATE UI

function update(){


document.getElementById("ore").innerHTML=
format(game.ore);


document.getElementById("titanium").innerHTML=
format(game.titanium);


document.getElementById("crystal").innerHTML=
format(game.crystal);


document.getElementById("uranium").innerHTML=
format(game.uranium);


document.getElementById("knowledge").innerHTML=
game.knowledge;



document.getElementById("power").innerHTML=
format(game.power);



document.getElementById("droneLevel").innerHTML=
game.droneLevel;


document.getElementById("droneCost").innerHTML=
format(game.droneCost);



document.getElementById("laserLevel").innerHTML=
game.laserLevel;


document.getElementById("laserCost").innerHTML=
format(game.laserCost);



document.getElementById("offline").innerHTML=

Math.floor(game.offlineEfficiency*100)+"%";


}







// MINING

function mine(){


game.ore += game.power;


game.totalMined += game.power;



let chance=Math.random();


if(chance < .05)
game.titanium++;


if(chance < .01)
game.crystal++;


if(chance < .002)
game.uranium++;



checkAchievements();


}



setInterval(()=>{

mine();

update();

},1000);







// MANUAL MINING


document
.getElementById("mineButton")
.onclick=function(){


game.ore+=50;


game.totalMined+=50;


update();


};








// DRONE UPGRADE


document
.getElementById("droneUpgrade")
.onclick=function(){


if(game.credits>=game.droneCost){


game.credits-=game.droneCost;


game.droneLevel++;


game.power+=1;


game.droneCost=
Math.floor(game.droneCost*1.35);


update();


}

};







// LASER UPGRADE


document
.getElementById("laserUpgrade")
.onclick=function(){


if(game.credits>=game.laserCost){


game.credits-=game.laserCost;


game.laserLevel++;


game.power+=5;


game.laserCost=
Math.floor(game.laserCost*1.45);


update();


}

};









// SELL ORE FOR CREDITS


setInterval(()=>{


let sell=Math.floor(game.ore/25);



if(sell>0){


game.credits+=sell;


game.ore-=sell;


}


update();


},5000);









// RESEARCH


document
.getElementById("research")
.onclick=function(){


let cost=(game.knowledge+1)*5000;



if(game.credits>=cost){


game.credits-=cost;


game.offlineEfficiency+=0.05;


if(game.offlineEfficiency>1)

game.offlineEfficiency=1;



update();


}


};









// GALAXY RESET


document
.getElementById("resetGalaxy")
.onclick=function(){


if(game.totalMined<100000)

return;



game.knowledge++;


game.power=
1+(game.knowledge*10);



game.ore=0;


game.credits=100;



update();


};








// ACHIEVEMENTS


function checkAchievements(){



let list=
document.getElementById("achievementList");



if(game.totalMined>=1000 &&
!game.achievements.includes("First Mining Operation")){


game.achievements.push(
"First Mining Operation"
);


}




if(game.totalMined>=1000000 &&
!game.achievements.includes("Millionaire Miner")){


game.achievements.push(
"Millionaire Miner"
);


}



list.innerHTML="";



game.achievements.forEach(x=>{


let li=document.createElement("li");


li.innerHTML="🏆 "+x;


list.appendChild(li);


});



}









// OFFLINE MINING


function offline(){


let seconds=

(Date.now()-game.lastSave)/1000;



seconds=Math.min(seconds,7200);



let reward=Math.floor(

seconds*
game.power*
game.offlineEfficiency

);



if(reward>0){



document
.getElementById("offlinePopup")
.style.display="flex";



document
.getElementById("offlineText")
.innerHTML=

`

You were away:

${Math.floor(seconds/60)} minutes

<br><br>

Mining efficiency:

${Math.floor(game.offlineEfficiency*100)}%

<br><br>

Collected:

<br>

🪨 ${format(reward)} Ore

`;




document
.getElementById("collect")
.onclick=function(){


game.ore+=reward;


document
.getElementById("offlinePopup")
.style.display="none";


update();


};


}


}









// SAVE SYSTEM


function save(){


game.lastSave=Date.now();


localStorage.setItem(
"StarMinerIdle",
JSON.stringify(game)
);


}






function load(){


let data=

localStorage.getItem(
"StarMinerIdle"
);



if(data){


game=JSON.parse(data);


offline();


}



update();


}





document
.getElementById("save")
.onclick=save;




setInterval(save,5000);



load();