const mysql = require('mysql2/promise');

async function testPasswords() {
    const passwords = ['root', 'password', 'admin', '123456', '1234', 'mysql', ''];
    for (const password of passwords) {
        try {
            const connection = await mysql.createConnection({ host: 'localhost', port: 3306, user: 'root', password });
            console.log(`Success! Password is: "${password}"`);
            await connection.end();
            return;
        } catch (e) {
            console.log(`Failed for password: "${password}"`);
        }
    }
    console.log("None of the passwords worked.");
}

testPasswords();
