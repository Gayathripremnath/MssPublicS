import React, { useState, useRef } from 'react';
  import './Admission.css';
  import emailjs from '@emailjs/browser';

  const Admission = ({ onClose }) => {
    const [formData, setFormData] = useState({
      nameOfPupil: '',
      sex: '',
      aadharNumber: '',
      age: '',
      dob: '',
      placeOfBirth: '',
      state: '',
      nationality: '',
      standardSought: '',
      livingWith: '',
      religion: '',
      community: '',
      tcDetails: '',
      schoolType: '',
      mediumOfInstruction: '',
      motherTongue: '',
      // Father's Details
      fatherName: '',
      fatherOccupation: '',
      fatherQualification: '',
      fatherDesignation: '',
      fatherIncome: '',
      // Mother's Details
      motherName: '',
      motherOccupation: '',
      motherQualification: '',
      motherDesignation: '',
      motherIncome: '',
      // Addresses & Contact
      permanentAddress: '',
      permanentContact: '',
      localAddress: '',
      localContact: '',
      localGuardianName: '',
      localGuardianAddress: '',
      siblingsInInstitution: '',
      whetherInoculated: '',
    });

    const [isCaptchaChecked, setIsCaptchaChecked] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef(null);

    const handleInputChange = (e) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const [files, setFiles] = useState({
    birthCertificate: null,
    passportPhoto: null,
  });

    

    const handleFileChange = (e) => {
      const { name, files: uploadedFiles } = e.target;
      setFiles((prev) => ({ ...prev, [name]: uploadedFiles[0] }));
    };

    const handleSubmit = async (e) => {
      e.preventDefault();

      if (!isCaptchaChecked) {
        alert("Please verify captcha");
        return;
      }

      if (!files.birthCertificate || !files.passportPhoto) {
        alert("Please upload both required documents");
        return;
      }

      if (!formRef.current) return;

      setIsSubmitting(true);
      try {
      const formDataUpload = new FormData();
      formDataUpload.append('birthCertificate', files.birthCertificate);
      formDataUpload.append('passportPhoto', files.passportPhoto);

      const uploadRes = await fetch('https://msspublicschool.org/api/upload.php', {
        method: 'POST',
        body: formDataUpload,
      });
      const contentType = uploadRes.headers.get('content-type') || '';
      if (!uploadRes.ok || !contentType.includes('application/json')) {
        const text = await uploadRes.text();
        let message = `Upload endpoint failed (${uploadRes.status}): ${text.slice(0, 120)}`;
        if (contentType.includes('application/json')) {
          try {
            message = JSON.parse(text).message || message;
          } catch {
            // Fall back to the response text when the server sends invalid JSON.
          }
        }
        throw new Error(message);
      }
      const uploadData = await uploadRes.json();
      if (
        !uploadData.success ||
        typeof uploadData.urls?.birthCertificate !== 'string' ||
        typeof uploadData.urls?.passportPhoto !== 'string'
      ) {
        throw new Error(uploadData.message || 'Document upload failed');
      }

      const templateParams = {
        ...formData,
        birthCertificateUrl: new URL(uploadData.urls.birthCertificate, window.location.origin).href,
        passportPhotoUrl: new URL(uploadData.urls.passportPhoto, window.location.origin).href,
      };

      try {
        await emailjs.send(
          'service_p0k0zep',
          'template_3x4t0tg',
          templateParams,
          '0T28wW4vZ4bXYRdPk'
        );
      } catch (error) {
        console.error('EmailJS send failed', error);
        throw new Error('Documents uploaded, but the admission email could not be sent. Please try again.');
      }

        alert("Form sent successfully");
        formRef.current.reset();
        setFiles({ birthCertificate: null, passportPhoto: null });
        setFormData({
          nameOfPupil: '',
          sex: '',
          aadharNumber: '',
          age: '',
          dob: '',
          placeOfBirth: '',
          state: '',
          nationality: '',
          standardSought: '',
          livingWith: '',
          religion: '',
          community: '',
          tcDetails: '',
          schoolType: '',
          mediumOfInstruction: '',
          motherTongue: '',
          fatherName: '',
          fatherOccupation: '',
          fatherQualification: '',
          fatherDesignation: '',
          fatherIncome: '',
          motherName: '',
          motherOccupation: '',
          motherQualification: '',
          motherDesignation: '',
          motherIncome: '',
          permanentAddress: '',
          permanentContact: '',
          localAddress: '',
          localContact: '',
          localGuardianName: '',
          localGuardianAddress: '',
          siblingsInInstitution: '',
          whetherInoculated: '',
        });
        setIsCaptchaChecked(false);
      } catch (err) {
        console.error("FAILED", err);
        alert(err instanceof Error ? err.message : "Failed to send form");
      } finally {
        setIsSubmitting(false);
      }
    };

    return (
      <div className="admission-container">
        {onClose && (
          <button type="button" className="hp-admission-form-close" onClick={onClose}>
            Close
          </button>
        )}
        <div className="form-header">
          <div className="header-icon">
            {/* Document Layout SVG Icon */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
              <polyline points="10 9 9 9 8 9"></polyline>
            </svg>
          </div>
          <h1 className="form-title">Application Form for Admission</h1>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} className="admission-form">
          
          {/* SECTION 1: Personal Details */}
          <div className="form-grid">
            <div className="form-group">
              <label>Name of Pupil* <span className="sub-label">( In Block Letters )</span></label>
              <input type="text" name="nameOfPupil" placeholder="Name of Pupil" required onChange={handleInputChange} />
            </div>

            <div className="form-group">
              <label>Sex *</label>
              <select name="sex" required value={formData.sex} onChange={handleInputChange}>
                <option value="">-- Select --</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Aadhar Number *</label>
              <input type="text" name="aadharNumber" placeholder="Enter Aadhar Number" required onChange={handleInputChange} />
            </div>

            <div className="form-group">
              <label>Age *</label>
              <input type="number" name="age" placeholder="Enter Age" required onChange={handleInputChange} />
            </div>

            <div className="form-group">
              <label>Date of Birth *</label>
              <input type="date" name="dob" required onChange={handleInputChange} />
            </div>

            <div className="form-group">
              <label>Place of Birth *</label>
              <input type="text" name="placeOfBirth" placeholder="Place of Birth" required onChange={handleInputChange} />
            </div>

            <div className="form-group">
              <label>State *</label>
              <input type="text" name="state" placeholder="Enter State" required onChange={handleInputChange} />
            </div>

            <div className="form-group">
              <label>Nationality *</label>
              <input type="text" name="nationality" placeholder="Enter Nationality" required onChange={handleInputChange} />
            </div>
          </div>

          <div className="section-divider"></div>

          {/* SECTION 2: Academic Background */}
          <div className="form-grid">
            <div className="form-group">
              <label>Standard to which admission is sought *</label>
              <input type="text" name="standardSought" placeholder="Standard to which admission to sought" required onChange={handleInputChange} />
            </div>

            <div className="form-group">
              <label>Whether living with Parent / Guardian *</label>
              <input type="text" name="livingWith" placeholder="Whether living with Parent / Guardian" required onChange={handleInputChange} />
            </div>

            <div className="form-group">
              <label>Religion *</label>
              <input type="text" name="religion" placeholder="Enter Religion" required onChange={handleInputChange} />
            </div>

            <div className="form-group">
              <label>Community*</label>
              <input type="text" name="community" placeholder="Enter Community" required onChange={handleInputChange} />
            </div>

            <div className="form-group">
              <label>Number & Date of T.C from the School last attended by pupil *</label>
              <input type="text" name="tcDetails" placeholder="Number & Date of T.C from the School last attended by pupil" required onChange={handleInputChange} />
            </div>

            <div className="form-group">
              <label>Whether Private or Recognized*</label>
              <input type="text" name="schoolType" placeholder="Whether Private or Recognized" required onChange={handleInputChange} />
            </div>

            <div className="form-group">
              <label>Medium of Instruction*</label>
              <input type="text" name="mediumOfInstruction" placeholder="Medium of Instruction" required onChange={handleInputChange} />
            </div>
          </div>

          <div className="section-divider"></div>

          {/* SECTION 3: Mother Tongue & Parent Details */}
          <div className="form-group full-width">
            <label>Mother tongue *</label>
            <input type="text" name="motherTongue" placeholder="Enter Mother tongue" required onChange={handleInputChange} />
          </div>

          <div className="section-divider"></div>

          {/* Father's Info */}
          <div className="form-grid">
            <div className="form-group">
              <label>Name of Father*</label>
              <input type="text" name="fatherName" placeholder="Name of Father" required onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label>Occupation of Father*</label>
              <input type="text" name="fatherOccupation" placeholder="Occupation of Father" required onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label>Educational Qualification*</label>
              <input type="text" name="fatherQualification" placeholder="Educational Qualification" required onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label>Official Designation*</label>
              <input type="text" name="fatherDesignation" placeholder="Official Designation" required onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label>Annual income*</label>
              <input type="text" name="fatherIncome" placeholder="Annual income" required onChange={handleInputChange} />
            </div>
          </div>

          <div className="section-divider"></div>

          {/* Mother's Info */}
          <div className="form-grid">
            <div className="form-group">
              <label>Name of Mother*</label>
              <input type="text" name="motherName" placeholder="Name of Mother" required onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label>Occupation of Mother*</label>
              <input type="text" name="motherOccupation" placeholder="Occupation of Mother" required onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label>Educational Qualification*</label>
              <input type="text" name="motherQualification" placeholder="Educational Qualification" required onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label>Official Designation*</label>
              <input type="text" name="motherDesignation" placeholder="Official Designation" required onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label>Annual income*</label>
              <input type="text" name="motherIncome" placeholder="Annual income" required onChange={handleInputChange} />
            </div>
          </div>

          <div className="section-divider"></div>

          {/* Addresses & Logistics */}
          <div className="form-group full-width">
            <label>Permanent Address</label>
            <textarea name="permanentAddress" placeholder="paddress" rows="4" onChange={handleInputChange}></textarea>
          </div>

          <div className="form-group full-width">
            <label>Permanent Contact Number</label>
            <input type="text" name="permanentContact" placeholder="Permanent Contact Number" onChange={handleInputChange} />
          </div>

          <div className="section-divider"></div>

          <div className="form-group full-width">
            <label>Local Address</label>
            <textarea name="localAddress" placeholder="laddress" rows="4" onChange={handleInputChange}></textarea>
          </div>

          <div className="form-group full-width">
            <label>Local Contact Number</label>
            <input type="text" name="localContact" placeholder="Local Contact Number" onChange={handleInputChange} />
          </div>

          <div className="section-divider"></div>

          <div className="form-group full-width">
            <label>Local Guardian Name</label>
            <input type="text" name="localGuardianName" placeholder="Local Guadian Name" onChange={handleInputChange} />
          </div>

          <div className="form-group full-width">
            <label>Local Guardian Address</label>
            <textarea name="localGuardianAddress" placeholder="Local Guadian Address" rows="4" onChange={handleInputChange}></textarea>
          </div>

          <div className="section-divider"></div>

          <div className="form-group full-width">
            <label>List of Name of own brothers & sisters studying in this Institution and class</label>
            <input type="text" name="siblingsInInstitution" placeholder="List of Name of Own brothers & Sisiers studying in this Institution and class" onChange={handleInputChange} />
          </div>

          <div className="form-group full-width">
            <label>Whether Inoculated *</label>
            <input type="text" name="whetherInoculated" placeholder="Whether Inoculated" required onChange={handleInputChange} />
          </div>

          <div className="section-divider"></div>

          {/* SECTION 4: File Uploads */}
          <div className="file-upload-section">
            <div className="file-group">
              <label>Photo copy of Birth Certificate *</label>
              <input type="file" name="birthCertificate" required onChange={handleFileChange} />
            </div>

            <div className="file-group">
              <label>Passport Size Photo of Pupil *</label>
              <input type="file" name="passportPhoto" required onChange={handleFileChange} />
            </div>
          </div>

          {/* SECTION 5: CAPTCHA & Submission */}
          <div className="captcha-container">
            <div className="captcha-box">
              <div className="captcha-left">
                <input 
                  type="checkbox" 
                  id="recaptcha" 
                  checked={isCaptchaChecked} 
                  onChange={(e) => setIsCaptchaChecked(e.target.checked)} 
                />
                <label htmlFor="recaptcha">I'm not a robot</label>
              </div>
              <div className="captcha-right">
                <div className="recaptcha-logo"></div>
                <span className="captcha-text">reCAPTCHA</span>
              </div>
            </div>
          </div>

          <button type="submit" className="submit-btn" disabled={isSubmitting}>{isSubmitting ? 'Submitting...' : 'submit'}</button>

        </form>
      </div>
    );
  };

  export default Admission;