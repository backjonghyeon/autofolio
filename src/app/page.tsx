'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/public/Navbar';
import Hero from '@/components/public/Hero';
import AboutSection from '@/components/public/AboutSection';
import ProjectsSection from '@/components/public/ProjectsSection';
import SkillsSection from '@/components/public/SkillsSection';
import AgentSection from '@/components/public/AgentSection';
import ContactSection from '@/components/public/ContactSection';
import Footer from '@/components/public/Footer';
import { StorageService } from '@/lib/storage';
import { AdminStorage, initialSiteConfig } from '@/lib/adminStorage';
import { UserProfile } from '@/lib/types';
import { SiteConfig } from '@/lib/adminTypes';
import { initialProfile } from '@/data/mockData';

export default function PublicPage() {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(initialSiteConfig);

  useEffect(() => {
    setProfile(StorageService.getProfile());
    setSiteConfig(AdminStorage.getPublishedConfig());
  }, []);

  return (
    <main
      className="min-h-screen bg-white"
      style={{
        fontFamily: siteConfig.theme.fontFamily
      }}
    >
      <Navbar menus={siteConfig.menus} />
      {siteConfig.sections.hero.enabled && <Hero content={siteConfig.sections.hero} theme={siteConfig.theme} />}
      {siteConfig.sections.about.enabled && <AboutSection profile={profile} />}
      {siteConfig.sections.skills.enabled && <SkillsSection profile={profile} />}
      {siteConfig.sections.agent.enabled && <AgentSection />}
      {siteConfig.sections.contact.enabled && <ContactSection />}
      {siteConfig.sections.projects.enabled && <ProjectsSection />}
      <Footer />
    </main>
  );
}
