const mongoose = require('mongoose')

const testSchema = new mongoose.Schema({
  
  quiz: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Quiz"
  },

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  answers: [
    {
      questionId: mongoose.Schema.ObjectId,
      selectedAnswer: String
    }
  ],

  score: Number,

  submitted: { 
    type: Boolean, 
    default: false 
  },

  submittedAt: {
    type: Date,
  }
})

const Test = mongoose.model('Test', testSchema);

function validateTest(test) {
  const schema = {
    quizId: Joi.ObjectId().required(),
    userId: Joi.ObjectId().required(),
    score: Joi.number(),
    submitted: Joi.boolean(),
  };

  return Joi.validate(test, schema);
}

exports.Test = Test;
exports.validate = validateTest;