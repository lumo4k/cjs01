const { getFullName } = require("./services/products"); // Destructuring
const config = require("./services/config");
const db = require("./services/database");

async function main() {
    console.log("Olá meu nome é system!");
    // p.getFullName("508", "Mousepad");
    // p.getFullName("408", "Mouse");
    getFullName("208", "teclado");

    console.log(config.configs.dbcon)
    console.log(config.configs.username)
    console.log(config.configs.password)

    db.connectToDatabase("MySql");
    db.disconnectToDatabase("Postgres");
}

main();