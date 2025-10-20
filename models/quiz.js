const mongoose = require('mongoose');
const joi = require('joi')

const quizSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    minlength: 5,
    maxlength: 255
  },
 
  questions: [
    {
      questionText: String,
      options: [String],
      correctAnswer: String
    }
  ],

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
})

const Quiz = mongoose.model('Quiz', quizSchema);

function validateQuiz(quiz) {
  const schema = {
    title: Joi.string().min(5).max(255).required(),
    questions: Joi.array().items(Joi.object({
      questionText: Joi.string().required(),
      options: Joi.array().items(Joi.string()).required(),
      correctAnswer: Joi.string().required()
    })).required()
  };

  return Joi.validate(quiz, schema);
}

exports.Quiz = Quiz;
exports.validate = validateQuiz;