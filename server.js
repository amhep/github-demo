const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello world!');
});

app.get('/compliment', (req, res) => {
  res.send('You are cooler than Ben!');
});

app.listen(port, () => {
  console.log(`Server running on this port: ${port}`);
});
