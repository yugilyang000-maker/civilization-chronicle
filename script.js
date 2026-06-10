const SIZE = 60;

let year = 0;
let simulation = null;

let countries = [];
let world = [];

const COLORS = [
"🟥","🟦","🟩","🟨","🟪",
"🟧","🟫","⬛","🔷","🔶",
"🔺","🔻","🟤","⚫","⚪"
];

const NAMES = [
"아르칸",
"벨리아",
"노르딕",
"에스탄",
"루멘",
"타르곤",
"세리온",
"아스카",
"베르칸",
"칼도르",
"드라켄",
"엘도라",
"실바르",
"오르칸",
"발렌"
];

function addLog(text){

const log =
document.getElementById("log");

log.innerHTML =
`<div class="logEntry">${text}</div>`
+
log.innerHTML;

}

function getAge(tech){

if(tech < 3)
return "🪨 석기시대";

if(tech < 6)
return "🥉 청동기시대";

if(tech < 10)
return "⚔️ 철기시대";

if(tech < 15)
return "🏰 중세";

if(tech < 20)
return "🚢 대항해시대";

if(tech < 30)
return "🏭 산업혁명";

return "🚀 현대";
}

function createCountries(){

countries = [];

for(let i=0;i<15;i++){

countries.push({

name:NAMES[i],

color:COLORS[i],

population:
1000 +
Math.floor(Math.random()*1000),

military:
50 +
Math.floor(Math.random()*50),

technology:
1,

economy:
50,

stability:
80,

capitalX:null,
capitalY:null,

alive:true

});

}

}

function createWorld(){

world = [];

for(let y=0;y<SIZE;y++){

let row=[];

for(let x=0;x<SIZE;x++){

row.push("🌊");

}

world.push(row);

}

for(let i=0;i<8;i++){

let startX =
Math.floor(
Math.random()*(SIZE-10)
)+5;

let startY =
Math.floor(
Math.random()*(SIZE-10)
)+5;

generateContinent(
startX,
startY
);

}

for(let country of countries){

placeCountry(country);

}

}

function generateContinent(
startX,
startY
){

let points = [
[startX,startY]
];

world[startY][startX] =
"⬜";

for(let i=0;i<700;i++){

let point =
points[
Math.floor(
Math.random()*points.length
)
];

let x = point[0];
let y = point[1];

const dirs = [
[1,0],
[-1,0],
[0,1],
[0,-1]
];

let dir =
dirs[
Math.floor(
Math.random()*dirs.length
)
];

let nx = x + dir[0];
let ny = y + dir[1];

if(

nx > 1 &&
nx < SIZE-2 &&
ny > 1 &&
ny < SIZE-2

){

world[ny][nx] = "⬜";

points.push([
nx,
ny
]);

}

}

}

function placeCountry(country){

let tries = 0;

while(tries < 5000){

let x =
Math.floor(
Math.random()*(SIZE-2)
)+1;

let y =
Math.floor(
Math.random()*(SIZE-2)
)+1;

if(world[y][x] === "⬜"){

world[y][x] =
country.color;

country.capitalX = x;
country.capitalY = y;

return;

}

tries++;

}

}

function countTerritory(color){

let count = 0;

for(let y=0;y<SIZE;y++){

for(let x=0;x<SIZE;x++){

if(
world[y][x] === color
){

count++;

}

}

}

return count;

}

function renderMap(){

let html = "";

for(let row of world){

html +=
row.join("")
+
"<br>";

}

document.getElementById(
"map"
).innerHTML = html;

}

function getRank(territory){

if(territory >= 120)
return "🌎 초제국";

if(territory >= 70)
return "👑 제국";

if(territory >= 40)
return "🏰 강국";

if(territory >= 20)
return "⚔️ 중견국";

return "🏕️ 소국";

}

function renderCountries(){

let html = "";

for(let country of countries){

if(!country.alive)
continue;

let territory =
countTerritory(
country.color
);

html += `

<div class="countryCard">

<b>
${country.color}
${country.name}
</b>

<br>

🏆
${getRank(
territory
)}

<br>

🌍 영토 :
${territory}

<br>

👥 인구 :
${country.population}

<br>

⚔️ 군사 :
${country.military}

<br>

💰 경제 :
${country.economy}

<br>

🧠 기술 :
${country.technology}

<br>

📜 시대 :
${getAge(
country.technology
)}

<br>

😊 안정도 :
${country.stability}

</div>

`;

}

document.getElementById(
"countries"
).innerHTML =
html;

}

