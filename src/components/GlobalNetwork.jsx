import React from 'react';
import { Headset, ShoppingCart, Building2, MapPin, Globe2, Phone } from 'lucide-react';
import './GlobalNetwork.css';

const networkOffices = [
  {
    icon: <Headset size={28} />,
    title: 'الدعم الفني',
    subtitle: 'Technical Support',
    phones: ['00962799728904', '00962788898121']
  },
  {
    icon: <ShoppingCart size={28} />,
    title: 'المبيعات | Sales',
    subtitle: '',
    phones: ['00962796408607', '00962799994006']
  },
  {
    icon: <Building2 size={28} />,
    title: 'الرياض - السعودية',
    subtitle: '',
    phones: ['00966592122995']
  },
  {
    icon: <MapPin size={28} />,
    title: 'المكتب الإقليمي - دبي',
    subtitle: 'مدينة دبي للإنترنت (DIC)',
    phones: ['00971503457445']
  },
  {
    icon: <Globe2 size={28} />,
    title: 'المكتب العالمي - أمريكا',
    subtitle: 'نيوجيرسي - الولايات المتحدة الأمريكية',
    phones: ['0019737064989']
  }
];

const GlobalNetwork = () => {
  return (
    <section id="contact" className="global-network section">
      <div className="container">
        <h2 className="section-title">
          شبكة <span className="text-gradient">عالمية</span> لخدمتك
        </h2>
        <p className="section-subtitle">فروعنا وأرقامنا حول العالم</p>
        
        <div className="marquee-wrapper">
          <div className="network-grid marquee-content">
            {[...networkOffices, ...networkOffices].map((office, index) => (
              <div key={index} className="network-card">
                <div className="network-icon">
                  {office.icon}
                </div>
                <h3 className="network-title">{office.title}</h3>
                {office.subtitle && <p className="network-subtitle">{office.subtitle}</p>}
                
                <div className="network-phones">
                  {office.phones.map((phone, i) => (
                    <div key={i} className="phone-item">
                      <span dir="ltr">{phone}</span>
                      <Phone size={16} className="phone-icon" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlobalNetwork;
