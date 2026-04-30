import { useEffect } from "react";
import { Navbar } from "../components";
import { usePortfolio } from "../hooks/usePortfolio";
import {
  AboutView,
  CertificationsView,
  ExperienceView,
  HomeView,
  ProjectsView,
} from "./views";

const sectionIdToNavTitle = {
  home: "Home",
  about: "About",
  certifications: "Certifications",
  experiences: "Experiences",
  projects: "Projects",
};

export const HomePage = () => {
  const { handleCurrentArticleTitle } = usePortfolio();

  useEffect(() => {
    const sectionIds = Object.keys(sectionIdToNavTitle);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const initialHash = window.location.hash.replace("#", "");
    if (initialHash && sectionIdToNavTitle[initialHash]) {
      const target = document.getElementById(initialHash);
      if (target) target.scrollIntoView({ behavior: "auto" });
    }

    let activeId = null;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length === 0) return;

        const id = visible[0].target.id;
        if (id !== activeId) {
          activeId = id;
          handleCurrentArticleTitle(sectionIdToNavTitle[id]);
          const newHash = `#${id}`;
          if (window.location.hash !== newHash) {
            window.history.replaceState(null, "", newHash);
          }
        }
      },
      {
        rootMargin: "-40% 0px -40% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [handleCurrentArticleTitle]);

  return (
    <div className="w-full h-screen flex flex-col items-center justify-start">
      <Navbar />
      <main className="home-page w-full" id="home-main">
        <>
          <HomeView />
        </>
        <>
          <AboutView />
        </>
        <>
          <CertificationsView />
        </>
        <>
          <ExperienceView />
        </>
        <>
          <ProjectsView />
        </>
      </main>
    </div>
  );
};
