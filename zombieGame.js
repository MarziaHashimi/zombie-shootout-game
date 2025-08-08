// 1. Create a player object with a name, health, current weapon and an inventory of weapons
const player = {
  name: "ZombieHunter",
  health: 100,
  currentWeapon: "pistol",
  inventory: {
    knife: { damage: 10, ammo: Infinity },
    pistol: { damage: 25, ammo: 3 },
    shotgun: { damage: 50, ammo: 1 },
    flamethrower: { damage: 60, ammo: 2 } // extra weapon
  }
};

// 2. Crete at least 3 different zombie types
const zombies = [
  { type: "Walker", health: 60 },
  { type: "Runner", health: 40 },
  { type: "Brute", health: 100 }
];

// 3. Select a zombie to fight
let currentZombie = zombies[0];

console.log("Game starting...");
console.log(`A wild ${currentZombie.type} appears with ${currentZombie.health} health!`);
console.log(`Player: ${player.name}, Health: ${player.health}`);
console.log(`Weapon selected: ${player.currentWeapon}`);

function attackZombie() {
  let weapon = player.inventory[player.currentWeapon];

  if (!weapon) {
    console.log("Selected weapon not found in inventory.");
    return;
  }

  // 4. Check if weapon has ammo
  if (weapon.ammo > 0 || weapon.ammo === Infinity) {
    console.log(`Attacking with ${player.currentWeapon}...`);
    currentZombie.health -= weapon.damage;
    if (weapon.ammo !== Infinity) {
      weapon.ammo--;
    }
    console.log(`Zombie ${currentZombie.type} health is now: ${currentZombie.health}`);

    // Zombie attacks if still alive
    if (currentZombie.health > 0) {
      let zombieDamage = Math.floor(Math.random() * 20) + 5;
      player.health -= zombieDamage;
      console.log(`${currentZombie.type} attacks back and does ${zombieDamage} damage!`);
      console.log(`Player health is now: ${player.health}`);
    } else {
      console.log(`You defeated the ${currentZombie.type}!`);
    }
  } else {
    // 5. Fall back to melee weapon (knife)
    console.log(`${player.currentWeapon} is out of ammo! Switching to knife.`);
    player.currentWeapon = "knife";
    attackZombie(); 
  }
}

// 6. Run the attack logic repeatedly until the zombie is defeated or player dies
while (currentZombie.health > 0 && player.health > 0) {
  attackZombie();
}

// 7. final status
console.log("\n--- Final Status ---");
console.log(`Player Health: ${player.health}`);
console.log(`Zombie (${currentZombie.type}) Health: ${currentZombie.health}`);
console.log("Weapon Ammo:");
for (let w in player.inventory) {
  let weapon = player.inventory[w];
  console.log(`${w}: ${weapon.ammo}`);
}
