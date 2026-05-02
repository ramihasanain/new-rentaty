import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import './CTABanner.css';

const CTABanner = () => {
  return (
    <section id="pricing" className="cta-banner section">
      <div className="container">
        <div className="cta-container">
          
          <div className="cta-image-wrapper">
            <img src="/images/crown.png" alt="Free Trial" className="cta-crown" />
            <div className="cta-badge">
              تجربة مجانية<br />لمدة 7 أيام
            </div>
          </div>

          <div className="cta-content">
            <h2 className="cta-title">ابدأ رحلتك مع Rentaty اليوم</h2>
            <p className="cta-description">جرب جميع المميزات مجاناً لمدة 7 أيام<br/>ثم اختر الخطة المناسبة لعملك</p>
          </div>

          <div className="cta-pricing-wrapper">
            <div className="cta-pricing">
              <div className="pricing-text">السعر بعد التجربة المجانية</div>
              <div className="pricing-amount">375</div>
              <div className="pricing-currency">دينار أردني<br/>سنوياً</div>
            </div>
            <div className="pricing-note">يشمل الدعم والتحديثات ✓</div>
            <Link to="/auth" className="btn-primary cta-btn">
              ابدأ تجربتك المجانية الآن
              <ArrowLeft size={18} />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CTABanner;
