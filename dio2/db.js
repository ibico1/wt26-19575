const mysql = require('mysql');

// XAMPP/WAMP: korisnik root, prazna lozinka
module.exports = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'wt9',
    charset: 'utf8mb4'
});
