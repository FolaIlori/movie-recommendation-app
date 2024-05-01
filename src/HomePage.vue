<template>
    <div class="container">
      <!-- Navbar -->
      <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
        <a class="navbar-brand" href="#">Movie Recommendation App</a>
      </nav>
  
      <!-- Search Bar -->
      <div class="input-group my-3">
        <input type="text" class="form-control" placeholder="Search for movies..." v-model="searchQuery">
        <div class="input-group-append">
          <button class="btn btn-secondary" type="button" @click="searchMovies">Search</button>
        </div>
      </div>
  
      <!-- Genre Filters -->
      <div class="filters">
        <select v-model="selectedGenre">
          <option value="">Select Genre</option>
          <option v-for="genre in genres" :value="genre.id" :key="genre.id">{{ genre.name }}</option>
        </select>
  
        <!-- Year Released Filter -->
        <div class="year-selector">
          <label for="startYear">From:</label>
          <select v-model="startYear">
            <option v-for="year in years" :value="year" :key="year">{{ year }}</option>
          </select>
  
          <label for="endYear">To:</label>
          <select v-model="endYear">
            <option v-for="year in years" :value="year" :key="year">{{ year }}</option>
          </select>
        </div>
  
        <!-- Top Rated Section -->
        <div class="rating-filter">
          <label for="minRating">Minimum Rating:</label>
          <input type="range" id="minRating" min="0" max="10" v-model="minRating">
          <span>{{ minRating }}</span>
        </div>
  
        <button @click="applyFilters">Apply Filters</button>
      </div>
  
      <!-- Movie Recommendations Section -->    
      <!-- Movie Cards -->
      <div class="row">
        <div class="col-md-4 mb-3" v-for="movie in movies" :key="movie.id">
          <div class="card h-100">
            <img :src="movie.poster" :alt="movie.title" class="card-img-top">
            <div class="card-body">
              <h5 class="card-title">{{ movie.title }}</h5>
              <!-- Toggleable Movie Details -->
              <div v-if="visibleDetailsMovieId === movie.id">
                <p class="card-text">{{ movie.overview }}</p>
                <p class="card-text">Release Date: {{ movie.releaseDate }}</p>
                <p class="card-text">User Rating: {{ movie.rating }}</p>
              </div>
              <button @click="toggleDetails(movie.id)" class="btn btn-primary">
                {{ visibleDetailsMovieId === movie.id ? 'Hide' : 'Details' }}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col-12">
          <nav class="nav justify-content-center">
            <router-link to="/HomePage" class="nav-link" active-class="active" exact>Home</router-link>
            <router-link to="/ReccommendedPage" class="nav-link" active-class="active">Recommended</router-link>
            <router-link to="/" class="nav-link" active-class="active">Profile</router-link>
          </nav>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import axios from 'axios';
  import apiKey from './apiKey'; // Make sure this path is correct and apiKey is properly exported
  
  export default {
    name: 'Home page',
    data() {
      return {
        searchQuery: '',
        movies: [],
        genres: [
          { id: 28, name: 'Action' },
          { id: 12, name: 'Adventure' },
          { id: 16, name: 'Animation' },
          { id: 35, name: 'Comedy' },
          { id: 80, name: 'Crime' },
          { id: 99, name: 'Documentary' },
          { id: 18, name: 'Drama' },
          { id: 10751, name: 'Family' },
          { id: 14, name: 'Fantasy' },
          { id: 36, name: 'History' },
          { id: 27, name: 'Horror' },
          { id: 10402, name: 'Music' },
          { id: 9648, name: 'Mystery' },
          { id: 10749, name: 'Romance' },
          { id: 878, name: 'Science Fiction' },
          { id: 10770, name: 'TV Movie' },
          { id: 53, name: 'Thriller' },
          { id: 10752, name: 'War' },
          { id: 37, name: 'Western' },
  
        
        ],
        selectedGenre: '',
        startYear: 1980, // Example starting year
        endYear: new Date().getFullYear(), // Current year
        minRating: 8,
        years: this.generateYearsArray(),
        visibleDetailsMovieId: null, // Movie ID for which details are visible
      };
    },
    methods: {
      searchMovies() {
        // Prevents empty queries
        if (!this.searchQuery.trim()) return;
  
        // Construct the API endpoint with the search query
        const apiUrl = `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${encodeURIComponent(this.searchQuery)}`;
  
        // Perform the API call
        axios.get(apiUrl)
          .then(response => {
            // Update the movies with the search results
            this.movies = response.data.results.map(movie => ({
              id: movie.id,
              title: movie.title,
              overview: movie.overview,
              poster: movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : '',
              rating: movie.vote_average,
              releaseDate: movie.release_date,
            }));
          })
          .catch(error => {
            console.error('Error searching for movies:', error);
            this.movies = []; // Reset movies array if there's an error
          });
      },
      generateYearsArray() {
        // Generates an array of years for the dropdown
        const currentYear = new Date().getFullYear();
        return Array.from({ length: currentYear - 1899 }, (v, i) => currentYear - i);
      },
      applyFilters() {
        // Ensure correct format for the API call
        const formattedStartYear = `${this.startYear}-01-01`;
        const formattedEndYear = `${this.endYear}-12-31`;
  
        // Construct API URL with filters
        const apiUrl = `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}` +
                       `&with_genres=${this.selectedGenre}` +
                       `&primary_release_date.gte=${formattedStartYear}` +
                       `&primary_release_date.lte=${formattedEndYear}` +
                       `&vote_average.gte=${this.minRating}`;
  
        // API call with filters applied
        axios.get(apiUrl)
          .then(response => {
            // Update the movies with the filtered results
            this.movies = response.data.results.map(movie => ({
              id: movie.id,
              title: movie.title,
              poster: movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'placeholder-image.jpg',
              rating: movie.vote_average,
              overview: movie.overview,
              releaseDate: movie.release_date,
            }));
          })
          .catch(error => {
            console.error('Error fetching movies with applied filters:', error);
          });
      },
      toggleDetails(movieId) {
        // Toggle visibility of movie details
        this.visibleDetailsMovieId = this.visibleDetailsMovieId === movieId ? null : movieId;
      },
      fetchMovieDetails(movieId) {
        // TODO: Implement the method to fetch additional movie details when 'Details' button is clicked
        // Placeholder for movie details fetching
        console.log(`Fetching details for movie ID: ${movieId}`);
        // After fetching, might want to store the details in a data property or state
      },
    }
  };
  </script> 
  <style scoped>

nav.nav {
    background-color: #f8f9fa;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); /* Subtle shadow for navbar */
  }

  .nav-link.active {
    background-color: #007bff;
    color: white;
  }
</style>
  
  