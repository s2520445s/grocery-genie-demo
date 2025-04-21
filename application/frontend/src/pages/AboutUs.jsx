import React from 'react';
import '../css/AboutUs.css';
// import { Link } from 'react-router-dom';

import AlexImage from '../assets/Alex.jpg';
import BarryImage from '../assets/Barry.jpg';
import ChristianImage from '../assets/Christian.jpg';
import JuwanImage from '../assets/Juwan.jpeg';
import MazenImage from '../assets/Mazen.jpg';
import MeetImage from '../assets/Meet.jpeg';
import RathangImage from '../assets/Rathang.jpg';

const teamMembers = [
  {
    name: "Rathang Pandit",
    title: "Team Lead",
    description: "Rathang ensures the team stays on track, manages project goals, and facilitates communication among members.",
    image: RathangImage,
    spotlight: true,
  },
  {
    name: "Christian Rivera",
    title: "GitHub Master",
    description: "Christian oversees version control, maintains the repository, and ensures smooth collaboration on code.",
    image: ChristianImage,
    spotlight: false,
  },
  {
    name: "Mazen Zwin",
    title: "Frontend Lead",
    description: "Mazen is responsible for designing and implementing the user interface, ensuring a seamless user experience.",
    image: MazenImage,
    spotlight: false,
  },
  {
    name: "Barry Lin",
    title: "Backend Lead",
    description: "Barry handles server-side logic, database management, and ensures smooth backend functionality.",
    image: BarryImage,
    spotlight: false,
  },
  {
    name: "Alexander Diaz",
    title: "Technical Writer",
    description: "Alexander documents project progress, writes technical reports, and ensures clear communication of technical concepts.",
    image: AlexImage,
    spotlight: false,
  },
  {
    name: "Meet Patel",
    title: "Software Architect",
    description: "Meet designs the system architecture, ensuring scalability, performance, and security in the application.",
    image: MeetImage,
    spotlight: false,
  },
  {
    name: "Juwan Adam",
    title: "Database Administrator",
    description: "Juwan manages the database, optimizes queries, and ensures data integrity and security.",
    image: JuwanImage,
    spotlight: false,
  }
];

// FlipCard Component
const FlipCard = ({ image, name, title, description, spotlight }) => {
  return (
    <div className={`flip-card ${spotlight ? 'spotlight' : ''}`}>
      <div className="flip-card-inner">
        <div className="flip-card-front">
          <img src={image} alt={name} />
          <h3>{name}</h3>
          <p>{title}</p>
        </div>
        <div className="flip-card-back">
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
};

// AboutUs Page
const AboutUs = () => {
  const spotlight = teamMembers.find(member => member.spotlight);
  const others = teamMembers.filter(member => !member.spotlight);

  return (
    <div className="about-wrapper">
      <div className="circle-layout">
        {others.map((member, index) => (
          <div key={index} className={`circle-item item-${index}`}>
            <FlipCard {...member} />
          </div>
        ))}
        <div className="spotlight-center">
          <FlipCard {...spotlight} />
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
