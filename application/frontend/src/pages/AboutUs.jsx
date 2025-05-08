import React from 'react';
import '../css/AboutUs.css';
import { useTranslation } from 'react-i18next';
// import { Link } from 'react-router-dom';

import AlexImage from '../assets/Alex.jpg';
import BarryImage from '../assets/Barry.jpg';
import ChristianImage from '../assets/Christian.jpg';
import JuwanImage from '../assets/Juwan.jpeg';
import MazenImage from '../assets/Mazen.jpg';
import MeetImage from '../assets/Meet.jpeg';
import RathangImage from '../assets/Rathang.jpg';


const AboutUs = () => {
  const {t} = useTranslation();
  
  const teamMembers = [
    {
      name: "Rathang Pandit",
      title: t('AboutUsPage.teamLead'),
      description: t('AboutUsPage.Rathang'),
      image: RathangImage,
      spotlight: true,
    },
    {
      name: "Christian Rivera",
      title: t('AboutUsPage.githubMaster'),
      description: t('AboutUsPage.Christian'),
      image: ChristianImage,
      spotlight: false,
    },
    {
      name: "Mazen Zwin",
      title: t('AboutUsPage.frontendLead'),
      description: t('AboutUsPage.Mazen'),
      image: MazenImage,
      spotlight: false,
    },
    {
      name: "Barry Lin",
      title: t('AboutUsPage.backendLead'),
      description: t('AboutUsPage.Barry'),
      image: BarryImage,
      spotlight: false,
    },
    {
      name: "Alexander Diaz",
      title: t('AboutUsPage.technicalWriter'),
      description: t('AboutUsPage.Alex'),
      image: AlexImage,
      spotlight: false,
    },
    {
      name: "Meet Patel",
      title: t('AboutUsPage.softwareArchitect'),
      description: t('AboutUsPage.Meet'),
      image: MeetImage,
      spotlight: false,
    },
    {
      name: "Juwan Adam",
      title: t('AboutUsPage.databaseAdmin'),
      description: t('AboutUsPage.Juwan'),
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
