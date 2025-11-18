const mongoose = require('mongoose');
const Joi = require('joi')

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
      options: {
        A: String,
        B: String,
        C: String,
        D: String,
      },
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
  const schema = Joi.object({
    title: Joi.string().min(5).max(255).required(),
    questions: Joi.array().items(
      Joi.object({
        questionText: Joi.string().required(),
        options: Joi.object({
          A: Joi.string().required(),
          B: Joi.string().required(),
          C: Joi.string().required(),
          D: Joi.string().required(),
        }),
        correctAnswer: Joi.string().required()
      })
    ).required()
  });

  return schema.validate(quiz);
}

exports.Quiz = Quiz;
exports.validate = validateQuiz;