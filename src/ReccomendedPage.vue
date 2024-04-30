<template>
    <div class="container">
      <h1 class="text-center">Movie Recommendation App</h1>
      <h4 class="text-center">Create a Recommendation</h4>
      <div class="d-flex justify-content-center">
        <div class="form-group">
          <label for="genreSelect" class="form-label">Select Genre:</label>
          <select id="genreSelect" class="form-select" v-model="selectedGenre" @change="getData">
            <option v-for="(genre, index) in genres" :key="index" :value="genre.id">{{ genre.name }}</option>
          </select>
        </div>
   
   
        <div class="form-group ms-3">
          <label for="releaseDateInput" class="form-label">Enter Release Year:</label>
          <input type="number" id="releaseDateInput" class="form-control" v-model="releaseYear" @change="getData">
        </div>
      </div>
   
   
      <div id="movieContainer" class="d-flex justify-content-center">
        <div v-if="loading">Loading data...</div>
        <table v-else class="table table-hover table-responsive w-auto">
          <thead>
            <tr>
              <th class="text-center">
                Title
              </th>
              <th class="text-center">
                Release Date
              </th>
              <th class="text-center">
                Poster
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(movie, index) in movies" :key="index">
              <td class="text-center">{{ movie.title }}</td>
              <td class="text-center">{{ movie.release_date }}</td>
              <td class="text-center">
                <img :src="getMoviePosterUrl(movie.poster_path)" alt="Movie Poster" width="100">
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="row">
        <div class="col-12">
          <nav class="nav justify-content-center">
            <router-link to="/HomePage" class="nav-link" active-class="active">Home</router-link>
            <router-link to="/ReccomendedPage" class="nav-link" active-class="active"exact>Reccomended</router-link>
            <router-link to="/" class="nav-link" active-class="active">Profile</router-link>
          </nav>
        </div>
      </div>
    </div>
   </template>
   
   
   <script>
   export default {
    data() {
      return {
        selectedGenre: '28',
        loading: true,
        movies: [],
        genres: [
          { name: 'Action', id: '28' },
          { name: 'Adventure', id: '12' },
          {name: 'Animation', id: '16'},
          {name: 'Comedy', id: '35'},
          {name: 'Crime', id: '80'},
          {name: 'Documentary', id: '99'},
          {name: 'Drama', id: '18'},
          {name: 'Family', id: '10751'},
          {name: 'Fantasy', id: '14'},
          {name: 'History', id: '36'},
          {name: 'Horror', id: '27'},
          {name: 'Music', id: '10402'},
          {name: 'Mystery', id: '9648'},
          {name: 'Romance', id: '10749'},
          {name: 'Science Fiction', id: '878'},
          {name: 'TV Movie', id: '10770'},
          {name: 'Thriller', id: '53'},
          {name: 'War', id: '10752'},
          {name: 'Western', id: '37'},
        ],
        releaseYear: '',
        apiKey: 'f078e8eff71ceaa0eb841cc4e2a46076'
      };
    },
    methods: {
      getData() {
        const apiUrl = `https://api.themoviedb.org/3/discover/movie?api_key=${this.apiKey}&with_genres=${this.selectedGenre}&primary_release_year=${this.releaseYear}&append_to_response=credits`;
   
   
        fetch(apiUrl)
          .then(response => {
            if (!response.ok) {
              throw new Error('Network response was not ok');
            }
            return response.json();
          })
          .then(data => this.showData(data))
          .catch(error => {
            console.error('Error fetching data:', error);
            this.loading = false;
          });
      },
   
   
      showData(data) {
        if (data.results && data.results.length > 0) {
          this.movies = data.results.map(movie => ({
            title: movie.title,
            release_date: movie.release_date,
            poster_path: movie.poster_path
          }));
        } else {
          console.error('No data returned from the API');
        }
        this.loading = false;
      },
   
   
      getMoviePosterUrl(posterPath) {
        if (posterPath) {
          return `https://image.tmdb.org/t/p/w500${posterPath}`;
        } else {
          return '';
        }
      }
    },
    created() {
      this.getData(); // Fetch data when component is created
    }
   };
   </script>
   
   
<style scoped>
   .container {
    margin-top: 20px;
   }
   
   
   .form-group {
    margin-bottom: 15px;
   }

   nav.nav {
    background-color: #f8f9fa;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); /* Subtle shadow for navbar */
  }

  .nav-link.active {
    background-color: #007bff;
    color: white;
  }
</style>