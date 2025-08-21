import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Highlight from "./ui/Highlight";

export default function Highlights() {
  return (
    <section id="highlights">
      <div className="container">
        <div className="row">
          <h2 className="section__title">
            Why choose <span className="purple">Library</span>
            <div className="highlight__wrapper">
              <Highlight
                icon={<FontAwesomeIcon icon="bolt" />}
                title="Easy and Quick"
                para="Get access to the book you purchase online instantly."
              />
              <Highlight
                icon={<FontAwesomeIcon icon="book-open" />}
                title="10,000+ Books"
                para="Library has books in all your favorite categories."
              />
              <Highlight
                icon={<FontAwesomeIcon icon="bolt" />}
                title="Affordable"
                para="Get your hands on popular books for as little as $10"
              />
            </div>
          </h2>
        </div>
      </div>
    </section>
  );
}
