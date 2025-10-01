
const pokemon = require('./data.js');


const game = {
  party: [],
  gyms: [
    { location: "Pewter City", completed: false, difficulty: 1 },
    { location: "Cerulean City", completed: false, difficulty: 2 },
    { location: "Vermilion City", completed: false, difficulty: 3 },
    { location: "Celadon City", completed: false, difficulty: 4 },
    { location: "Fuchsia City", completed: false, difficulty: 5 },
    { location: "Saffron City", completed: false, difficulty: 6 },
    { location: "Cinnabar Island", completed: false, difficulty: 7 },
    { location: "Viridian City", completed: false, difficulty: 8 },
  ],
  items: [
    { name: "potion", quantity: 4 },
    { name: "pokeball", quantity: 8 },
    { name: "rare candy", quantity: 99 },
  ],
}
// console.dir(pokemon, { maxArrayLength: null })

game.difficulty = "Easy";

pokemon.forEach(pokemonElement => {
if(pokemonElement.starter){
   game.party.push(pokemonElement)
}
    
})

// game.party.push(pokemon[7])
// game.party.push(pokemon[8])
// game.party.push(pokemon[9])

console.log("pruje",game.party)

game.gyms.forEach(gym => {
    if(gym.difficulty<3){
        gym.completed=true
    }
})
let evolvedPartyPokemons = []
game.party.forEach(partyPokemon=>{
    let index = pokemon.indexOf(partyPokemon);
    evolvedPartyPokemons.push(pokemon[index+1])
})
game.party=evolvedPartyPokemons;

console.log("Posle",game.party)
game.party.forEach(govno=>{
    console.log(govno);
})



pokemon.forEach(poke=>{
  if(poke.starter){
    console.log(poke)
  }
})

// function catchPokemon(pokemonObj){
//   game.party.push(pokemonObj)

// }
// catchPokemon( { number: 30, name: 'Nidorina', type: 'poison', hp: 70, starter: false })
// console.log(game.party)


function catchPokemon(pokemonObj){
  game.party.push(pokemonObj);
  game.items[1].quantity --
}

catchPokemon( { number: 30, name: 'Nidorina', type: 'poison', hp: 70, starter: false })
console.log(game)

game.gyms.forEach(gym=>
{if(gym.difficulty<6){
  gym.completed=true
}
}
)
console.log(game.gyms)

/*
Exercise 13
1. Create a `gymStatus` method in `game` to tally completed and incomplete gyms.
2. How will you iterate through the `gyms` array and update the tally? Remember to log the final tally.

This method should:
  - Not accept any arguments.
  - Initially create a constant `gymTally`, which is an object that has two 
    properties: `completed` and `incomplete`, both of which are initially set to 0.
  - Iterate through the objects in the `game.gyms` array and update the 
    properties on `gymTally` as follows: 
    - `completed` should count how many gyms in the array have a value of `true` 
      for their `completed` property. 
    - `incomplete` should count how many gyms in the array have a value of 
      `false` for their `completed` property.
  - Log the value of `gymTally`.
  - The method should not return anything.

For example, if five gym objects have a value of `true` on their `completed` property and three gym objects have a value of `false` on their `completed` property, the logged value would be: `{ completed: 5, incomplete: 3 }`.

Solve Exercise 13 here:
*/
game.gymStatus = function() {
  const gymTally = { completed: 0, incomplete: 0 };
  this.gyms.forEach(gym => {
    if (gym.completed) {
      gymTally.completed++;
    } else {
      gymTally.incomplete++;
    }       
  }
}
console.log(gymTally)
    /*
Exercise 14
1. Add a `partyCount` method to `game` that counts the number of Pokémon in your party.

This method should:
  - Not accept any arguments.
  - Count the number of Pokemon in the party.
  - return the found number of Pokemon in the party.

Solve Exercise 14 here:
*/
partyCount: function() {
  return this.party.length;
}
console.log(game.partyCount());   

/*
Exercise 15
1. Now, complete gyms with a difficulty below 8. Reflect on how this is similar to or different from the previous gym exercises.
(change the value of `complete` in the qualifying objects from false to true).

Solve Exercise 15 here:
*/
game.gyms.forEach(gym => {
  if (gym.difficulty < 8) {
    gym.completed = true;
  }
});
console.log(game.gyms);


console.log(game)
