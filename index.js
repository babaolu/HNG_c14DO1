import express from 'express';
import cors from 'cors';

const app = express();
const port = 3001;

app.use(cors())
app.use(express.json());

app.use((req, res, next) => {
  res.set({'Content-Type': 'application/json'});
  next();
});

app.get('/', (req, res) => {
  return res.status(200).json({message: "API is running"});
});

app.get('/health', (req, res) => {
  return res.status(200).json({message: "healthy"});
});

app.get('/me', (req, res) => {
  return res.status(200).json({name: "Babatunde Adeoti", email: "babaolu98@gmail.com",
    github: "https://github.com/babaolu",
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
