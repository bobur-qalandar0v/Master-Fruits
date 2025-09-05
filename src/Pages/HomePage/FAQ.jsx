import React, { useState } from "react";

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(-1);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? -1 : index);
    console.log(index);
  };

  const faqItems = [
    {
      id: 1,
      question:
        "Do you specialize in both residential and commercial landscaping?",
      answer:
        "Yes, we have extensive experience in both residential and commercial landscaping. Whether you need to enhance your home's curb appeal or create an inviting outdoor space for your business, we can help.",
    },
    {
      id: 2,
      question:
        "Do you provide sustainable and eco-friendly landscaping options?",
      answer:
        "Absolutely! We offer a range of sustainable landscaping solutions including drought-resistant plants, efficient irrigation systems, and organic maintenance practices to minimize environmental impact.",
    },
    {
      id: 3,
      question:
        "How do I request a consultation or estimate for my landscaping project?",
      answer:
        "You can request a consultation by calling our office, filling out the contact form on our website, or emailing us directly. We'll schedule a convenient time to visit your property and discuss your needs.",
    },
    {
      id: 4,
      question: "What factors influence the cost of a landscaping project?",
      answer:
        "Several factors affect landscaping costs: project size, materials selected, plant types, hardscaping features, irrigation systems, and any special requirements like grading or drainage solutions.",
    },
    {
      id: 5,
      question: "How often should I schedule landscape maintenance services?",
      answer:
        "Maintenance frequency depends on your landscape's needs. Most clients benefit from weekly or bi-weekly service during growing season, and monthly service during colder months. We can create a customized schedule for you.",
    },
  ];

  faqItems.map((index, item) => {
    activeIndex === index ? console.log("teng") : console.log("tengmas");
  });

  console.log(activeIndex);

  return (
    <div className="accordion-container">
      <h2 className="accordion-title">
        Frequently Asked <span style={{ color: "#2DA884" }}>Questions</span>{" "}
      </h2>
      <p className="accordion-subtitle">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus
        hendrerit suscipit egestas. Nunc eget congue ante. Vivamus ut sapien et
        ex volutpat tincidunt eget at felis.
      </p>
      <div className="accordion">
        {faqItems.map((item, index) => (
          <div
            key={index}
            className={`accordion-item ${
              activeIndex === index ? "active" : ""
            }`}
          >
            <button
              className="accordion-question"
              onClick={() => toggleAccordion(index)}
              aria-expanded={activeIndex === index}
            >
              <h3>{item.question}</h3>
              <svg
                className="accordion-icon"
                width="20"
                height="20"
                viewBox="0 0 16 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15 1.5L8 8.5L1 1.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <div
              className={`accordion-answer ${
                activeIndex === index ? "active" : ""
              }`}
            >
              <div className="accordion-answer-content">{item.answer}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
