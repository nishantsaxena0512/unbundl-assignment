import { useState } from "react";
import "../css/faq.css";

export default function Faq() {
  const [activeIndex, setActiveIndex] = useState(null);

  const data = [
    {
      title: "What are Aligners?",
      content: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry."
    },
    {
      title: "How do Aligners work?",
      content: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry"
    },
    {
      title: "Can any dentist do irregular teeth treatment?",
      content: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry"
    },
    {
      title: "Are there any restriction on eating or drinking?",
      content: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry"
    },
        {
      title: "How long does the treatment take? ",
      content: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry"
    }
  ];

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-12 result_heading">
          <h2><span>Got Questions?</span> We’ve got answers</h2>
        </div>
      </div>

      <div className="row">
        <div className="col-md-12 result_heading">
          <div className="accordion-wrapper">
            {data.map((item, index) => (
              <div className="accordion-item" key={index}>
                
                <div className="accordion-header" onClick={() => toggle(index)}>
                  <h4>{item.title}</h4>

                  <span className="icon">
                    {activeIndex === index ? "−" : "+"}
                  </span>
                </div>

                <div
                  className={`accordion-body ${
                    activeIndex === index ? "show" : ""
                  }`}
                >
                  <p>{item.content}</p>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}