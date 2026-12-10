import React from 'react';
import './Admission.css';

const Admission = ({ onClose }) => (
  <div className="admission-container">
    {onClose && (
      <button type="button" className="hp-admission-form-close" onClick={onClose}>
        Close
      </button>
    )}
    <iframe
      className="admission-form-frame"
      src="https://www.msspublicschool.org/admission_form/"
      title="MSS Public School admission form"
      loading="lazy"
    />
  </div>
);

export default Admission;
