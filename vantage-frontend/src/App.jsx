import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Status';
import WhyButter from './components/Whybutter';
import Approach from './components/Approach';
import RecentMandates from './components/RecentMandates';
import Founders from './components/Founder';
import Contact from './components/Context';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <WhyButter />
        <Approach />
        <RecentMandates />
        <Founders />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;