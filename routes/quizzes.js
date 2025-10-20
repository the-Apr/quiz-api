const {Quiz, validate} = require('../models/quiz.js');
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.js')


router.get('/', auth, async(req, res) => {
  const quizzes  = await Quiz.find().populate('createdBy', 'name email');
  res.send(quizzes)
});

router.post('/', auth, async(req, res) => {
  const {error} = validate(req.body);
  if(error) return res.status(400).send(error.details[0].message);

  let quiz = new Quiz({
    title: req.body.title,
    question: req.body.question,
    createdBy: req.user._id
  });

  await quiz.save();
  res.send(quiz);
})

module.exports = router; 