const express = require('express');
const router = express.Router();
const multer = require('multer');
const auth = require('../middleware/authMiddleware');
const { addRecipe, getUserRecipes, searchRecipes } = require('../controllers/recipeController');

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

router.post('/', auth, upload.single('image'), addRecipe);
router.get('/my', auth, getUserRecipes);
router.get('/search', searchRecipes);

module.exports = router;
