import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Editing journey <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Video Editor</h4>
                <h5>Freelance · Creator & Brand Projects</h5>
              </div>
              <h3>Now</h3>
            </div>
            <p>
              Leading end-to-end post-production for YouTube channels and social-first
              campaigns. Managing edit pipelines from rough cut to final master while
              improving watch-time, pacing, and creative consistency.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Video Editor</h4>
                <h5>Agency Collaborations</h5>
              </div>
              <h3>2022-2025</h3>
            </div>
            <p>
              Delivered branded edits for ads, testimonials, product promos, and
              event recaps. Built reusable templates and workflows that reduced revision
              cycles and accelerated turnaround.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Junior Editor</h4>
                <h5>Early Creative Work</h5>
              </div>
              <h3>Early Career</h3>
            </div>
            <p>
              Started with music videos, gaming highlights, and short-form social
              content. Built core skills in storytelling, sync cuts, transitions, and
              visual rhythm.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
