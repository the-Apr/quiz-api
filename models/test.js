const mongoose = require('mongoose')
const Joi = require('joi')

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
  const schema = Joi.object({
    quizId: Joi.string().required(),
    answers: Joi.array().items(
      Joi.object({
        questionId: Joi.string().required(),
        selectedAnswer: Joi.string().required()
      })
    ).min(1).required()
    //userId: Joi.string().required(),
    //score: Joi.number(),
    //submitted: Joi.boolean(),
  });

  return schema.validate(test);
}

exports.Test = Test;
exports.validate = validateTest;