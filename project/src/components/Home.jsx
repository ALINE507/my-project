import React from 'react';
import backgroundImage from '../assets/gettyimages-692564100-612x612.jpg';

const Home = () => (
  <div className="home-page" style={{ backgroundImage: `url(${backgroundImage})` }}>
    <div className="home-content">
      <h2>Home</h2>
      <p>Welcome in my project. We help you and give you the service you want.</p>
      <main className="cards-container">
        <div className="card">
          <h3>Number of User🤼👥👤🤼</h3>
          <p>User:340</p>
        </div>
        <div className="card">
          <h3>Number of Images</h3>
          <p>Image:289</p>
        </div>
        <div className="card">
          <h3>Garden</h3>
         
        </div>
      </main>
    </div>
  </div>
);

export default Home;
