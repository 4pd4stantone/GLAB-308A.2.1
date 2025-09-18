const adventurer = {
  name: "Robin",
  health: 10,
  inventory: ["sword", "potion", "artifact"],
  companion: {
    name: "Leo",
    type: "Cat",
    companion: {
      name: "Frank",
      type: "Flea",
      belongings: ["small hat", "sunglasses"],
    },
  },
  roll(mod = 0) {
    const result = Math.floor(Math.random() * 20) + 1 + mod;
    console.log(`${this.name} rolled a ${result}.`);
  },
};

adventurer.inventory[0];

console.log(adventurer.inventory[0]);

for (const details in adventurer) {
  console.log(adventurer[details]);
}

adventurer.roll()
adventurer.roll()
adventurer.roll()
adventurer.roll()

// Part 2

class Character {
    static maxHealth = 100;
    static roles = ['Fighter', 'Healer', 'Wizard']
  constructor (name) {
    this.name = name;
    this.health = 100;
    this.inventory = [];
  }
  roll(mod = 0) {
    const result = Math.floor(Math.random() * 20) + 1 + mod;
    console.log(`${this.name} rolled a ${result}.`);
  }
}

console.log(Character.maxHealth)

const robin = new Character("Robin");
robin.inventory = ["sword", "potion", "artifact"];
robin.companion = new Character("Leo");
robin.companion.type = "Cat";
robin.companion.companion = new Character("Frank");
robin.companion.companion.type = "Flea";
robin.companion.companion.inventory = ["small hat", "sunglasses"];

console.log(robin)

robin.companion.roll()
robin.companion.roll()
robin.companion.roll()
robin.companion.roll()

// Part 3

class Adventurer extends Character {
  constructor (name, role, gainExp, attack) {
    super(name);
    // Adventurers have specialized roles.
    this.role = role;
    // Every adventurer starts with a bed and 50 gold coins.
    this.inventory.push("bedroll", "50 gold coins");
    this.gainExp = gainExp;
    this.attack = attack;
  }
  
  // Adventurers have the ability to scout ahead of them.
  scout () {
    console.log(`${this.name} is scouting ahead...`);
    super.roll();
  }
  spell() {
    console.log("Fire style Jitsu")
  }
  attack() {
    const damage = Math.floor(Math.random() * 10) + 1;
    target.health -= damage;
    console.log(`${this.name} attacks ${target.name} for ${damage} damage.`);
  }
}

const troy = new Adventurer('Troy', "adventurer", 100, 500)
console.log(troy)

//Part 4




