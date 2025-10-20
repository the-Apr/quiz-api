const mongoose = require('mongoose');

module.exports = function() {
  mongoose.connect('mongodb://localhost/quiz', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    
  })
  .then(() => console.log('Connected to MongoDB...'))
}