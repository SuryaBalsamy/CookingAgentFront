import React from 'react';
import './SectionContainer.css';

const SectionContainer = ({ children, className = '', id, ...props }) => {
  return (
    <section id={id} className={`section-container ${className}`} {...props}>
      <div className="container">
        {children}
      </div>
    </section>
  );
};

export default SectionContainer;
