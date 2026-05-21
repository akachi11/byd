import React from 'react'
import Navbar from '../components/Navbar'
import HeroSlider from '../components/HeroSection'
import ModelsSection from '../components/ModelsSection'
import ContactSection from '../components/ContactSection'

const Home = () => {
    return (
        <div>
            <HeroSlider />
            <ModelsSection />
            <ContactSection />
        </div>
    )
}

export default Home