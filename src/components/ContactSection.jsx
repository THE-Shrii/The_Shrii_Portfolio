import { useMemo } from "react";

const socialCards = [
  { href: "https://www.linkedin.com/in/shristi-kumari01", icon: "ph-linkedin-logo" },
  { href: "https://github.com/THE-Shrii", icon: "ph-github-logo" },
  { href: "https://www.instagram.com/the_.shrii/", icon: "ph-instagram-logo" },
  {  href: "https://youtube.com/@shristikumari5256?si=VY0HlHY_vuJ3e1RX",icon: "ph-youtube-logo",},
  { href: "mailto:shristikumari1910@gmail.com", icon: "ph-envelope" },
];

function ContactSection({ formState, setFormState, status, handleSubmit }) {
  const submitted = status === "sent";
  const sending = status === "sending";

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((current) => ({ ...current, [name]: value }));
  };

  const fieldConfig = useMemo(
    () => [
      { name: "name", type: "text", placeholder: "Your Name*", required: true },
      { name: "company", type: "text", placeholder: "Company / Organization" },
      {
        name: "email",
        type: "email",
        placeholder: "Your Email*",
        required: true,
      },
      {
        name: "phone",
        type: "tel",
        placeholder: "Mobile Number*",
        required: true,
        // digits with optional +, spaces, dashes or brackets
        pattern: String.raw`\+?(?:[\s\-\(\)]*\d){7,15}[\s\-\(\)]*`,
        title: "Enter a valid mobile number, for example +91 98765 43210",
      },
    ],
    [],
  );

  return (
    <section id="contact" className="inner contact">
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
          <span>Get In Touch</span>
        </p>
        <h2 className="h2__title animate-in-up">
          Hire a Frontend Developer for Your Next Project
        </h2>
        <p className="h2__text animate-in-up">
          Need a fast, responsive website or a React developer for your team?
          Tell me what you are building.
        </p>
        <p className="h2__text animate-in-up">
          I'm open to frontend developer roles, collaborations and new project
          ideas.
        </p>
      </div>
      <div className="content__block grid-block block-grid-large">
        <div className="form-container">
          <div
            className={`form__reply centered text-center${submitted ? " is-visible" : ""}`}
          >
            <i className="ph-bold ph-smiley reply__icon"></i>
            <p className="reply__title">Message Sent Successfully!</p>
            <span className="reply__text">
              Thank you for reaching out. I'll get back to you as soon as possible.
            </span>
          </div>
          <form
            className={`form contact-form${submitted ? " is-hidden" : ""}`}
            id="contact-form"
            onSubmit={handleSubmit}
          >
            {/* spam trap: people never see it, bots tend to fill it */}
            <input
              type="text"
              name="_honey"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ display: "none" }}
            />
            <div className="container-fluid p-0">
              <div className="row gx-0">
                {fieldConfig.map((field, index) => (
                  <div
                    className={`col-12 col-md-6 form__item animate-in-up${index < 2 ? "" : ""}`}
                    key={field.name}
                  >
                    <input
                      type={field.type}
                      name={field.name}
                      placeholder={field.placeholder}
                      aria-label={field.placeholder}
                      required={field.required}
                      pattern={field.pattern}
                      title={field.title}
                      value={formState[field.name]}
                      onChange={handleChange}
                    />
                  </div>
                ))}
                <div className="col-12 form__item animate-in-up">
                  <textarea
                    name="message"
                    placeholder="Tell Me About Your Project*"
                    aria-label="Tell Me About Your Project"
                    required
                    value={formState.message}
                    onChange={handleChange}
                  ></textarea>
                </div>
                <div className="col-12 form__item animate-in-up">
                  <button
                    className="btn btn-default btn-hover btn-hover-accent"
                    type="submit"
                    disabled={sending}
                  >
                    <span className="btn-caption">
                      {sending ? "Sending..." : "Send Message"}
                    </span>
                    <i className="ph-bold ph-paper-plane-tilt"></i>
                  </button>
                  <p className="mt-3" role="alert">
                    {status === "error" ? (
                      <>
                        Sorry, your message could not be sent. Please email me
                        at{" "}
                        <a
                          className="text-link-bold"
                          href="mailto:shristikumari1910@gmail.com"
                        >
                          shristikumari1910@gmail.com
                        </a>
                        .
                      </>
                    ) : null}
                  </p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
      <div className="content__block grid-block">
        <div className="socials-cards d-flex justify-content-start flex-wrap">
          {socialCards.map((social) => (
            <div
              className="socials-cards__item d-flex grid-item-s animate-card-5"
              key={social.icon}
            >
              <div className="socials-cards__card">
                <i className={`ph-bold ${social.icon}`}></i>
                <a
                  className="socials-cards__link"
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.icon.replace(/^ph-|-logo$/g, "")}
                ></a>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="content__block">
        <div className="teaser">
          <p className="teaser__text animate-in-up">
            <a
              className="text-link-bold"
              href="mailto:shristikumari1910@gmail.com?subject=Message%20from%20your%20site"
            >
              Let's build your website together.
            </a>
          </p>
        </div>
      </div>
      <div className="content__block">
        <div className="container-fluid p-0 contact-lines animate-in-up">
          <div className="row g-0 contact-lines__item">
            <div className="col-12 col-md-4 contact-lines__data">
              <p className="contact-lines__title animate-in-up">Location</p>
              <p className="contact-lines__text animate-in-up">
                <a
                  className="text-link-bold"
                  href="https://www.google.com/maps/search/?api=1&query=Bokaro%2C+Jharkhand"
                  target="_blank"
                  rel="noreferrer"
                >
                  Bokaro, Jharkhand, India
                </a>
              </p>
            </div>
            <div className="col-12 col-md-4 contact-lines__data">
              <p className="contact-lines__title animate-in-up">Phone</p>
              <p className="contact-lines__text animate-in-up">
                <a className="text-link-bold" href="tel:+918540965484">
                  +91 8540965484
                </a>
              </p>
            </div>
            <div className="col-12 col-md-4 contact-lines__data">
              <p className="contact-lines__title animate-in-up">Email</p>
              <p className="contact-lines__text animate-in-up">
                <a
                  className="text-link-bold"
                  href="mailto:shristikumari1910@gmail.com"
                >
                  shristikumari1910@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
