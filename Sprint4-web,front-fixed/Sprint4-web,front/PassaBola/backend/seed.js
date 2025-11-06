const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);



const users = [
  { id: 1, email: 'admin@local', passwordHash: bcrypt.hashSync('123456', 8) }
];

fs.writeFileSync(path.join(dataDir, 'teams.json'), JSON.stringify(teams, null, 2));
fs.writeFileSync(path.join(dataDir, 'players.json'), JSON.stringify(players, null, 2));
fs.writeFileSync(path.join(dataDir, 'users.json'), JSON.stringify(users, null, 2));

console.log('Seeds gerados em', dataDir);
