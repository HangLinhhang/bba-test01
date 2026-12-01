let playerName = "Mario";
const currentLives = 3;

let coins1 = 25;
let coins2 = 30;
let coins3 = 45;

console.log(`Tong 3 level la ${(coins1+coins2+coins3)/3}`);

console.log(`So du la ${(coins1+coins2+coins3)%3}`);

let powerUp ="mushroom";
let effect ='';

if (powerUp === "mushroom"){
    effect = "Mario becomes Super";
}else if (powerUp === "flower"){
    effect = "Mario can shoot fireballs";
}else if (powerUp === "star"){
    effect = "Mario is invincible";
}else if (powerUp === "none"){
    effect = "Mario is normal";
}else{
    effect = "Unknowm power-up";
}

console.log(effect);
