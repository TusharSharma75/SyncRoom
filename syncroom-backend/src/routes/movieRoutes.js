const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movieController');

router.get('/trending', movieController.getTrending);
router.get('/popular', movieController.getPopular);
router.get('/top-rated', movieController.getTopRated);
router.get('/search', movieController.searchMovies);
router.get('/:movieId', movieController.getMovieDetails);
router.get('/:movieId/stream-url', movieController.getStreamUrl);
router.get('/:movieId/subtitles', movieController.getSubtitles);
router.get('/genre/:genreId', movieController.getByGenre);
router.get('/tv/:showId/season/:season/episode/:episode', movieController.getEpisode);

module.exports = router;
