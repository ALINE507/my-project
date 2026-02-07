import React from 'react';
import alineImage from '../assets/aline.jpg';

const About = () => (
  <div className="about-page">
    <h2>About Me</h2>
    <p>My name is Aline UWIDUHAYE</p>
    <p>I'm student in L5SOD</p>
    <p>I'm junior</p>
    <div className="about-profile">
      <img src={alineImage} alt="Profile" className="circle-image" />
      <p className="profile-description">
        I am a student at Garden TSS and I am in high school. I am a fullstack developer.
      </p>
    </div>
  </div>
);

export default About;
