import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FaChevronDown, FaAddressCard, FaUserGraduate } from 'react-icons/fa';
import Admission from './Admission';
import SeniorAdmission from './SeniorAdmission';
import './HomePage.css';

const HomePage = () => {
  const [activeAdmission, setActiveAdmission] = useState(null);
  const kgCardRef = useRef(null);
  const seniorCardRef = useRef(null);
  const admissionSectionRef = useRef(null);

  useEffect(() => {
    if (activeAdmission) {
      admissionSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [activeAdmission]);

  const closeAdmission = () => {
    setActiveAdmission(null);
    (activeAdmission === 'kg-to-x' ? kgCardRef.current : seniorCardRef.current)?.focus();
  };

  return (
    <section className="hp-welcome-section">
      <div className="container">

        {/* Admission Banners */}
        <div className="hp-admission-banners">

          {/* Card 1 */}
          <motion.div
            className="hp-admission-card-wrapper"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <button
              ref={kgCardRef}
              type="button"
              className="hp-admission-card"
              aria-expanded={activeAdmission === 'kg-to-x'}
              aria-controls="homepage-admission-form"
              onClick={() => setActiveAdmission('kg-to-x')}
            >
              <div className="hp-admission-card-content">
                <div className="hp-admission-icon-wrapper">
                  <FaAddressCard className="hp-admission-icon" />
                </div>

                <div className="hp-admission-text-wrapper">
                  <h3>ADMISSION OPEN</h3>
                  <p>For All Classes From KG To IX</p>
                </div>
              </div>

              <div className="hp-admission-card-bottom">
                <span className="hp-admission-circle-btn">
                  <FaChevronDown />
                </span>
              </div>
            </button>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            className="hp-admission-card-wrapper"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <button
              ref={seniorCardRef}
              type="button"
              className="hp-admission-card"
              aria-expanded={activeAdmission === 'xi-xii'}
              aria-controls="homepage-admission-form"
              onClick={() => setActiveAdmission('xi-xii')}
            >
              <div className="hp-admission-card-content">
                <div className="hp-admission-icon-wrapper">
                  <FaUserGraduate className="hp-admission-icon" />
                </div>

                <div className="hp-admission-text-wrapper">
                  <h3>ADMISSION OPEN</h3>
                  <p>Class XI & XII</p>
                </div>
              </div>

              <div className="hp-admission-card-bottom">
                <span className="hp-admission-circle-btn">
                  <FaChevronDown />
                </span>
              </div>
            </button>
          </motion.div>

        </div>
      </div>

      {activeAdmission && (
        <section
          ref={admissionSectionRef}
          id="homepage-admission-form"
          className="hp-admission-section"
        >
          {activeAdmission === 'kg-to-x'
            ? <Admission onClose={closeAdmission} />
            : <SeniorAdmission onClose={closeAdmission} />}
        </section>
      )}
    </section>
  );
};

export default HomePage;