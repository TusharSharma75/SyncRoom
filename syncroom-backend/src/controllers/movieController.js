const axios = require('axios');

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_API_KEY = process.env.TMDB_API_KEY;

const tmdbRequest = async (endpoint, params = {}) => {
  try {
    const response = await axios.get(`${TMDB_BASE_URL}${endpoint}`, {
      params: { api_key: TMDB_API_KEY, ...params }
    });
    return response.data;
  } catch (error) {
    throw new Error(`TMDB API error: ${error.message}`);
  }
};

exports.getTrending = async (req, res) => {
  try {
    const data = await tmdbRequest('/trending/all/week');
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getPopular = async (req, res) => {
  try {
    const { type = 'movie' } = req.query;
    const data = await tmdbRequest(`/${type}/popular`);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getTopRated = async (req, res) => {
  try {
    const { type = 'movie' } = req.query;
    const data = await tmdbRequest(`/${type}/top_rated`);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.searchMovies = async (req, res) => {
  try {
    const { q, page = 1 } = req.query;
    const data = await tmdbRequest('/search/multi', { query: q, page });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getMovieDetails = async (req, res) => {
  try {
    const { type = 'movie' } = req.query;
    const data = await tmdbRequest(`/${type}/${req.params.movieId}`, {
      append_to_response: 'credits,videos,similar'
    });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getStreamUrl = async (req, res) => {
  try {
    const { type = 'movie', season, episode } = req.query;
    const { movieId } = req.params;
    
    // Try multiple sources
    const sources = [];
    
    // VidSrc
    if (type === 'tv' && season && episode) {
      sources.push(`https://vidsrc.to/embed/tv/${movieId}/${season}/${episode}`);
    } else {
      sources.push(`https://vidsrc.to/embed/movie/${movieId}`);
    }
    
    // 2embed fallback
    sources.push(`https://www.2embed.cc/embed/${type}/${movieId}`);
    
    res.json({ 
      sources,
      primary: sources[0],
      fallback: sources[1]
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getSubtitles = async (req, res) => {
  try {
    // This would integrate with OpenSubtitles API
    res.json({ subtitles: [] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getByGenre = async (req, res) => {
  try {
    const { type = 'movie', page = 1 } = req.query;
    const data = await tmdbRequest(`/discover/${type}`, {
      with_genres: req.params.genreId,
      page
    });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getEpisode = async (req, res) => {
  try {
    const { showId, season, episode } = req.params;
    const data = await tmdbRequest(`/tv/${showId}/season/${season}/episode/${episode}`);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
