import "./Experience.css";

const Experience = () => {
  return (
    <section className="experience section" id="experience">

      <div className="section-header">
        <span>CAREER JOURNEY</span>
        <h2>Professional Journey</h2>
      </div>

      <div className="company-card">

        <div className="company-header">

          <div>
            <h3>Engineer – Product & Platform Engineering</h3>

            <h4>Altimetrik</h4>

            <p>Oct 2021 — Jan 2026</p>
          </div>

          <span className="experience-badge">
            4 years, 3 months
          </span>

        </div>

        <p className="company-description">
          Worked as a Frontend Engineer delivering enterprise web applications
          for global clients using React.js, JavaScript, Redux and modern UI
          frameworks. Collaborated with cross-functional teams to build scalable,
          responsive and high-performance applications.
        </p>

        <h5 className="client-title">
          Enterprise Client Projects
        </h5>

        <div className="client-grid">

          <div className="client-card">

            <div className="client-top">
              <h4>Samsung Electronics</h4>

            </div>

            <p className="project-name">
              Customer Service Portal • Fulfilment Portal
            </p>

            <div className="tech-stack">
              <span>React</span>
              <span>Redux</span>
              <span>JavaScript</span>
              <span>REST APIs</span>
              <span>Jenkins</span>
            </div>

            <details>

              <summary>View Responsibilities</summary>

              <ul>

                <li>Developed enterprise Customer Service and Fulfilment applications.</li>

                <li>Built reusable React components.</li>

                <li>Implemented AWS S3 file upload functionality.</li>

                <li>Collaborated with Agile teams.</li>

                <li>Improved frontend performance.</li>

              </ul>

            </details>

          </div>

          <div className="client-card">

            <div className="client-top">

              <h4>PayPal</h4>


            </div>

            <p className="project-name">
              Leadership Dashboard • Customer Experience Dashboard
            </p>

            <div className="tech-stack">

              <span>React</span>

              <span>Redux</span>

              <span>Ant Design</span>

              <span>Material UI</span>

              <span>REST API</span>

            </div>

            <details>

              <summary>View Responsibilities</summary>

              <ul>

                <li>Refactored React components.</li>

                <li>Developed Leadership Dashboard.</li>

                <li>Developed Customer Experience Dashboard.</li>

                <li>Integrated REST APIs.</li>

                <li>Managed Redux state.</li>

                <li>Built responsive UI using Ant Design and Material UI.</li>

              </ul>

            </details>

          </div>

        </div>

        <div className="recognition-block">
          <h5 className="client-title">Recognition</h5>
          <div className="client-grid">
            <div className="client-card recognition-card">
              <h4>Pat on the Back</h4>
              <p>Samsung Electronics</p>
            </div>
            <div className="client-card recognition-card">
              <h4>GEM Award</h4>
              <p>PayPal</p>
            </div>
          </div>
        </div>

      </div>

      <div className="company-card previous-company">

        <div className="company-header">

          <div>

            <h3>Developer Trainee</h3>

            <h4>Kyriatec IT Systems Pvt. Ltd.</h4>

            <p>Sep 2019 — Dec 2019</p>

          </div>

          <span className="experience-badge">
            3 Months
          </span>

        </div>

        <div className="tech-stack">
              <span>React</span>
              <span>Redux</span>
              <span>JavaScript</span>
              <span>HTML5</span>
              <span>CSS3</span>
            </div>
        <p className="company-description">
          Supported application maintenance, root-cause analysis and production
          bug fixes for Prism Healthcare and India Post web projects.
        </p>

      </div>

      <div className="company-card education-card" aria-label="Education">
        <h5 className="client-title">Education</h5>
        <div className="company-header">
          <div>
            <h3>B.Sc. Computer Science</h3>
            <h4>SDNB Vaishnav College for Women</h4>
            <p>University of Madras</p>
          </div>
          <span className="experience-badge">2019</span>
        </div>
      </div>

    </section>
  );
};

export default Experience;