import { useEffect, useRef, useState } from "react";
import projects from "../content/projects.json";

const works = projects.map((project) => ({
  ...project,
  image: `/img/works/${project.slug}.webp`,
}));

function PortfolioSection() {
  const [active, setActive] = useState(null);
  const dialog = useRef(null);

  useEffect(() => {
    if (active) dialog.current.showModal();
  }, [active]);

  return (
    <section id="portfolio" className="inner inner-first portfolio">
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
          <span>My Work</span>
        </p>
        <h2 className="h2__title animate-in-up">
          React &amp; Web Development Projects
        </h2>
        <p className="h2__text animate-in-up">
          Live websites and web apps I have worked on: education, e-commerce,
          SaaS and hospitality platforms built to be fast, responsive and easy
          to use.
        </p>
      </div>
      <div className="content__block grid-block">
        <div className="container-fluid px-0 inner__gallery">
          <div
            className="row gx-0 my-gallery"
            itemScope
            itemType="http://schema.org/ImageGallery"
          >
            {works.map((work, index) => (
              <figure
                className="col-12 col-md-6 gallery__item grid-item animate-card-2"
                itemProp="associatedMedia"
                itemScope
                itemType="http://schema.org/ImageObject"
                key={work.title}
              >
                <a
                  href={work.image}
                  data-image={work.image}
                  className="gallery__link"
                  itemProp="contentUrl"
                  data-size="1400x1400"
                  aria-haspopup="dialog"
                  aria-label={`View ${work.title} details`}
                  onClick={(event) => {
                    event.preventDefault();
                    setActive(work);
                  }}
                >
                  <img 
                    src={work.image}
                    className="gallery__image"
                    itemProp="thumbnail"
                    alt={`${work.title} ${work.tags[0]} project by Shristi Kumari`}
                  />
                </a>
                <span className="gallery__open" aria-hidden="true">
                  <i className="ph-bold ph-arrow-up-right"></i>
                </span>
                <figcaption
                  className={`gallery__descr${work.opposite ? " opposite" : ""}`}
                  itemProp="caption description"
                >
                  <h5 className={work.opposite ? "opposite" : ""}>
                    {work.title}
                  </h5>
                  <div className="card__tags d-flex flex-wrap">
                    {work.tags.map((tag) => (
                      <span
                        className={`rounded-tag${work.opposite ? " opposite" : ""}`}
                        key={tag}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="small">{work.description}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
      <dialog
        ref={dialog}
        className="project-dialog"
        aria-labelledby="project-dialog-title"
        data-lenis-prevent
        onClose={() => setActive(null)}
        onClick={(event) => {
          // a click on the backdrop targets the dialog itself
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        {active ? (
          <>
            <button
              type="button"
              className="project-dialog__close"
              aria-label="Close"
              onClick={() => dialog.current.close()}
            >
              <i className="ph-bold ph-x"></i>
            </button>
            <img src={active.image} alt={`${active.title} preview`} />
            <div className="project-dialog__body">
              <h4 id="project-dialog-title">{active.title}</h4>
              <div className="cards__tags d-flex flex-wrap my-3">
                {active.tags.map((tag) => (
                  <span className="rounded-tag tag-outline" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <p>{active.description}</p>
              <a
                className="btn btn-default btn-hover btn-hover-accent mt-3"
                href={active.url}
                target="_blank"
                rel="noreferrer"
              >
                <span className="btn-caption">Visit Website</span>
                <i className="ph-bold ph-arrow-up-right"></i>
              </a>
            </div>
          </>
        ) : null}
      </dialog>
    </section>
  );
}

export default PortfolioSection;
