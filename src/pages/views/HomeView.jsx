import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, Keyboard } from "swiper/modules";
import { motion } from "framer-motion";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { LoadingIcon } from "../../ui/components/LoadingIcon";
import { BannerNameHome } from "../../components";
import { usePortfolio } from "../../hooks/usePortfolio";

export const HomeView = () => {
  const { initialAppState } = usePortfolio();

  const [skillsList, setSkillsList] = useState(initialAppState || []);
  const [selectedSkill, setSelectedSkill] = useState(
    JSON.parse(localStorage.getItem("selectedSkill")) || {}
  );

  useEffect(() => {
    setSkillsList(initialAppState);
  }, [initialAppState]);

  useEffect(() => {
    if (selectedSkill.name) {
      document.documentElement.setAttribute(
        "data-theme",
        selectedSkill.name.toLowerCase()
      );
    }
  }, [selectedSkill]);

  const handleSelectSkill = (skill) => {
    if (!skill) return;
    setSelectedSkill(skill);
    localStorage.setItem("selectedSkill", JSON.stringify(skill));
  };

  const handleSlideChange = (swiper) => {
    const skill = skillsList[swiper.realIndex];
    handleSelectSkill(skill);
  };

  return (
    <article className="home-view-container" id="home">
      <BannerNameHome />

      <motion.section
        className="skills-section"
        initial={{ opacity: 0, transform: "scale(1.1)" }}
        animate={{ opacity: 1, transform: "scale(1)" }}
        exit={{ opacity: 0 }}
        transition={{ duration: 2, delay: 0.5 }}
      >
        {skillsList.length === 0 ? (
          <LoadingIcon />
        ) : (
          <Swiper
            modules={[Navigation, Pagination, Autoplay, Keyboard]}
            className="skills-swiper"
            spaceBetween={20}
            slidesPerView={1}
            grabCursor
            keyboard={{ enabled: true }}
            navigation
            pagination={{ clickable: true, dynamicBullets: true }}
            autoplay={{
              delay: 4500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            loop
            centeredSlides
            onSlideChange={handleSlideChange}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 20 },
              900: { slidesPerView: 3, spaceBetween: 24 },
              1280: { slidesPerView: 4, spaceBetween: 28 },
            }}
          >
            {skillsList.map((skill) => {
              const isSelected = selectedSkill.name === skill.name;
              return (
                <SwiperSlide key={skill.name}>
                  <button
                    type="button"
                    onClick={() => handleSelectSkill(skill)}
                    className={`skill-block ${
                      isSelected ? "skill-block-active" : ""
                    }`}
                    style={{
                      "--skill-color": skill.color,
                      "--skill-color-secondary": skill.colorSecondary,
                      "--skill-text-color": skill.textColor,
                    }}
                  >
                    <div className="skill-block-header">
                      <img
                        className="skill-block-icon"
                        src={skill.icon}
                        alt={skill.name}
                        loading="lazy"
                        decoding="async"
                      />
                      <h3 className="skill-block-name">{skill.name}</h3>
                    </div>
                    <p className="skill-block-intro">{skill.intro}</p>
                    <p className="skill-block-description">
                      {skill.description}
                    </p>
                  </button>
                </SwiperSlide>
              );
            })}
          </Swiper>
        )}
      </motion.section>
    </article>
  );
};
