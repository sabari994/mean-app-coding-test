const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'meanapp'
});

connection.connect(err => {
  if (err) {
    console.log('MySQL error==>', err);
  } else {
    console.log('MySQL connected');
  }
});

module.exports = connection;
