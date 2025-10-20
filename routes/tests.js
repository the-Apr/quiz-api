const {Test, validate} = require('../models/test.js');
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.js')


router.get('/', auth, async(req, res) => {
  const test  = await Test.find();
  res.send(test)
});

router.post('/', auth, async(req, res) => {
  const {error} = validate(req.body);
  if(error) return res.status(400).send(error.details[0].message);

  const quiz = await Quiz.findById(req.body.quizId);
  if(!quiz) return res.status(404).send('Quiz not found');

  let score = 0;
  for(i=0; i<quiz.questions.length; i++)  {
    const correctAnswer = quiz.questions[i].correctAnswer;
    const selectedAnswer = req.body.answer[i]?.selectedAnswer;

    if(correctAnswer === selectedAnswer) score++
  }

  let test = new Test({
    quiz: quiz_id,
    user: req.user._id,
    answers: req.body.answers,
    score,
    submitted: true
  });

  await test.save();
  res.send({score, total: quiz.questions.length})
})

module.exports = router; 