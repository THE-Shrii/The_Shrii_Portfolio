import toolFigma from "../assets/icons/icon-figma.svg";
import toolHtml from "../assets/icons/icon-html.svg";
import toolCss from "../assets/icons/icon-css.svg";
import toolVsCode from "../assets/icons/icon-vscode.svg";
import toolCanva from "../assets/icons/icon-canva.svg";
import TechIcon from "./TechIcon";

const education = [
  {
    date: "2026",
    title: "B.Tech – Computer Science & Engineering",
    source: "Rungta College of Engineering and Technology, Bhilai",
    description:
      "Chhattisgarh Swami Vivekanand Technical University. Completed in 2026. Secured 3rd rank at the university level. 8th semester SPI: 9.22.",
  },
];

const experience = [
  {
    date: "Mar 2025 - Present",
    title: "Frontend Developer",
    source: "LogixHunt",
    points: [
      "Develop and maintain responsive websites and web applications using React.js, Next.js, JavaScript, HTML5 and CSS3.",
      "Translate UI/UX designs, wireframes and business requirements into functional, mobile-responsive interfaces.",
      "Build reusable components and complex layouts using Tailwind CSS, Bootstrap and custom CSS.",
      "Integrate REST APIs for dynamic data rendering, forms and application workflows.",
      "Develop dashboards, admin interfaces, educational platforms and e-commerce interfaces.",
      "Implement animations and scroll interactions using GSAP, ScrollTrigger and Framer Motion.",
      "Debug frontend issues and improve usability, responsiveness and loading experience alongside designers and backend developers.",
    ],
  },
  {
    date: "Oct 2024 - Mar 2025",
    title: "Frontend Developer Intern",
    source: "LogixHunt",
    points: [
      "Developed responsive website pages using HTML5, CSS3, JavaScript and Bootstrap, converting design references into functional layouts.",
      "Implemented navigation and interactive elements, assisted with debugging and cross-browser testing, and collaborated on project requirements.",
      "Earned a Pre-Placement Offer (PPO) and moved into a full-time Frontend Developer role.",
    ],
  },
];

const tools = [
  { name: "HTML5", icon: toolHtml },
  { name: "CSS3", icon: toolCss },
  { name: "JavaScript", brand: "javascript" },
  { name: "React.js", brand: "react" },
  { name: "Next.js", brand: "nextdotjs" },
  { name: "Tailwind CSS", brand: "tailwindcss" },
  { name: "Bootstrap 5", brand: "bootstrap" },
  { name: "GSAP", brand: "gsap" },
  { name: "PHP", brand: "php" },
  { name: "CodeIgniter 3", brand: "codeigniter" },
  { name: "Git & GitHub", brand: "git" },
  { name: "REST APIs", glyph: "ph-plugs-connected" },
  { name: "Figma", icon: toolFigma },
  { name: "VS Code", icon: toolVsCode },
];

const moreSkills = [
  {
    group: "Languages & Libraries",
    items: [
      { name: "TypeScript", brand: "typescript" },
      { name: "React Router", brand: "reactrouter" },
      { name: "TanStack Query", brand: "reactquery" },
    ],
  },
  {
    group: "Animation",
    items: [
      { name: "ScrollTrigger", brand: "gsap" },
      { name: "Framer Motion", brand: "framer" },
      { name: "Swiper.js", brand: "swiper" },
      { name: "CSS Animations", brand: "css" },
    ],
  },
  {
    group: "APIs & Forms",
    items: [
      { name: "Axios", brand: "axios" },
      { name: "Fetch API", glyph: "ph-arrows-down-up" },
      { name: "JSON", brand: "json" },
      { name: "React Hook Form", brand: "reacthookform" },
      { name: "Zod", brand: "zod" },
    ],
  },
  {
    group: "Tools",
    items: [
      { name: "Postman", brand: "postman" },
      { name: "Chrome DevTools", brand: "googlechrome" },
      { name: "Recharts", glyph: "ph-chart-line" },
      { name: "Canva", icon: toolCanva },
    ],
  },
  {
    group: "Practices",
    items: [
      { name: "Responsive Web Design", glyph: "ph-devices" },
      { name: "Component-Based Architecture", glyph: "ph-squares-four" },
      { name: "UI/UX Implementation", glyph: "ph-paint-brush" },
      { name: "Frontend Optimization", glyph: "ph-gauge" },
      { name: "SEO", glyph: "ph-magnifying-glass" },
      { name: "Cross-Browser Compatibility", glyph: "ph-browsers" },
      { name: "Debugging", glyph: "ph-bug" },
    ],
  },
];