function renderLeaderboard(){

let strongest = null;

let bestScore = -1;

for(let country of countries){

if(!country.alive)
continue;

let score =

countTerritory(
country.color
)*10

+

country.population

+

country.military*5

+

country.technology*20

+

country.economy*3;

if(score > bestScore){

bestScore = score;

strongest = country;

}

}

if(!strongest)
return;

document.getElementById(
"leaderInfo"
).innerHTML =

`

<b>
${strongest.color}
${strongest.name}
</b>

<br>

👑 세계 패권국

<br><br>

🌍 영토 :
${countTerritory(
strongest.color
)}

<br>

👥 인구 :
${strongest.population}

<br>

🧠 기술 :
${strongest.technology}

<br>

📜 시대 :
${getAge(
strongest.technology
)}

`;

}
function expandCivilizations(){

let changes=[];

for(let y=0;y<SIZE;y++){

for(let x=0;x<SIZE;x++){

let tile = world[y][x];

if(!COLORS.includes(tile))
continue;

const dirs = [
[1,0],
[-1,0],
[0,1],
[0,-1]
];

for(let dir of dirs){

let nx = x + dir[0];
let ny = y + dir[1];

if(
nx >= 0 &&
nx < SIZE &&
ny >= 0 &&
ny < SIZE
){

if(world[ny][nx] === "⬜"){

if(Math.random() < 0.04){

changes.push({
x:nx,
y:ny,
color:tile
});

}

}

}

}

}

}

for(let change of changes){

world[change.y][change.x] =
change.color;

}

}

function warSystem(){

let changes=[];

for(let y=0;y<SIZE;y++){

for(let x=0;x<SIZE;x++){

let attacker = world[y][x];

if(!COLORS.includes(attacker))
continue;

const dirs = [
[1,0],
[-1,0],
[0,1],
[0,-1]
];

for(let dir of dirs){

let nx = x + dir[0];
let ny = y + dir[1];

if(
nx >= 0 &&
nx < SIZE &&
ny >= 0 &&
ny < SIZE
){

let defender =
world[ny][nx];

if(
COLORS.includes(defender)
&&
defender !== attacker
){

let attackCountry =
countries.find(
c => c.color === attacker
);

let defendCountry =
countries.find(
c => c.color === defender
);

if(
!attackCountry ||
!defendCountry
)
continue;

let chance =

(
attackCountry.military +
attackCountry.technology*10 +
attackCountry.economy
)

/

(
attackCountry.military +
defendCountry.military +

attackCountry.technology*10 +
defendCountry.technology*10 +

attackCountry.economy +
defendCountry.economy
);

if(Math.random() < chance){

changes.push({

x:nx,
y:ny,
color:attacker

});

}

}

}

}

}

}

for(let change of changes){

world[change.y][change.x] =
change.color;

}

}

function randomEvents(){

if(Math.random() < 0.01){

let aliveCountries =
countries.filter(
c => c.alive
);

if(aliveCountries.length === 0)
return;

let country =

aliveCountries[
Math.floor(
Math.random()*aliveCountries.length
)
];

let roll =
Math.floor(
Math.random()*3
);

if(roll === 0){

country.population =
Math.floor(
country.population*0.8
);

addLog(
`☠️ 서기 ${year}년 ${country.name}에 흑사병 발생`
);

}

if(roll === 1){

country.economy += 30;

addLog(
`✨ 서기 ${year}년 ${country.name} 황금기 도래`
);

}

if(roll === 2){

country.stability -= 20;

addLog(
`🌪️ 서기 ${year}년 ${country.name} 대기근 발생`
);

}

}

}

function checkCollapse(){

for(let country of countries){

if(!country.alive)
continue;

let territory =
countTerritory(
country.color
);

if(
territory <= 0
){

country.alive = false;

addLog(
`💀 서기 ${year}년 ${country.name} 멸망`
);

}

}

}

