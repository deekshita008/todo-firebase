import axios from 'axios';
import express from 'express';

const app = express();
// const port = 3000;

// app.get(()=>{})
app.get('/', (req, res) => {
  res.send('hi bujji');
});
app.get('/getting', func);
function func(req, res) {
  const array = [1, 0, 1];
  res.send(array);
  //here u cant send multiple responses
  //   array.map((i) => {
  //     res.send(i);
  //   });
}
app.listen(3000, () => {
  console.log(`Example app listening on port }`);
});
