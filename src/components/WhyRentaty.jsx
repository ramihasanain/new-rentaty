import React from 'react';
import { Shirt, MonitorSmartphone, Cloud, HeadphonesIcon, Award } from 'lucide-react';
import './WhyRentaty.css';

const reasons = [
  {
    icon: <Shirt size={24} />,
    title: 'مصمم خصيصاً لقطاع تأجير الفساتين والمنتجات',
    description: 'نظام متخصص يلبي احتياجاتك الفعلية'
  },
  {
    icon: <MonitorSmartphone size={24} />,
    title: 'يعمل من أي جهاز',
    description: 'الوصول إلى نظامك من الكمبيوتر أو الجوال في أي وقت'
  },
  {
    icon: <Cloud size={24} />,
    title: 'نظام كلاود آمن 100%',
    description: 'بياناتك محمية بأعلى معايير الأمان العالمية'
  },
  {
    icon: <HeadphonesIcon size={24} />,
    title: 'دعم فني سريع',
    description: 'فريق دعم متخصص متاح لمساعدتك دائماً'
  },
  {
    icon: <Award size={24} />,
    title: 'خبرة حقيقية من السوق',
    description: 'نفهم احتياجاتك لأننا عملنا في نفس المجال'
  }
];

const WhyRentaty = () => {
  return (
    <section id="about" className="why-rentaty section">
      <div className="container why-rentaty-container">
        
        <div className="why-rentaty-image">
          <div className="blob-bg"></div>
          <img src="/images/devices.png" alt="Rentaty on multiple devices" className="devices-mockup" />
        </div>

        <div className="why-rentaty-content">
          <h2 className="section-title text-right">
            لماذا <span className="text-gradient">Rentaty</span>؟
          </h2>
          
          <div className="reasons-list">
            {reasons.map((reason, index) => (
              <div key={index} className="reason-item">
                <div className="reason-icon">
                  {reason.icon}
                </div>
                <div className="reason-text">
                  <h4 className="reason-title">{reason.title}</h4>
                  <p className="reason-description">{reason.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyRentaty;