function nextYear(){

year++;

document.getElementById(
"year"
).innerText =
`서기 ${year}년`;

for(let country of countries){

if(!country.alive)
continue;

country.population +=
Math.floor(
country.population*0.02
);

country.military +=
Math.floor(
Math.random()*3
);

country.economy +=
Math.floor(
Math.random()*2
);

country.technology +=
Math.random() < 0.2
? 1
: 0;

}

expandCivilizations();

warSystem();

randomEvents();

checkCollapse();

renderMap();

renderCountries();

renderLeaderboard();

}

function startSimulation(){

if(simulation !== null)
return;

simulation =
setInterval(
nextYear,
300
);

}

function stopSimulation(){

clearInterval(
simulation
);

simulation = null;

}

createCountries();

createWorld();

renderMap();

renderCountries();

renderLeaderboard();

addLog(
"🌍 문명 연대기 시작"
);
// ===== 지도 확대/축소 기능 =====

let mapZoom = 0.55;

function zoomIn(){

mapZoom += 0.1;

document.getElementById("map").style.zoom =
mapZoom;

}

function zoomOut(){

mapZoom -= 0.1;

if(mapZoom < 0.2){
mapZoom = 0.2;
}

document.getElementById("map").style.zoom =
mapZoom;

}

document.getElementById("map").style.zoom =
mapZoom;

let titleHistory = {};

function nationEvolutionSystem(){

for(let country of countries){

if(!country.alive) continue;

let territory =
countTerritory(country.color);

let title = "부족";

if(country.technology >= 5)
title = "왕국";

if(territory >= 30)
title = "제국";

if(territory >= 80)
title = "연방";

if(
titleHistory[country.name] !== title
){

titleHistory[country.name] = title;

addLog(
`👑 서기 ${year}년 ${country.name} ${title} 성립`
);

}

}

}

setInterval(
nationEvolutionSystem,
1000
);

setInterval(()=>{

for(let country of countries){

if(!country.alive) continue;

if(
country.technology === 20
){

addLog(
`🏭 서기 ${year}년 ${country.name} 산업혁명`
);

}

if(
country.technology === 30
){

addLog(
`🚀 서기 ${year}년 ${country.name} 현대화 달성`
);

}

}

},1000);

setInterval(()=>{

if(
year > 1500 &&
Math.random() < 0.02
){

addLog(
`🔥 서기 ${year}년 세계대전 발발`
);

for(let country of countries){

country.military += 30;

}

}

},2000);

setInterval(()=>{

for(let country of countries){

if(!country.alive) continue;

if(country.technology < 15)
continue;

if(Math.random() < 0.02){

country.economy += 20;

country.population += 500;

addLog(
`🚢 서기 ${year}년 ${country.name} 해외 식민지 건설`
);

}

}

},2000);

setInterval(()=>{

for(let country of countries){

if(!country.alive) continue;

if(country.stability > 25)
continue;

if(Math.random() < 0.1){

country.population =
Math.floor(country.population*0.8);

country.military =
Math.floor(country.military*0.7);

country.stability += 30;

addLog(
`⚔️ 서기 ${year}년 ${country.name} 내전 발생`
);

}

}

},2000);

setInterval(()=>{

if(Math.random() < 0.01){

let alive =
countries.filter(
c => c.alive
);

if(alive.length === 0)
return;

let country =
alive[
Math.floor(
Math.random()*alive.length
)
];

country.economy += 50;

country.technology += 2;

addLog(
`✨ 서기 ${year}년 ${country.name} 황금시대`
);

}

},3000);

setInterval(()=>{

for(let country of countries){

if(!country.alive) continue;

let territory =
countTerritory(country.color);

if(territory < 80)
continue;

if(Math.random() < 0.03){

country.stability -= 20;

addLog(
`🗽 서기 ${year}년 ${country.name}에서 독립운동 발생`
);

}

}

},3000);

setInterval(()=>{

if(Math.random() < 0.02){

let alive =
countries.filter(
c=>c.alive
);

if(alive.length===0)
return;

let country =
alive[
Math.floor(
Math.random()*alive.length
)
];

let disaster = [

"대지진",
"홍수",
"가뭄",
"화산폭발"

];

let event =
disaster[
Math.floor(
Math.random()*disaster.length
)
];

country.population =
Math.floor(
country.population*0.9
);

country.economy =
Math.floor(
country.economy*0.9
);

addLog(
`☄️ 서기 ${year}년 ${country.name} ${event} 발생`
);

}

},2500);

