import { MouseEvent, useEffect, useState } from "react";
import { MdArrowOutward } from "react-icons/md";
import WorkPlaceholder from "./WorkPlaceholder";

interface Props {
  image: string;
  alt?: string;
  video?: string;
  link?: string;
  placeholderIndex?: number;
}

const WorkImage = (props: Props) => {
  const [isVideo, setIsVideo] = useState(false);
  const [canHover, setCanHover] = useState(true);
  const [imgError, setImgError] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    setCanHover(window.matchMedia("(hover: hover)").matches);
  }, []);

  const handleMouseEnter = () => {
    if (props.video) {
      setIsVideo(true);
    }
  };

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!canHover && props.video && !isVideo) {
      // On touch devices, first tap previews video; second tap opens link.
      e.preventDefault();
      setIsVideo(true);
    }
  };

  const showPlaceholder = imgError && props.placeholderIndex !== undefined;
  const showVideo = !!props.video && !videoError && (isVideo || !canHover);

  return (
    <div className="work-image">
      <a
        className="work-image-in"
        href={props.link}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setIsVideo(false)}
        onClick={handleClick}
        target="_blank"
        rel="noreferrer"
        data-cursor={"disable"}
      >
        {props.link && (
          <div className="work-link">
            <MdArrowOutward />
          </div>
        )}
        {showPlaceholder ? (
          <WorkPlaceholder index={props.placeholderIndex!} />
        ) : (
          <img
            src={props.image}
            alt={props.alt}
            onError={() => setImgError(true)}
          />
        )}
        {showVideo && props.video && (
          <video
            src={props.video}
            autoPlay
            muted
            playsInline
            loop
            preload="metadata"
            onError={() => setVideoError(true)}
          ></video>
        )}
      </a>
    </div>
  );
};

export default WorkImage;
