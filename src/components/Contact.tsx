import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Bookings</h4>
            <p>
              <a
                href="mailto:editor@example.com"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                editor@example.com
              </a>
            </p>
            <h4>Services</h4>
            <p>
              YouTube edits, shorts/reels, ads, trailers, podcasts, and social-first
              campaign cuts.
            </p>
            <p>
              Fast turnarounds, collaborative revisions, and delivery-ready exports.
            </p>
          </div>
          <div className="contact-box">
            <h4>Portfolio</h4>
            <a
              href="https://www.behance.net/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Behance <MdArrowOutward />
            </a>
            <a
              href="https://vimeo.com/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Vimeo <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Crafted frame-by-frame <br /> by <span>Your Video Editor</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
