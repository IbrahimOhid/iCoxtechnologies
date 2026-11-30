import React from 'react'
import Header from './Header'
import Hero from '../components/Hero/Hero'
import Services from '../components/Services/Services'
import OurClient from '../components/OurClient/OurClient'
import OurQualityWork from '../components/OurQualityWork/OurQualityWork'
import ContactUs from '../page/ContactUs/ContactUs'
import Footer from './Footer'
import GrowBrand from '../components/GrowBrand/GrowBrand'
import OurTeam from '../components/OurTeam/OurTeam'


const Home = () => {
  return (
    <div>
      <Hero />
      <OurClient />
      <Services />
      <OurQualityWork />
      <OurTeam/>
      <GrowBrand/>
      <ContactUs />
    </div>
  );
}

export default Home