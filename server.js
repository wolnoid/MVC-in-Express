const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const morgan = require('morgan')
const fruitsCtrl = require('./controllers/fruits');


mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

const Fruit = require('./models/fruit.js');

app.use(express.urlencoded({ extended: false }));
app.use(methodOverride('_method'));
// app.use(morgan('dev'));



app.get('/', fruitsCtrl.home)
app.get('/fruits/new', fruitsCtrl.showNewForm)
app.post('/fruits', fruitsCtrl.create)
app.get('/fruits', fruitsCtrl.index);
app.get('/fruits/:fruitId', fruitsCtrl.show)
app.delete('/fruits/:fruitId', fruitsCtrl.fruitDelete)
app.get('/fruits/:fruitId/edit', fruitsCtrl.fruitEdit)
app.put('/fruits/:fruitId', fruitsCtrl.update)



app.listen(3002, () => {
  console.log('The express app is ready!');
});
