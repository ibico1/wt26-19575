const { Sequelize } = require('sequelize');
const mysql = require('mysql2/promise');

// XAMPP: korisnik root, prazna lozinka
const config = { host: 'localhost', user: 'root', password: '' };

const sequelize = new Sequelize('wt10', config.user, config.password, {
    host: config.host,
    dialect: 'mysql',
    logging: false,
    pool: { max: 5, min: 0, acquire: 30000, idle: 10000 }
});

// napravi bazu wt10 ako ne postoji, pa tabele
async function pripremi() {
    const veza = await mysql.createConnection(config);
    await veza.query('CREATE DATABASE IF NOT EXISTS wt10 CHARACTER SET utf8mb4');
    await veza.end();
    await sequelize.sync();
}

module.exports = { sequelize, pripremi };
