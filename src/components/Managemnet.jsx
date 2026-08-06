import React from 'react';
import { 
  Users, 
  ShieldAlert, 
  HeartPulse, 
  Scale, 
  FileText, 
  Phone, 
  User, 
  Briefcase 
} from 'lucide-react';
import './Management.css';

const Management = () => {
  // Managing Committee Data
 const smcMembers = [
  { sl: "01", name: "P O Hashim", relation: "Ahamed Koya Hajee", role: "Chairman", offPhone: "0495 2374584", resPhone: "9846090799" },
  { sl: "02", name: "A P Kunhamu", relation: "Hussain", role: "Secretary", offPhone: "0495 2731948", resPhone: "" },
  { sl: "03", name: "Shahila K T", relation: "Abdul Najeeb", role: "Member (Teacher Of The School)", offPhone: "", resPhone: "9539036636" },
  { sl: "04", name: "Suja C", relation: "Suresh S", role: "Member (Teacher Of The School)", offPhone: "", resPhone: "9446432174" },
  { sl: "05", name: "Anwer Sadath", relation: "Fathima", role: "Parent Member", offPhone: "", resPhone: "9895972364" },
  { sl: "06", name: "Prajeesh", relation: "Swapna", role: "Parent Member", offPhone: "", resPhone: "9048206164" },
  { sl: "07", name: "Jyotheeshan M", relation: "...", role: "Vedavyasa Vidyalayam, Malaparamba, Kozhikode", offPhone: "", resPhone: "8086745088" },
  { sl: "08", name: "Naeem P", relation: "...", role: "Member (Teacher Of Other School, Nominated)", offPhone: "0495 2390111", resPhone: "" },
  { sl: "09", name: "A P Vinod Kumar", relation: "...", role: "Principal PM Shri Kendriya Vidyalaya No.1 (To Be Nominated By Board)", offPhone: "", resPhone: "8848818171" },
  { sl: "10", name: "Vijayraj M", relation: "...", role: "Principal PM Shri Kendriya Vidyalaya No.2 (To Be Nominated By Board)", offPhone: "0495 2744200", resPhone: "" },
  { sl: "11", name: "Niyas Pulikkalath", relation: "Hussain Haji", role: "Member", offPhone: "", resPhone: "9447778402" },
  { sl: "12", name: "Er. P Mammedkoya", relation: "Kunhahammed", role: "Member", offPhone: "", resPhone: "9847002319" },
  { sl: "13", name: "N K Mohammed Ali", relation: "Kunhi Pari A V", role: "Member", offPhone: "", resPhone: "9847006869" },
  { sl: "14", name: "Adv. P M Mohammed Rasly", relation: "Meerannan", role: "Member", offPhone: "", resPhone: "9847001953" },
  { sl: "15", name: "Sannaf Palakkandy", relation: "Palakkandy Mohammed Koya", role: "Member", offPhone: "", resPhone: "9846158050" },
  { sl: "16", name: "C V Musthafa", relation: "Kunhammed Koya Haji", role: "Member", offPhone: "", resPhone: "9847298684" },
  { sl: "17", name: "P O Basheer", relation: "Ahammed Koya Haji", role: "Member", offPhone: "", resPhone: "9349129371" },
  { sl: "18", name: "F R Khaleel", relation: "M Alikoya", role: "Member", offPhone: "", resPhone: "8089024982" },
];
  return (
    <div className="mgmt-page-container">
      {/* Top Banner */}
      <div className="mgmt-hero-banner">
        <div className="mgmt-hero-overlay">
          <h1 className="mgmt-hero-title">Governance & Welfare</h1>
          <div className="mgmt-hero-underline"></div>
         
        </div>
      </div>

      <div className="mgmt-content-wrapper">
        
        {/* SECTION 1: HEALTH & WELFARE CARDS */}
        <div className="mgmt-grid-twocol">
          <div className="welfare-card-box">
            <div className="welfare-icon-title">
              <HeartPulse className="welfare-icon text-maroon" />
              <h2>Health & Medical Check-up</h2>
            </div>
            <p className="welfare-text">
              We are conducting Medical Check-up to all students in every 3 Months. First aid and pharmacy medical care are provided to students in school time as and when required.
            </p>
          </div>

          <div className="welfare-card-box">
            <div className="welfare-icon-title">
              <Users className="welfare-icon text-maroon" />
              <h2>Counselling Services</h2>
            </div>
            <p className="welfare-text">
              Services of a qualified student's counselor are available in the campus. The counselor visits the campus periodically and gives proper guidance to students in need.
            </p>
          </div>
        </div>


        {/* SECTION 3: SMC MANAGEMENT TABLE */}
        <div className="smc-table-section">
          <div className="section-heading-block">
            <FileText className="heading-icon" />
            <h2>School Managing Committee Member Details</h2>
            <p>The School Managing Committee consists of the following active members.</p>
          </div>

          <div className="smc-table-responsive">
            <table className="smc-custom-table">
              <thead>
                <tr>
                  <th width="8%">Sl.No.</th>
                  <th width="25%">Name</th>
                  <th width="25%">Father/Spouse</th>
                  <th width="24%">Designation in SMC</th>
                  <th width="18%">Phone (Off / Res)</th>
                </tr>
              </thead>
              <tbody>
                {smcMembers.map((member, idx) => (
                  <tr key={idx}>
                    <td className="text-center font-bold text-muted">{member.sl}</td>
                    <td className="font-semibold text-dark">{member.name}</td>
                    <td>{member.relation}</td>
                    <td>
                      <span className={`role-tag ${member.role.toLowerCase().includes('chairman') ? 'tag-gold' : member.role.toLowerCase().includes('secretary') ? 'tag-silver' : ''}`}>
                        {member.role}
                      </span>
                    </td>
                    <td className="phone-cells">
                      {member.offPhone && (
                        <div className="phone-item">
                          <Briefcase size={13} className="inline-icon" /> {member.offPhone}
                        </div>
                      )}
                      {member.resPhone && (
                        <div className="phone-item">
                          <Phone size={13} className="inline-icon" /> {member.resPhone}
                        </div>
                      )}
                      {!member.offPhone && !member.resPhone && <span className="text-muted">—</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Management;