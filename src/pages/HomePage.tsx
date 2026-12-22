import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Services } from '../components/Services';
import { TechStack } from '../components/TechStack';
import { Process } from '../components/Process';
import { Portfolio } from '../components/Portfolio';
import { WhyChoose } from '../components/WhyChoose';
import { FAQ } from '../components/FAQ';
import { Contact } from '../components/Contact';
import { CorporateDetails } from '../components/CorporateDetails';

interface HomePageProps {
  onOpenQuote: (serviceTitle?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenQuote }) => {
  const [selectedServiceForQuote, setSelectedServiceForQuote] =
    useState<string>('');
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  }, [location.hash]);

  const jumpToContactWithTopic = (topic: string) => {
    // Map project showcase topic to closest matching service option if needed
    const projectToServiceMap: Record<string, string> = {
      'Corporate Website': 'Web Development',
      'SaaS Dashboard': 'Custom Software Development',
      'E-commerce Platform': 'Web Development',
      'Mobile Application': 'Mobile App Development',
      'CRM or Management System': 'Custom Software Development',
      'AI-Powered Application': 'AI & Automation',
    };
    const mapped = projectToServiceMap[topic] || topic;
    setSelectedServiceForQuote(mapped);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      <Hero />
      <About />
      <Services onRequestServiceQuote={(svc) => onOpenQuote(svc)} />
      <TechStack />
      <Process />
      <Portfolio onRequestProjectDiscussion={jumpToContactWithTopic} />
      <WhyChoose />
      <FAQ showFullPageLink={true} />
      <Contact preselectedService={selectedServiceForQuote} />
      <CorporateDetails />
    </main>
  );
};
