const { Client } = require('pg');
const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();

const client = new Client({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,           
  password: process.env.DB_PASSWORD,   
  database: process.env.DB_NAME,       
  port: Number(process.env.DB_PORT || 5432),

})
client.connect()
    .then(() => console.log('Connected to PostgreSQL'))

app.get('/',(req,res)=>{
    res.send(" welcome to my app");
})

app.get('/users', async (_req, res) => {
  try {
    const { rows } = await client.query('SELECT id, name, age FROM users ORDER BY id');
    res.json(rows);
  } catch (err) {
    console.error('Query error:', err);
    res.status(500).send('Database error');
  }
});
app.listen(process.env.PORT,() => {
    console.log(`Server is running on port ${process.env.PORT}`);
})
    


