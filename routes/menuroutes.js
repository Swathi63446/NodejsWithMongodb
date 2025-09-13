const express = require("express");
const router = express.Router();
const Menu = require('../models/menu');

router.get('/', async (req, res) => {
  try {
    const items = await Menu.find();
    res.status(200).json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.get('/:isVegOrNot', async (req, res) => {
  try {
    let isVegOrNot = req.params.isVegOrNot.toLowerCase();

    // Convert "true"/"false" strings to booleans
    if (isVegOrNot === 'true' || isVegOrNot === 'false') {
      const isVegBool = (isVegOrNot === 'true');
      
      const response = await Menu.find({ isVeg: isVegBool });
      console.log('response fetched');
      res.status(200).json(response);
    } else {
      res.status(404).json({ error: 'Invalid entry1' });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});




router.post('/', async (req, res) => {
  try {
    const data = req.body;
    const newMenuItem = new Menu(data);
    console.log("data saved");
    const response = await newMenuItem.save();
    res.status(200).json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;