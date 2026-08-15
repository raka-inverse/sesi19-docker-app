const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Halo dari Sesi 19 - Docker build & push otomatis via GitHub Actions!');
});

app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});
