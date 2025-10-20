const {User, validate} = require('../models/user.js');
const express = require('express');
const router = express.Router();

router.get('/', async(req, res) => {
  const user  = await User.findById(req.body._id).sort('name').select('-password');
  res.send(user)
});

router.post('/', async(req, res) => {
  const {error} = validate(req.body);
  if(error) return res.status(400).send(error.details[0].message);

  let user = await User.findOne({email: req.body.email.toLowerCase()});
  if(user) return res.status(400).send('User has been registered');

   user = new User({
    name: req.body.name,
    email: req.body.email,
    password: req.body.password
  });

  await user.save();
})

module.exports = router; 