setInterval(()=>{

if(Math.random() < 0.01){

let alive =
countries.filter(
c=>c.alive
);

if(alive.length===0)
return;

let country =
alive[
Math.floor(
Math.random()*alive.length
)
];

country.stability += 20;
country.technology += 1;

addLog(
`🏛️ 서기 ${year}년 ${country.name} 문화 황금기`
);

}

},3000);

setInterval(()=>{

for(let country of countries){

if(!country.alive) continue;

if(country.technology >= 50){

addLog(
`🚀 서기 ${year}년 ${country.name} 인공위성 발사`
);

country.technology += 5;

}

}

},5000);

let religions = [];

setInterval(()=>{

if(
year > 100 &&
Math.random() < 0.01
){

let alive =
countries.filter(
c => c.alive
);

if(alive.length === 0)
return;

let founder =

alive[
Math.floor(
Math.random()*alive.length
)
];

const names = [

"태양교",
"달의교",
"빛의교",
"천공교",
"용의교",

"불꽃교",
"대지교",
"별의교",
"영원의교",
"질서교"

];

let religion =

names[
Math.floor(
Math.random()*names.length
)
];

religions.push({

name:religion,

founder:founder.name

});

addLog(
`☪️ 서기 ${year}년 ${religion} 탄생 (${founder.name})`
);

}

},4000);

setInterval(()=>{

if(
religions.length === 0
)
return;

if(Math.random() < 0.01){

let religion =

religions[
Math.floor(
Math.random()*religions.length
)
];

addLog(
`⚔️ 서기 ${year}년 ${religion.name} 성전 발발`
);

for(let country of countries){

if(!country.alive)
continue;

country.military += 20;

}

}

},5000);

setInterval(()=>{

for(let country of countries){

if(!country.alive)
continue;

if(
country.technology >= 70 &&
!country.hasNukes
){

country.hasNukes = true;

addLog(
`☢️ 서기 ${year}년 ${country.name} 핵무기 개발`
);

}

}

},5000);

setInterval(()=>{

let superpowers =

countries
.filter(
c =>
c.alive &&
c.technology >= 60
);

if(
superpowers.length < 2
)
return;

if(Math.random() < 0.02){

let a =
superpowers[
Math.floor(
Math.random()*superpowers.length
)
];

let b =
superpowers[
Math.floor(
Math.random()*superpowers.length
)
];

if(a === b)
return;

addLog(
`🧊 서기 ${year}년 ${a.name} ↔ ${b.name} 냉전 시작`
);

}

},5000);

setInterval(()=>{

let strongest = null;

let best = 0;

for(let country of countries){

if(!country.alive)
continue;

let power =

country.population +
country.military*10 +
country.technology*20 +
country.economy*5;

if(power > best){

best = power;

strongest = country;

}

}

if(
strongest &&
best > 20000
){

addLog(
`👑 서기 ${year}년 ${strongest.name} 대제 즉위`
);

}

},6000);

setTimeout(()=>{

for(let i=0;i<500;i++){

let x =
Math.floor(
Math.random()*SIZE
);

let y =
Math.floor(
Math.random()*SIZE
);

if(
world[y][x] === "⬜"
){

world[y][x] = "⛰️";

}

}

renderMap();

addLog(
"🏔️ 세계에 산맥이 형성되었습니다."
);

},100);

setTimeout(()=>{

for(let i=0;i<200;i++){

let x =
Math.floor(
Math.random()*SIZE
);

let y =
Math.floor(
Math.random()*SIZE
);

if(
world[y][x] === "⬜"
){

world[y][x] = "🌊";

}

}

renderMap();

addLog(
"🌊 강과 호수가 생성되었습니다."
);

},200);

setInterval(()=>{

for(let country of countries){

if(!country.alive)
continue;

let territory =
countTerritory(
country.color
);

if(territory > 100){

country.stability += 1;

}

if(territory > 150){

country.stability -= 2;

}

}

},1000);

