import React from 'react';
import { BarChart3, Users, BellRing, ArrowRightLeft, CalendarCheck } from 'lucide-react';
import './Features.css';

const features = [
  {
    icon: <BarChart3 size={32} />,
    title: 'تقارير وتحليلات',
    description: 'تقارير مالية وتشغيلية دقيقة لاتخاذ قرارات أفضل'
  },
  {
    icon: <Users size={32} />,
    title: 'إدارة العملاء',
    description: 'قاعدة بيانات متكاملة وتاريخ تعاملات شامل'
  },
  {
    icon: <BellRing size={32} />,
    title: 'تنبيهات ذكية',
    description: 'إشعارات فورية للطلبات المتأخرة والتنبيهات المهمة'
  },
  {
    icon: <ArrowRightLeft size={32} />,
    title: 'التسليم والاسترجاع',
    description: 'تتبع يومي دقيق لعمليات التسليم والاسترجاع'
  },
  {
    icon: <CalendarCheck size={32} />,
    title: 'إدارة الحجوزات',
    description: 'إدارة كاملة للحجوزات والتوفر بسهولة واحترافية'
  }
];

const Features = () => {
  return (
    <section id="features" className="features section">
      <div className="container">
        <h2 className="section-title">
          <span className="text-gradient">مميزات متكاملة</span> لإدارة أعمالك
        </h2>
        <p className="section-subtitle">كل ما تحتاجه في نظام واحد</p>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon-wrapper">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
