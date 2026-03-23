const command = process.argv[2];

if (!command) {
  console.log('Uso: node command [comando]');
  process.exit(1);
}

const handler = require(`./app/Commands/${command}`);
handler.run();