function ResumeSection() {
  return (
    <section id="resume" className="inner resume">
      <div className="content__block block-large">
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
          <span>My Journey</span>
        </p>
        <h2 className="h2__title animate-in-up">
          Frontend Developer Experience &amp; Education
        </h2>
      </div>
      <div className="content__block block-large">
        <div className="section-h3">
          <h3 className="h3__title animate-in-up">My Education</h3>
        </div>
        <div className="container-fluid p-0 resume-lines">
          {education.map((item) => (
            <div
              className="row g-0 resume-lines__item animate-in-up"
              key={item.title}
            >
              <div className="col-12 col-md-4 resume-lines__head">
                <span className="resume-lines__date animate-in-up">
                  {item.date}
                </span>
                <h5 className="resume-lines__title animate-in-up">
                  {item.title}
                </h5>
                <p className="resume-lines__source animate-in-up">
                  {item.source}
                </p>
              </div>
              <div className="col-12 col-md-8">
                <p className="small resume-lines__descr animate-in-up">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="content__block block-large">
        <div className="section-h3">
          <h3 className="h3__title animate-in-up">Work Experience</h3>
        </div>
        <div className="container-fluid p-0 resume-lines">
          {experience.map((item) => (
            <div
              className="row g-0 resume-lines__item animate-in-up"
              key={item.title}
            >
              <div className="col-12 col-md-4 resume-lines__head">
                <span className="resume-lines__date animate-in-up">
                  {item.date}
                </span>
                <h5 className="resume-lines__title animate-in-up">
                  {item.title}
                </h5>
                <p className="resume-lines__source animate-in-up">
                  {item.source}
                </p>
              </div>
              <div className="col-12 col-md-8">
                <ul
                  className="small resume-lines__descr animate-in-up"
                  style={{ listStyle: "disc", paddingLeft: "1.8rem" }}
                >
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="content__block section-title">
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
          <span>My Tech Stack</span>
        </p>
        <h2 className="h2__title animate-in-up">React, Next.js &amp; Modern Web Technologies</h2>
      </div>
      <div className="content__block grid-block block-large">
        <div className="tools-cards d-flex justify-content-start flex-wrap">
          {tools.map((tool) => (
            <div
              className="tools-cards__item d-flex grid-item-s animate-card-5"
              key={tool.name}
            >
              <div className="tools-cards__card">
                <TechIcon
                  skill={tool}
                  className="tools-cards__icon tech-logo animate-in-up"
                />
                <h6 className="tools-cards__caption animate-in-up">
                  {tool.name}
                </h6>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="content__block block-large">
        {moreSkills.map((skill) => (
          <div className="mb-5 reveal" key={skill.group}>
            <h5 className="mb-3">{skill.group}</h5>
            <div className="cards__tags d-flex flex-wrap">
              {skill.items.map((item) => (
                <span className="rounded-tag tag-outline skill-tag" key={item.name}>
                  <TechIcon skill={item} className="skill-tag__icon" />
                  {item.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="content__block section-title">
        <h2 className="h2__title animate-in-up">What Drives Me</h2>
        <p className="h2__text animate-in-up">
          Good websites solve real problems. I keep learning, test my work on
          real screen sizes and treat every project as a chance to make the
          next one faster, clearer and more useful.
        </p>
      </div>
    </section>
  );
}

export default ResumeSection;
