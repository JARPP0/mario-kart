let bravo = {
    name: 'Bravo',
    Manobrabilidade: 2,
    Velocidade: 3,
    Poder: 2,
    pontos: 0,
}
let triste = {
    name: 'Triste',
    Manobrabilidade: 1,
    Velocidade: 2,
    Poder: 1,
    pontos: 2
}
let linguinha = {
    name: 'Linguinha',
    Manobrabilidade: 1,
    Velocidade: 8,
    Poder: 2,
    pontos: 0
}
let feliz = {
    name: 'Feliz',
    Manobrabilidade: 3,
    Velocidade: 3,
    Poder: 3,
    pontos: 1
}
let gigachad = {
    name: 'Gigachad',
    Manobrabilidade: 4,
    Velocidade: 3,
    Poder: 4,
    pontos: 0
}
let player1 = bravo
let player2 = gigachad
async function rollDice(){
    return Math.floor(Math.random() * 6) + 1
}
function rollBlock(){
    let number = Math.floor(Math.random() * 3) + 1
    let text;
    if(number === 1){
        text = 'Reta'; skill = 'Velocidade';
    }
    else if(number === 2){
        text = 'Curva'; skill = 'Manobrabilidade'
    }
    else{
        text = 'Confronto'; skill = 'Poder'
    }
    return [number, text, skill]
}
async function roundresult(p1, p2){
    dice1 = await rollDice(); dice2 = await rollDice();
    let [number, text, skill] = rollBlock();
    let p1skill;
    let p2skill;
    let winner;
    if(number === 1){
        p1skill = p1.Velocidade
        p2skill = p2.Velocidade
    }
    else if(number === 2){
        p1skill = p1.Manobrabilidade
        p2skill = p2.Manobrabilidade
    }
    else{
        p1skill = p1.Poder
        p2skill = p2.Poder
    }

    if(dice1 + p1skill > dice2 + p2skill){
        winner = [`Vencedor: ${p1.name}`, 1]
        p1.pontos++;
    }
    else if(dice1 + p1skill < dice2 + p2skill){
        winner = [`Vencedor: ${p2.name}`, 2];
        p2.pontos++;
    }
    else winner = ['Empate', 0]

    console.log(
`Bloco a seguir: ${number}, (${text}), Habilidade: ${skill} \n
${p1.name} rolou: ${dice1} | habilidade: ${p1skill} \n
${p2.name} rolou: ${dice2} | habilidade: ${p2skill}\n

Soma de ${p1.name}: ${dice1 + p1skill}
Soma de ${p2.name}: ${dice2 + p2skill}
${winner[0]}

${p1.name}: ${p1.pontos} ${p2.name}: ${p2.pontos}
------------------------------------------------------------------`
)
}
(async function startRace(){
    console.log(`Corrida começando`);
    for(let round = 1; round < 6; round++){
        console.log(`Round ${round}`)
        await roundresult(player1, player2)
    }
    let raceWinner;
    if(player1.pontos > player2.pontos){
        raceWinner = `Vencedor: ${player1.name}`
    }
    else if(player2.pontos > player1.pontos){
        raceWinner = `Vencedor: ${player2.name}`
    }
    else{
        raceWinner = `Empate`
    }
    console.log(raceWinner)
})()