setInterval(()=>{

for(let country of countries){

if(!country.alive)
continue;

let territory =
countTerritory(
country.color
);

if(
territory > 200 &&
Math.random() < 0.03
){

country.population =
Math.floor(
country.population*0.8
);

country.military =
Math.floor(
country.military*0.7
);

addLog(
`💥 서기 ${year}년 ${country.name} 제국 분열`
);

}

}

},3000);

setInterval(()=>{

for(let country of countries){

if(!country.alive) continue;

if(country.technology < 15)
continue;

if(Math.random() < 0.03){

country.population += 200;
country.economy += 15;

addLog(
`🚢 서기 ${year}년 ${country.name} 원양 항해 성공`
);

}

}

},2000);

setInterval(()=>{

let alive =
countries.filter(
c=>c.alive
);

if(alive.length < 2)
return;

if(Math.random() < 0.05){

let attacker =
alive[
Math.floor(
Math.random()*alive.length
)
];

let defender =
alive[
Math.floor(
Math.random()*alive.length
)
];

if(attacker === defender)
return;

attacker.economy += 10;
attacker.military += 5;

defender.population =
Math.floor(
defender.population*0.98
);

addLog(
`⚓ 서기 ${year}년 ${attacker.name} 해상 원정`
);

}

},2500);

const NEW_NATIONS = [

"노바리아",
"에스텔",
"루시안",
"카르디아",
"알테아",

"베스티아",
"하이란",
"제노스",
"마르칸",
"실베르"

];

setInterval(()=>{

for(let country of countries){

if(!country.alive)
continue;

let territory =
countTerritory(
country.color
);

if(
territory > 120 &&
Math.random() < 0.02
){

let newName =

NEW_NATIONS[
Math.floor(
Math.random()*NEW_NATIONS.length
)
];

addLog(
`🗽 서기 ${year}년 ${country.name}에서 ${newName} 독립 선언`
);

country.stability -= 20;

}

}

},4000);

setInterval(()=>{

if(
year > 800 &&
Math.random() < 0.01
){

addLog(
`🏴‍☠️ 서기 ${year}년 해적 황금기 시작`
);

for(let country of countries){

country.economy -= 5;

}

}

},5000);


setInterval(()=>{

if(Math.random() < 0.02){

let alive =
countries.filter(
c=>c.alive
);

if(alive.length < 2)
return;

let country =

alive[
Math.floor(
Math.random()*alive.length
)
];

country.economy += 30;

addLog(
`💰 서기 ${year}년 ${country.name} 무역 번영`
);

}

},3000);

setInterval(()=>{

if(Math.random() < 0.005){

let alive =
countries.filter(
c=>c.alive
);

if(alive.length===0)
return;

let country =

alive[
Math.floor(
Math.random()*alive.length
)
];

country.technology += 3;
country.economy += 50;

addLog(
`🏛️ 서기 ${year}년 ${country.name} 세계 불가사의 건설`
);

}

},6000);

setInterval(()=>{

for(let country of countries){

if(!country.alive)
continue;

if(
country.technology >= 25 &&
!country.democracy
){

country.democracy = true;

country.electionYear =
year + 20;

addLog(
`🗳️ 서기 ${year}년 ${country.name} 민주주의 도입`
);

}

}

},3000);

setInterval(()=>{

for(let country of countries){

if(!country.alive)
continue;

if(!country.democracy)
continue;

if(
year >= country.electionYear
){

country.electionYear += 20;

let turnout =
50 +
Math.floor(
Math.random()*50
);

country.stability += 5;

country.economy +=
Math.floor(
Math.random()*10
);

addLog(
`🗳️ 서기 ${year}년 ${country.name} 총선 실시 (투표율 ${turnout}%)`
);

}

}

},1000);

setInterval(()=>{

for(let country of countries){

if(!country.alive)
continue;

if(!country.democracy)
continue;

if(Math.random() < 0.15){

addLog(
`🔄 서기 ${year}년 ${country.name} 정권 교체`
);

country.stability += 10;

}

}

},4000);

setInterval(()=>{

for(let country of countries){

if(!country.alive)
continue;

if(!country.democracy)
continue;

if(
country.stability < 20 &&
Math.random() < 0.2
){

country.democracy = false;

addLog(
`⚠️ 서기 ${year}년 ${country.name} 민주주의 붕괴`
);

}

}

},3000);

