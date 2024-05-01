<template>
    <div class="container">
      <!-- Main Title -->
      <div class="row mb-3">
        <div class="col text-center">
          <h1>Movie Recommendation App</h1>
        </div>
      </div>
  
      <!-- User Panel -->
      <div class="row mb-3">
        <div class="col-12 text-center">
          <div class="profile-container mb-4">
            <img src="@/assets/prof.jpg" alt="Profile Picture" class="profile-picture"/>
            <div class="username">Username</div>
          </div>
          <div class="change-buttons-container">
            <button class="btn btn-secondary change-btn mb-2">Change Username</button>
            <button class="btn btn-secondary change-btn">Change Password</button>
          </div>
        </div>
      </div>
  
      <!-- Preferences Section -->
      <div class="row mb-3">
        <div class="col-12 text-center">
          <h2>Preferences</h2>
          <div class="btn-group">
            <button type="button" class="btn btn-outline-primary">Genre</button>
            <button type="button" class="btn btn-outline-primary">Streaming</button>
            <button type="button" class="btn btn-outline-primary">Directors</button>
            <button type="button" class="btn btn-outline-primary">Actors</button>
          </div>
        </div>
      </div>
  
      <!-- Watchlist Section -->
      <div class="row mb-3">
        <div class="col-12">
          <h2 class="text-center mb-3">Watchlist</h2>
          <div class="carousel-container">
            <div class="carousel">
              <div class="carousel-item" v-for="index in 10" :key="index">
                <img src="@/assets/movie icon.png" alt="Movie Poster">
              </div>
            </div>
          </div>
        </div>
      </div>
  
  <!-- Friends Section -->
  <div class="row mb-3">
    <div class="col-12 text-center">
      <h2 class="text-center mb-3">Friends</h2>
      <div class="friends-search-container">
        <input type="text" class="form-control search-input" placeholder="Search for friends...">
        <div class="search-results dropdown-menu">
          <!-- Static example, replace with dynamic content -->
          <div class="dropdown-item">
            <span>DanTheMan</span>
            <button class="btn btn-outline-success btn-sm">+</button>
          </div>
          <div class="dropdown-item">
            <span>DanT3</span>
            <button class="btn btn-outline-success btn-sm">+</button>
          </div>
          <!-- ... more users ... -->
        </div>
      </div>
      <div class="carousel-container">
        <div class="carousel">
          <div class="carousel-item" v-for="index in 10" :key="index">
            <img src="@/assets/prof.jpg" alt="Friend Profile">
          </div>
        </div>
      </div>
    </div>
  </div>
  
  
  <!-- Settings Section -->
  <div class="row mb-3">
    <div class="col-12">
      <h2>Settings</h2>
      <div class="list-group">
        <div class="list-group-item">
          Account Visibility
          <div class="visibility-buttons">
            <button class="btn"
                    :class="{'btn-outline-primary': accountVisibility !== 'Public', 'btn-primary': accountVisibility === 'Public'}"
                    @click="accountVisibility = 'Public'">Public</button>
            <button class="btn"
                    :class="{'btn-outline-secondary': accountVisibility !== 'Private', 'btn-secondary': accountVisibility === 'Private'}"
                    @click="accountVisibility = 'Private'">Private</button>
          </div>
        </div>
        <div class="list-group-item">
          Notifications
          <div class="form-check">
            <input class="form-check-input" type="checkbox" id="notificationsCheckbox">
            <label class="form-check-label" for="notificationsCheckbox">Enable Notifications</label>
          </div>
        </div>
        <div class="list-group-item underline">Support/FAQ</div>
      </div>
    </div>
  </div>
  
      <!-- Navigation Bar -->
      <div class="row">
        <div class="col-12">
          <nav class="nav justify-content-center">
            <router-link to="/HomePage" class="nav-link" active-class="active">Home</router-link>
            <router-link to="/RecommendedPage" class="nav-link" active-class="active">Recommended</router-link>
            <router-link to="/" class="nav-link" active-class="active" exact>Profile</router-link>
          </nav>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'Profile page',
    data() {
      return {
        // Initialize the visibility state; default can be 'Public' or 'Private'
        accountVisibility: 'Public',
      };
    },
    methods: {
    },
    computed: {
    }
  }
  </script>
  
  
  <style scoped>
  
  /* General Body and Container Styles */
  .container {
    background-color: #f4f4f9; /* Light gray background for better readability */
    color: #333; /* Dark gray text for contrast */
    font-family: 'Helvetica Neue', Arial, sans-serif; /* Modern, readable font */
  }
  
  /* Main Title Style Enhancements */
  h1, h2 {
    color: #0056b3; /* Dark blue for titles, adds depth */
    margin-bottom: 15px; /* Increased spacing for better separation */
  }
  
  /* Section Dividers */
  .row {
    border-bottom: 1px solid #e0e0e0; /* Light gray border for soft section division */
    padding-bottom: 20px; /* Spacing below sections */
    margin-bottom: 20px; /* Spacing between sections */
  }
  
  /* Enhanced Profile Styles */
  .profile-picture {
    border: 3px solid #0056b3; /* Dark blue border around the profile picture */
  }
  
  /* Enhanced Button Styles */
  .btn-outline-primary {
    border-color: #0056b3;
    color: #0056b3;
  }
  .btn-outline-primary:hover {
    background-color: #0056b3;
    color: #fff;
  }
  .btn-outline-secondary {
    border-color: #6c757d;
    color: #6c757d;
  }
  .btn-outline-secondary:hover {
    background-color: #6c757d;
    color: #fff;
  }
  /* Change Buttons Customization */
  .change-btn {
    background-color: #0056b3; /* Dark blue background for visibility */
    color: #fff; /* White text for contrast */
    font-size: 1em;
    padding: 10px 15px;
    border-radius: 5px; /* Rounded corners for modern look */
    border: none; /* Remove default borders */
    margin-bottom: 10px; /* Space between buttons */
  }
  
  .change-btn:hover {
    background-color: #004494; /* Slightly darker blue on hover for interactive effect */
    color: #ffffff;
  }
  
  /* Interactive Element Effects */
  input[type="text"], .form-control {
    border: 1px solid #ccc; /* Consistent border style for input fields */
    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.1); /* Inner shadow for depth */
  }
  
  nav.nav {
    background-color: #f8f9fa;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); /* Subtle shadow for navbar */
  }

  .nav-link.active {
    background-color: #007bff;
    color: white;
  }

  /* Carousel and Image Handling */
  .carousel-item img {
    border: 3px solid #f8f9fa; /* Light border around images */
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); /* Shadow for depth */
  }
  
  /* Utility Classes for Margins and Paddings */
  .mb-3, .mb-4 {
    margin-bottom: 20px; /* Standardized bottom margins */
  }
  
  /* Responsive Adjustments */
  @media (max-width: 768px) {
    .btn-group .btn {
      flex-direction: column; 
    }
  }
  
  
  /* Profile and username styles */
  .profile-container {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .profile-picture {
    border-radius: 50%;
    width: 100px;
    height: 100px;
    object-fit: cover;
    margin-bottom: 1px;
  }
  .username {
    font-size: 1.2em;
    color: #333;
    margin-bottom: 10px;
  }
  
  /* Button customization */
  .change-btn {
    font-size: 1em;
    padding: 5px 10px;
  }
  
  /* Main title style */
  h1 {
    font-size: 24px;
  }
  
  /* Change Buttons Container */
  .change-buttons-container {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  
  /* Change Buttons */
  .change-btn {
    width: 80%; /* Adjust width as desired */
    margin-bottom: 10px;
  }
  
  /* Settings section styles */
  .visibility-buttons button {
    margin-right: 5px;
  }
  .form-check {
    margin-top: 10px;
  }
  .underline {
    text-decoration: underline;
  }
  

  
  /* Full width for button groups */
  .btn-group {
    display: flex;
    justify-content: center;
  }
  .btn-group .btn {
    flex: 1;
  }
  
  .carousel-container {
    overflow-x: auto;
    white-space: nowrap;
  }
  
  .carousel {
    display: flex;
    align-items: center;
    padding-bottom: 10px; 
  }
  
  .carousel-item {
    display: inline-block;
    margin-right: 10px;
  }
  
  .carousel-item img {
    max-width: 100px; 
    max-height: 150px; 
    object-fit: cover;
  }
  
  .friends-search-container {
    position: relative;
    margin-bottom: 1rem;
  }
  
  .search-input {
    width: 100%;
    margin-bottom: 0.5rem;
  }
  
  .search-results {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    z-index: 1000; 
    display: none; 
  }
  
  .dropdown-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.25rem 1rem;
  }
  
  .search-input:focus + .search-results {
    display: block;
  }
  
  .list-group-item {
    display: flex;
    justify-content: space-between;
    align-items: center; 
  }
  </style>