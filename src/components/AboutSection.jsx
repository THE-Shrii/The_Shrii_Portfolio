import service01 from "../assets/images/service-frontend.webp";
import service02 from "../assets/images/service-ui.webp";
import service03 from "../assets/images/service-api.webp";
import service04 from "../assets/images/service-responsive.webp";

const services = [
  {
    title: "Frontend\nDevelopment",
    tags: ["React.js", "Next.js", "JavaScript"],
    text: "Fast, interactive websites and web apps with React.js and Next.js, built from reusable components that are easy to maintain.",
    image: service01,
  },
  {
    title: "UI\nImplementation",
    tags: ["Figma to Code", "Pixel-Perfect UI"],
    text: "Your Figma design turned into a clean, consistent and pixel-accurate interface that matches your brand.",
    image: service02,
  },
  {
    title: "API\nIntegration",
    tags: ["REST APIs", "Data Handling"],
    text: "REST API integration for forms, dashboards, catalogues and checkout flows, with clear loading and error states.",
    image: service03,
  },
  {
    title: "Responsive\nWeb Design",
    tags: ["Mobile-First", "Performance"],
    text: "Mobile-first websites that look right and stay quick on phones, tablets and desktops.",
    image: service04,
  },
];

function AboutSection() {
  return (
    <section id="about" className="inner about">
      <div className="content__block section-grid-title">
        <p className="h2__subtitle animate-in-up">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            x="0px"
            y="0px"
            width="13px"
            height="13px"
            viewBox="0 0 13 13"
            fill="currentColor"
          >
            <path
              fill="currentColor"
              d="M5.6,12.6c-0.5-0.8-0.7-2.4-1.7-3.5c-1-1-2.7-1.2-3.5-1.7C-0.1,7-0.1,6,0.4,5.6c0.8-0.5,2.3-0.6,3.5-1.8C5,2.8,5.1,1.2,5.6,0.4C6-0.1,7-0.1,7.4,0.4c0.5,0.8,0.7,2.4,1.8,3.5c1.2,1.2,2.6,1.2,3.5,1.7c0.6,0.4,0.6,1.4,0,1.7C11.8,7.9,10.2,8,9.1,9.1c-1,1-1.2,2.7-1.7,3.5C7,13.1,6,13.1,5.6,12.6z"
            />
          </svg>
          <span>About Me</span>
        </p>
        <h2 className="h2__title animate-in-up">
          A Frontend Developer Who Turns Ideas Into Fast Websites
        </h2>
      </div>
      <div className="content__block grid-block">
        <div className="achievements d-flex flex-column flex-md-row align-items-md-stretch">
          <div className="achievements__item d-flex flex-column grid-item animate-card-3">
            <div className="achievements__card">
              <p className="achievements__number">2+</p>
              <p className="achievements__descr">Years of combined experience</p>
            </div>
          </div>
          <div className="achievements__item d-flex flex-column grid-item animate-card-3">
            <div className="achievements__card">
              <p className="achievements__number">4+</p>
              <p className="achievements__descr">Featured projects</p>
            </div>
          </div>
          <div className="achievements__item d-flex flex-column grid-item animate-card-3">
            <div className="achievements__card">
              <p className="achievements__number">2026</p>
              <p className="achievements__descr">B.Tech CSE Graduate</p>
            </div>
          </div>
        </div>
      </div>
      <div className="content__block grid-block block-large">
        <div className="container-fluid p-0">
          <div className="row g-0 justify-content-between">
            <div className="col-12 col-xl-8 grid-item about-descr">
              <p className="about-descr__text animate-in-up">
                I'm Shristi Kumari, a Frontend and React.js Developer from Bokaro, India. I help businesses turn ideas and designs into websites that load fast, look sharp and are easy to use.
              </p>
              <p className="about-descr__text animate-in-up">
                At LogixHunt, I build responsive websites and web applications with React.js, Next.js, JavaScript, TypeScript and Tailwind CSS, from landing pages to dashboards and e-commerce interfaces.
              </p>
              <p className="about-descr__text animate-in-up">
                I connect those interfaces to real data through REST APIs, add purposeful animation with GSAP and Framer Motion, and keep performance and SEO in mind from the start.
              </p>
              <p className="about-descr__text animate-in-up">
                My goal is simple: a website that your visitors enjoy using and that works for your business on every device.
              </p>
              <div className="btn-group about-descr__btnholder animate-in-up">
                <a
                  className="btn mobile-vertical btn-default btn-hover btn-hover-accent"
                  href="/Shristi_Kumari_Resume.pdf"
                  download
                >
                  <span className="btn-caption">Download CV</span>
                  <i className="ph-bold ph-download-simple"></i>
                </a>
              </div>
            </div>
            <div className="col-12 col-xl-4 grid-item about-info">
              <div className="about-info__item animate-in-up">
                <h6>
                  <small className="top">Name</small>Shristi Kumari
                </h6>
              </div>
              <div className="about-info__item animate-in-up">
                <h6>
                  <small className="top">Phone</small>
                  <a className="text-link-bold" href="tel:+918540965484">
                    +91 8540965484
                  </a>
                </h6>
              </div>
              <div className="about-info__item animate-in-up">
                <h6>
                  <small className="top">Email</small>
                  <a
                    className="text-link-bold"
                    href="mailto:shristikumari1910@gmail.com"
                  >
                    shristikumari1910@gmail.com
                  </a>
                </h6>
              </div>
              <div className="about-info__item animate-in-up">
                <h6>
                  <small className="top">Location</small>
                  <a
                    className="text-link-bold"
                    href="https://www.google.com/maps/search/?api=1&query=Bokaro%2C+Jharkhand"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Bokaro, Jharkhand, India
                  </a>
                </h6>
              </div>
              <div className="about-info__item animate-in-up">
                <h6>
                  <small className="top">Degree</small>B.Tech in Computer Science
                </h6>
              </div>
              <div className="about-info__item animate-in-up">
                <h6>
                  <small className="top">Specialization</small>Frontend Development
                </h6>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content__block section-grid-title">
        <p className="h2__subtitle animate-in-up">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            x="0px"
            y="0px"
            width="13px"
            height="13px"
            viewBox="0 0 13 13"
            fill="currentColor"
          >
            <path
              fill="currentColor"
              d="M5.6,12.6c-0.5-0.8-0.7-2.4-1.7-3.5c-1-1-2.7-1.2-3.5-1.7C-0.1,7-0.1,6,0.4,5.6c0.8-0.5,2.3-0.6,3.5-1.8C5,2.8,5.1,1.2,5.6,0.4C6-0.1,7-0.1,7.4,0.4c0.5,0.8,0.7,2.4,1.8,3.5c1.2,1.2,2.6,1.2,3.5,1.7c0.6,0.4,0.6,1.4,0,1.7C11.8,7.9,10.2,8,9.1,9.1c-1,1-1.2,2.7-1.7,3.5C7,13.1,6,13.1,5.6,12.6z"
            />
          </svg>
          <span>What I Do</span>
        </p>
        <h2 className="h2__title animate-in-up">
          Frontend Development Services for Every Screen
        </h2>
      </div>
      <div className="content__block grid-block">
        <div className="container-fluid p-0">
          <div className="row g-0 align-items-stretch cards">
            {services.map((service) => (
              <div
                className="col-12 col-md-6 cards__item grid-item animate-card-2"
                key={service.title}
              >
                <div className="cards__card d-flex flex-column">
                  <div className="cards__descr">
                    <h4 className="cards__title animate-in-up">
                      {service.title.split("\n").map((line, index) => (
                        <span key={`${line}-${index}`}>
                          {line}
                          {index < service.title.split("\n").length - 1 ? (
                            <br />
                          ) : null}
                        </span>
                      ))}
                    </h4>
                    <div className="cards__tags d-flex flex-wrap animate-in-up">
                      {service.tags.map((tag) => (
                        <span className="rounded-tag tag-outline" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="small cards__text animate-in-up">
                      {service.text}
                    </p>
                  </div>
                  <div className="cards__image d-flex animate-in-up">
                    <img src={service.image} alt={`${service.title.replace("\n", " ")} illustration`} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
