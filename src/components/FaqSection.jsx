import faq from "../content/faq.json";

// Visible answers to the questions people (and AI assistants) ask. The same
// file feeds the FAQPage structured data and llms.txt.
function FaqSection() {
  return (
    <section id="faq" className="inner faq">
      <div className="content__block section-title">
        <h2 className="h2__title animate-in-up">
          Frequently Asked Questions
        </h2>
      </div>
      <div className="content__block">
        {faq.map((item) => (
          <details className="faq__item animate-in-up" key={item.question}>
            <summary>
              <h3>{item.question}</h3>
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default FaqSection;
