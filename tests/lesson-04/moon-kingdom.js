//Bai1
function createCharacters(){
    const characters =[
        {name: "Hang Vu",level: 4, health: 200},
        {name: "Linh Vu",level: 2, health: 400},
        {name: "Nam Vu",level: 5, health: 600},
        {name: "Duc Vu",level: 6, health: 200}
    ];
    const charactersPowerUp = characters.map(char =>{
        return {
            name: char.name.toLocaleUpperCase(),
            level: char.level*2,
            health: char.health*3
        }
    });
    const possibleWinners = charactersPowerUp.filter(char =>char.health>1000)

    return{
        characters,
        charactersPowerUp,
        possibleWinners
    };
};

const result = createCharacters(); 
console.log(`Mang goc:`, result.characters);
console.log(`Mang moi:`, result.charactersPowerUp);
console.log(`Health > 1000:`, result.possibleWinners);

//Bai2
function printLeaderBoard (){
    const players =[
        {name: "Hang Vu",score: 200},
        {name: "Linh Vu",score: 400},
        {name: "Nam Vu",score: 600},
        {name: "Duc Vu",score: 1200}
    ];
    const playerDesc = players.sort((a,b)=>b.score-a.score);
    return{
        players,
        playerDesc
    };

}
const result1 = printLeaderBoard();
console.log(`Mang diem cao - thap: `,result1.playerDesc);

const medals = ["🥇", "🥈", "🥉"];
result1.playerDesc.forEach((player, index) => {
    if (index < 3) {
        console.log(`${medals[index]} Vị trí ${index + 1}: ${player.name} - ${player.score} điểm`);
    } else {
        console.log(`   Vị trí ${index + 1}: ${player.name} - ${player.score} điểm`);
    }
});
