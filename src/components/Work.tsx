import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "Creator Reel Pack",
    category: "Short-form Retention Edit",
    tools: "Premiere Pro, Sound Design, Captions",
    image: "/images/splitwise.png",
    video:
      "https://res.cloudinary.com/djg8jw0nt/video/upload/f_auto,q_auto/v1775214213/lv_0_20260326145156_cm6tcr.mp4",
    link: "https://www.behance.net/",
    placeholderIndex: 0,
  },
  {
    title: "YouTube Documentary Cut",
    category: "Long-form Storytelling",
    tools: "DaVinci Resolve, Color Grade, B-roll",
    image: "/images/expense.png",
    video:
      "https://res.cloudinary.com/djg8jw0nt/video/upload/f_auto,q_auto/v1775214213/lv_0_20260326145156_cm6tcr.mp4",
    link: "https://vimeo.com/",
    placeholderIndex: 1,
  },
  {
    title: "Brand Product Ad",
    category: "Commercial Video",
    tools: "After Effects, Motion Graphics, Mix",
    image: "/images/flappy.png",
    video:
      "https://res.cloudinary.com/djg8jw0nt/video/upload/f_auto,q_auto/v1775214213/lv_0_20260326145156_cm6tcr.mp4",
    link: "https://www.youtube.com/",
    placeholderIndex: 2,
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          Featured <span>Edits</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools & Features</span>
                          <p>{project.tools}</p>
                        </div>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage
                        image={project.image}
                        alt={project.title}
                        video={project.video}
                        link={project.link}
                        placeholderIndex={project.placeholderIndex}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