setInterval(()=>{

for(let attacker of countries){

if(!attacker.alive)
continue;

if(attacker.technology < 20)
continue;

if(Math.random() > 0.02)
continue;

let enemyTiles = [];

for(let y=0;y<SIZE;y++){

for(let x=0;x<SIZE;x++){

if(
world[y][x] !== attacker.color &&
COLORS.includes(world[y][x])
){

enemyTiles.push({
x,y
});

}

}

}

if(enemyTiles.length === 0)
continue;

let tile =

enemyTiles[
Math.floor(
Math.random()*enemyTiles.length
)
];

world[tile.y][tile.x] =
attacker.color;

addLog(
`🌎 서기 ${year}년 ${attacker.name} 해외 식민지 획득`
);

renderMap();

}

},4000);

setTimeout(()=>{

for(let y=0;y<SIZE;y++){

for(let x=0;x<SIZE;x++){

if(
world[y][x] === "🌊" &&
Math.random() < 0.35
){

world[y][x] = "⬜";

}

}

}

renderMap();

addLog(
"🌍 해수면 하강으로 육지가 확장되었습니다."
);

},500);

setInterval(()=>{

for(let country of countries){

if(!country.alive)
continue;

let cx = country.capitalX;
let cy = country.capitalY;

if(cx == null || cy == null)
continue;

for(let dy=-2;dy<=2;dy++){

for(let dx=-2;dx<=2;dx++){

let nx = cx + dx;
let ny = cy + dy;

if(
nx >= 0 &&
nx < SIZE &&
ny >= 0 &&
ny < SIZE
){

if(
world[ny][nx] === "⬜"
){

if(Math.random() < 0.3){

world[ny][nx] =
country.color;

}

}

}

}

}

}

renderMap();

},1500);

setInterval(()=>{

let changes=[];

for(let y=1;y<SIZE-1;y++){

for(let x=1;x<SIZE-1;x++){

let tile = world[y][x];

if(!COLORS.includes(tile))
continue;

let neighbors = {};

const dirs = [

[1,0],
[-1,0],
[0,1],
[0,-1]

];

for(let dir of dirs){

let nx = x + dir[0];
let ny = y + dir[1];

let color =
world[ny][nx];

if(COLORS.includes(color)){

neighbors[color] =
(neighbors[color]||0)+1;

}

}

let best = tile;
let bestCount = 0;

for(let color in neighbors){

if(neighbors[color] > bestCount){

bestCount =
neighbors[color];

best = color;

}

}

if(bestCount >= 3){

changes.push({
x,
y,
color:best
});

}

}

}

for(let c of changes){

world[c.y][c.x] =
c.color;

}

renderMap();

},3000);

setInterval(()=>{

for(let country of countries){

if(!country.alive)
continue;

country.peaceBonus =
(country.peaceBonus || 0) + 1;

}

},1000);

setInterval(()=>{

if(Math.random() < 0.03){

let alive =
countries.filter(c=>c.alive);

if(alive.length < 2)
return;

let a =
alive[Math.floor(Math.random()*alive.length)];

let b =
alive[Math.floor(Math.random()*alive.length)];

if(a === b)
return;

addLog(
`🤝 서기 ${year}년 ${a.name} ↔ ${b.name} 외교 협정 체결`
);

a.stability += 5;
b.stability += 5;

}

},3000);

setInterval(()=>{

if(Math.random() < 0.02){

let alive =
countries.filter(c=>c.alive);

if(alive.length===0)
return;

let country =
alive[Math.floor(Math.random()*alive.length)];

country.economy += 40;

addLog(
`💹 서기 ${year}년 ${country.name} 경제 호황`
);

}

},3500);

setInterval(()=>{

if(Math.random() < 0.01){

let alive =
countries.filter(c=>c.alive);

if(alive.length===0)
return;

let country =
alive[Math.floor(Math.random()*alive.length)];

country.technology += 5;

addLog(
`🔬 서기 ${year}년 ${country.name} 과학 혁명`
);

}

},5000);

setTimeout(()=>{

for(let country of countries){

if(country.money === undefined){

country.money = 1000;

}

if(country.debt === undefined){

country.debt = 0;

}

}

addLog(
"💰 국가 재정 시스템 도입"
);

},100);

