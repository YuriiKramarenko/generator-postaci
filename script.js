function createCharakter(name, rola){
    return{
        name: name,
        rola: rola,
        level: 1,
        equipment: {
            weapon: "",
            armor: "",
            items: []
        }
    }
}

const myCharakter = createCharakter("Juri", "Ryzerz")

console.log(myCharakter)

function addItem(charakter, item){
    charakter.
}