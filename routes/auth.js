const Joi = require('joi')
const bcrypt  = require('bcrypt');
const _ = require('lodash');
const {User} = require('../models/user');
const mongoose = require('mongoose');
const express = require('express');
const router = express.Router();

router.post('/', async(req,res) => {

  // check if req matches validation logic/expected input
  const { error } =  validate(req.body);
  if(error) return res.status(400).send(error.details[0].message);

  //check if email exist
  let user = await User.findOne({email: req.body.email.toLowerCase()});
  if(!user) return res.status(400).send('Invalid username or password');

  //check if password is valid
  let password = await bcrypt.compare(req.body.password, user.password);
  if(!password) return res.status(400).send('Invalid username or password');

  const token = user.generateAuthToken();

  res.json({token})

});

function validate(req) {
  const schema = Joi.object({
    email: Joi.string().min(5).max(255).required().email(),
    password: Joi.string().min(5).max(255).required()
  })
  return schema.validate(req)
}

module.exports = router;