setInterval(()=>{

for(let country of countries){

if(!country.alive)
continue;

country.money +=

Math.floor(
country.population / 100
);

}

},1000);

setInterval(()=>{

for(let country of countries){

if(!country.alive)
continue;

country.money -=

Math.floor(
country.military / 5
);

}

},1000);

setInterval(()=>{

for(let country of countries){

if(!country.alive)
continue;

if(country.money < 0){

country.debt +=
Math.abs(country.money);

country.money = 0;

}

}

},1000);

setInterval(()=>{

for(let country of countries){

if(!country.alive)
continue;

if(country.debt > 10000){

country.debt =
Math.floor(
country.debt * 0.8
);

country.stability -= 20;

addLog(
`💸 서기 ${year}년 ${country.name} 국가 파산`
);

}

}

},3000);

setInterval(()=>{

if(Math.random() < 0.01){

let alive =
countries.filter(
c=>c.alive
);

if(alive.length===0)
return;

let country =
alive[
Math.floor(
Math.random()*alive.length
)
];

country.money += 500;

addLog(
`📈 서기 ${year}년 ${country.name} 투자 붐`
);

}

},4000);

function saveGame(){

const saveData = {

year,
countries,
world

};

localStorage.setItem(
"civilizationSave",
JSON.stringify(saveData)
);

addLog(
"💾 게임 저장 완료"
);

}


function loadGame(){

let saveData =
localStorage.getItem(
"civilizationSave"
);

if(!saveData){

addLog(
"❌ 저장 데이터 없음"
);

return;

}

saveData =
JSON.parse(saveData);

year =
saveData.year;

countries =
saveData.countries;

world =
saveData.world;

renderMap();
renderCountries();
renderLeaderboard();

document.getElementById(
"year"
).innerText =
`서기 ${year}년`;

addLog(
"📂 게임 불러오기 완료"
);

}

setTimeout(()=>{

if(
!document.getElementById(
"nationInfo"
)
){

let box =
document.createElement("div");

box.id = "nationInfo";

box.innerHTML =

`
<h2>🏛 국가 정보</h2>

<div id="nationDetails">

국가를 선택하세요.

</div>
`;

document.body.insertBefore(
box,
document.getElementById("logSection")
);

}

},1000);

function showCountryInfo(country){

let debt =
country.debt || 0;

document.getElementById(
"nationDetails"
).innerHTML =

`
<h3>
${country.color}
${country.name}
</h3>

👥 인구 :
${country.population}

<br>

⚔️ 군사 :
${country.military}

<br>

💰 경제 :
${country.economy}

<br>

🏦 부채 :
${debt}

<br>

🧠 기술 :
${country.technology}

<br>

😊 안정도 :
${country.stability}

<br>

🌍 영토 :
${countTerritory(
country.color
)}

<br>

📜 시대 :
${getAge(
country.technology
)}

`;
}

setInterval(()=>{

let cards =

document.querySelectorAll(
".countryCard"
);

cards.forEach((card,index)=>{

card.onclick = ()=>{

let alive =

countries.filter(
c=>c.alive
);

if(alive[index]){

showCountryInfo(
alive[index]
);

}

};

});

},2000);

setTimeout(()=>{

let title = document.createElement("div");

title.innerHTML = `
<div id="gameTitle">

<h1>🌍 문명 연대기</h1>

<p>
한 세계의 역사를 지켜보세요
</p>

</div>
`;

document.body.prepend(title);

},100);

setInterval(()=>{

if(!document.getElementById("worldStats")){

let panel =
document.createElement("div");

panel.id = "worldStats";

document.body.insertBefore(
panel,
document.getElementById("mainLayout")
);

}

let alive =
countries.filter(c=>c.alive);

let totalPop = 0;

for(let c of alive){

totalPop += c.population;

}

document.getElementById(
"worldStats"
).innerHTML =

`
🌎 생존 국가 : ${alive.length}

<br>

👥 세계 인구 :
${totalPop}

<br>

📅 현재 연도 :
${year}
`;

},1000);

let gameSpeed = 300;

function setSpeed(speed){

gameSpeed = speed;

stopSimulation();

simulation =
setInterval(
nextYear,
gameSpeed
);

}

let timeline = [];

const oldAddLog = addLog;

addLog = function(text){

timeline.push(text);

oldAddLog(text);

};