function createCharakter(name, rola){
    return{
        name: name,
        rola: rola,
        level: 1,
        skills: [],
        equipment: {
            weapon: "",
            armor: "",
            items: [],
            opis: ""
        }
    }
}



function addItem(charakter, item){
    charakter.equipment.items.push(item)
}


function learnSkill(charakter, skil){
    charakter.skills.push(skil)
}

function levelUp(charakter){
    const Poziom = charakter.level
    charakter.level = Poziom +1
}

function characterDescription(charakter){
    charakter.opis.push()
}


const myCharakter = createCharakter("Juri", "Ryzerz")

addItem(myCharakter, "miecz")

learnSkill(myCharakter, "skok")

levelUp(myCharakter)

characterDescription(character)

console.log(myCharakter);

