import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Electronics and Communication Engineering</h4>
                <h5>Pranveer Singh Institute of Technology, Kanpur</h5>
              </div>
              <h3>2023-2027</h3>
            </div>
            <p>
              Pursuing Bachelor of Technology with a percentage of 73%. Actively participating in hackathons and exploring new technologies. Solved 300+ problems on LeetCode.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Freelance Web Developer</h4>
                <h5>Fiverr — Remote</h5>
              </div>
              <h3>Jul 2025 – Jan 2026</h3>
            </div>
            <p>
              Developed websites and web applications for clients using React, JavaScript, Firebase and CSS. Worked with clients to gather requirements and deliver projects on time. Improved website functionality, design and performance through bug fixes and optimization.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Certifications</h4>
                <h5>Multiple Platforms</h5>
              </div>
              <h3>2024-2026</h3>
            </div>
            <p>
              Job Ready Data Science Course (Code With Harry) • Oracle Data Science Professional (Oracle) • Python for Data Science (Infosys Springboard) • Fundamentals of JavaScript (Udemy).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
