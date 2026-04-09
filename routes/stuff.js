const express = require('express');
const auth = require('../middleware/auth');
const router = express.Router();
const multer = require('../middleware/multer-config');

const { createThing, modifyThing, deleteThing, getOneThing, getAllThings } = require('../controllers/stuff');

router.post('/', auth, multer, createThing);
router.put('/:id', auth, multer, modifyThing);
router.delete('/:id', auth, deleteThing);
router.get('/:id', auth, getOneThing);
router.get('/', auth, getAllThings);

module.exports = router;