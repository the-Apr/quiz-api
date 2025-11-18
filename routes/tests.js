const {Test, validate} = require('../models/test.js');
const {Quiz} = require('../models/quiz')
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.js')


router.get('/', auth, async(req, res) => {
  const test  = await Test.find();
  res.send(test)
});

router.post('/', auth, async(req, res) => {

  //validate with joi
  const {error} = validate(req.body);
  if(error) return res.status(400).send(error.details[0].message);

  // check if user already submitted this quiz
  const existingAttempt = await Test.findOne({
    quiz: req.body.quizId,
    user: req.user._id
  });

  if (existingAttempt) {
    return res.status(400).send('You have already submitted this quiz.');
  }

  //find the quiz
  const quiz = await Quiz.findById(req.body.quizId);
  if(!quiz) return res.status(404).send('Quiz not found');

  //check for duplicate question Id
  const questionIds = req.body.answers.map(a => a.questionId);
  if (new Set(questionIds).size !== questionIds.length) {
    return res.status(400).json({error: 'Duplicate question IDs detected.'});
  }

  // extract valid question IDs from the quiz
  const validQuestionIds = quiz.questions.map(q => q._id.toString());
  const invalidIds =[];
  let score = 0;

  for (const answer of req.body.answers) {
    // check if questionId exists in quiz
    if (!validQuestionIds.includes(answer.questionId)) {
      invalidIds.push(answer.questionId);
      continue;
    }
  
    // find matching question in quiz
    const question = quiz.questions.find(
      q => q._id.toString() === answer.questionId
    );

    if(!question) continue;
  
    if (question.correctAnswer === answer.selectedAnswer) {
      score++;
    }

  }

  if (invalidIds.length>0) {
    return res.status(400).json(
      { message: 'Invalid question id',
        invalidIds
      }
    );
  }
  
  // for(i=0; i<quiz.questions.length; i++)  {
  //   const correctAnswer = quiz.questions[i].correctAnswer;
  //   const selectedAnswer = req.body.answers[i]?.selectedAnswer;

  //   if(correctAnswer === selectedAnswer) score++
  // }

  const test = new Test({
    quiz: quiz._id,
    user: req.user._id,
    answers: req.body.answers,
    score,
    submitted: true
  });


  await test.save();
  res.send({score, total: quiz.questions.length})
});

module.exports = router; 