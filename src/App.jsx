import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import Loader from "./components/Loader";
import Sidebar from "./components/Sidebar";
import PortfolioSection from "./components/PortfolioSection";
import AboutSection from "./components/AboutSection";
import ResumeSection from "./components/ResumeSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import FaqSection from "./components/FaqSection";
import useInteractions from "./hooks/useInteractions";
import useScrollAnimations from "./hooks/useScrollAnimations";

// FormSubmit forwards contact form messages to this inbox. The first message
// ever sent triggers an activation email there, which must be clicked once.
const CONTACT_ENDPOINT =
  "https://formsubmit.co/ajax/shristikumari1910@gmail.com";

const emptyForm = { name: "", company: "", email: "", phone: "", message: "" };

function App() {
  useInteractions();
  useScrollAnimations();

  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark"; // build-time render
    const stored = window.localStorage.getItem("braxton-theme");
    return (
      stored ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light")
    );
  });
  const [formState, setFormState] = useState(emptyForm);
  // "idle" | "sending" | "sent" | "error"
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    document.documentElement.setAttribute("color-scheme", theme);
    window.localStorage.setItem("braxton-theme", theme);
  }, [theme]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;
    const honey = event.currentTarget.elements._honey.value;
    setStatus("sending");
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...formState,
          _honey: honey,
          _subject: `Portfolio message from ${formState.name}`,
          _template: "table",
        }),
      });
      const result = await response.json();
      // FormSubmit reports failures (e.g. not yet activated) in the body
      if (!response.ok || String(result.success) !== "true") {
        throw new Error(result.message || "Message was not sent");
      }
      setFormState(emptyForm);
      setStatus("sent");
      window.setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      console.error("Contact form:", error.message);
      setStatus("error");
    }
  };

  const navItems = useMemo(
    () => [
      { id: "home", label: "Home", icon: "ph-house-simple" },
      { id: "portfolio", label: "Portfolio", icon: "ph-squares-four" },
      { id: "about", label: "About Me", icon: "ph-user" },
      { id: "resume", label: "Resume", icon: "ph-article" },
      { id: "contact", label: "Contact", icon: "ph-envelope" },
    ],
    [],
  );

  return (
    <>
      <Loader />
      <a className="to-top" href="#home" aria-label="Back to top">
        <i className="ph-bold ph-arrow-up"></i>
      </a>
      <Header
        navItems={navItems}
        theme={theme}
        toggleTheme={() =>
          setTheme((current) => (current === "dark" ? "light" : "dark"))
        }
      />

      <div className="gradient-background">
        <div className="blur"></div>
        <div className="blur"></div>
        <div className="blur"></div>
      </div>

      <Sidebar />

      <div id="content" className="content">
        <div className="content__wrapper">
          <section id="home" className="main intro">
            <div
              id="headline"
              className="headline d-flex align-items-start flex-column"
              data-speed="1"
            >
              <p className="headline__subtitle animate-headline">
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
                <span>Open to Frontend Roles &amp; Collaborations</span>
              </p>
              <h1 className="headline__title animate-headline">
                Shristi Kumari
                <br />
                Frontend &amp; React.js Developer
              </h1>
              <p className="headline__text animate-headline">
                I build fast, responsive and SEO-friendly websites and web apps
                with React.js, Next.js and Tailwind CSS.
                <br />
                From Figma design to live product, with clean code and smooth
                experiences on every screen.
              </p>
              <div className="headline__btnholder d-flex flex-column flex-sm-row">
                <a
                  className="btn mobile-vertical btn-default btn-hover btn-hover-accent-mobile animate-headline"
                  href="#portfolio"
                >
                  <span className="btn-caption">View My Work</span>
                  <i className="ph-bold ph-squares-four"></i>
                </a>
                <a
                  className="btn mobile-vertical btn-default btn-hover btn-hover-outline-mobile animate-headline"
                  href="/Shristi_Kumari_Resume.pdf"
                  download
                >
                  <span className="btn-caption">Download CV</span>
                  <i className="ph-bold ph-download-simple"></i>
                </a>
              </div>
            </div>
            <div className="rotating-btn">
              <a href="#portfolio" className="rotating-btn__link slide-down">
                <svg
                  version="1.1"
                  xmlns="http://www.w3.org/2000/svg"
                  xmlnsXlink="http://www.w3.org/1999/xlink"
                  x="0px"
                  y="0px"
                  viewBox="0 0 120 120"
                  style={{ enableBackground: "new 0 0 120 120" }}
                  xmlSpace="preserve"
                  className="animate-rotation"
                  data-value="360"
                >
                  <defs>
                    <path
                      id="textPath"
                      d="M110,59.5c0,27.6-22.4,50-50,50s-50-22.4-50-50s22.4-50,50-50S110,31.9,110,59.5z"
                    />
                  </defs>
                  <g>
                    <use xlinkHref="#textPath" fill="none"></use>
                    <text>
                      <textPath xlinkHref="#textPath">
                        Scroll to Explore * Scroll to Explore *{" "}
                      </textPath>
                    </text>
                  </g>
                </svg>
                <i className="ph-bold ph-arrow-down"></i>
              </a>
            </div>
          </section>

          <PortfolioSection />
          <AboutSection />
          <ResumeSection />
          <FaqSection />
          <ContactSection
            formState={formState}
            setFormState={setFormState}
            status={status}
            handleSubmit={handleSubmit}
          />
          <Footer />
        </div>
      </div>
    </>
  );
}

export default App;
