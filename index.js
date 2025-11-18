require('dotenv').config();
const express = require('express');
const app = express();
const mongoose = require('mongoose')


const users = require('./routes/users');
const quizzes = require('./routes/quizzes');
const tests = require('./routes/tests');
const auth = require('./routes/auth')

app.use(express.json());
app.use('/api/users', users);
app.use('/api/quizzes', quizzes);   
app.use('/api/tests', tests);
app.use('/api/auth', auth);

//connect to mongoDB
mongoose.connect('mongodb://localhost/quiz-api', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('Connected to MongoDB...'))
.catch(err => console.error('Could not connect to MongoDB...', err));

// Basic route
app.get('/', (req, res) => {
  res.send('Quiz API is running...');
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Listening on port ${port}...`));