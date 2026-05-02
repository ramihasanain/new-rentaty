import React from 'react';
import './Clients.css';

const clients = [
  { country: 'لبنان', icon: <img src="https://flagcdn.com/w80/lb.png" alt="Lebanon" width="40" style={{borderRadius: '50%', width: '40px', height: '40px', objectFit: 'cover'}} /> },
  { country: 'العراق', icon: <img src="https://flagcdn.com/w80/iq.png" alt="Iraq" width="40" style={{borderRadius: '50%', width: '40px', height: '40px', objectFit: 'cover'}} /> },
  { country: 'سلطنة عمان', icon: <img src="https://flagcdn.com/w80/om.png" alt="Oman" width="40" style={{borderRadius: '50%', width: '40px', height: '40px', objectFit: 'cover'}} /> },
  { country: 'القاهرة', icon: <img src="https://flagcdn.com/w80/eg.png" alt="Egypt" width="40" style={{borderRadius: '50%', width: '40px', height: '40px', objectFit: 'cover'}} /> },
  { country: 'عمان', icon: <img src="https://flagcdn.com/w80/jo.png" alt="Jordan" width="40" style={{borderRadius: '50%', width: '40px', height: '40px', objectFit: 'cover'}} /> },
  { country: 'الرياض', icon: <img src="https://flagcdn.com/w80/sa.png" alt="Saudi Arabia" width="40" style={{borderRadius: '50%', width: '40px', height: '40px', objectFit: 'cover'}} /> },
  { country: 'المكتب الإقليمي دبي', subtitle: 'مدينة دبي للإنترنت (DIC)', icon: <img src="https://flagcdn.com/w80/ae.png" alt="UAE" width="40" style={{borderRadius: '50%', width: '40px', height: '40px', objectFit: 'cover'}} /> },
  { country: 'المكتب العالمي أمريكا', subtitle: 'نيوجيرسي', icon: <img src="https://flagcdn.com/w80/us.png" alt="USA" width="40" style={{borderRadius: '50%', width: '40px', height: '40px', objectFit: 'cover'}} /> },
];

const Clients = () => {
  return (
    <section className="clients section">
      <div className="container">
        <h2 className="section-title">نخدم عملاءنا في عدة دول حول العالم</h2>
        <p className="section-subtitle">Serving clients across multiple countries worldwide</p>
        
        <div className="marquee-wrapper">
          <div className="clients-grid marquee-content">
            {[...clients, ...clients].map((client, index) => (
              <div key={index} className="client-card">
                <div className="client-icon">{client.icon}</div>
                <h3 className="client-country">{client.country}</h3>
                {client.subtitle && <p className="client-subtitle">{client.subtitle}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;
