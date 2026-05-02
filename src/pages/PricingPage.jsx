import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Crown, Zap } from 'lucide-react';
import './PricingPage.css';

const PricingPage = () => {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState(null);

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan);
    // Simulate moving to dashboard after selection
    setTimeout(() => {
      alert(`تم الاشتراك بنجاح في خطة: ${plan === 'trial' ? 'التجربة المجانية' : 'الاشتراك السنوي'}`);
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div className="pricing-page">
      <div className="pricing-header">
        <Link to="/" className="navbar-logo" dir="ltr">
          Rentat<span>y</span>
          <div className="logo-dot"></div>
        </Link>
        <Link to="/" className="btn-outline">العودة للرئيسية</Link>
      </div>

      <div className="container pricing-container">
        <div className="pricing-intro">
          <h2>اختر الخطة المناسبة لعملك</h2>
          <p>أنت على بعد خطوة واحدة من إدارة أعمالك باحترافية وسهولة.</p>
        </div>

        <div className="pricing-cards">
          
          <div className={`pricing-card ${selectedPlan === 'trial' ? 'selected' : ''}`}>
            <div className="card-header">
              <div className="plan-icon"><Zap size={24} /></div>
              <h3>التجربة المجانية</h3>
              <p>جرب جميع المميزات مجاناً</p>
            </div>
            
            <div className="plan-price">
              <span className="amount">7</span>
              <span className="currency">أيام</span>
            </div>
            
            <ul className="plan-features">
              <li><Check size={18} className="check-icon" /> وصول كامل لجميع المميزات</li>
              <li><Check size={18} className="check-icon" /> إضافة عدد غير محدود من العملاء</li>
              <li><Check size={18} className="check-icon" /> دعم فني خلال فترة التجربة</li>
              <li><Check size={18} className="check-icon" /> لا يتطلب بطاقة ائتمانية</li>
            </ul>

            <button 
              className={`btn-primary plan-btn ${selectedPlan === 'trial' ? 'loading' : ''}`}
              onClick={() => handleSelectPlan('trial')}
              disabled={selectedPlan !== null}
            >
              {selectedPlan === 'trial' ? 'جاري التحويل...' : 'ابدأ تجربتك المجانية'}
            </button>
          </div>

          <div className={`pricing-card premium ${selectedPlan === 'annual' ? 'selected' : ''}`}>
            <div className="popular-badge">الأكثر اختياراً</div>
            <div className="card-header">
              <div className="plan-icon"><Crown size={24} /></div>
              <h3>الاشتراك السنوي</h3>
              <p>الخيار الأفضل للشركات المستقرة</p>
            </div>
            
            <div className="plan-price">
              <span className="amount">375</span>
              <span className="currency">دينار أردني<br/>سنوياً</span>
            </div>
            
            <ul className="plan-features">
              <li><Check size={18} className="check-icon" /> جميع مميزات التجربة المجانية</li>
              <li><Check size={18} className="check-icon" /> تحديثات النظام المستمرة مجاناً</li>
              <li><Check size={18} className="check-icon" /> دعم فني ذو أولوية عالية</li>
              <li><Check size={18} className="check-icon" /> نسخة احتياطية يومية للبيانات</li>
            </ul>

            <button 
              className={`btn-primary plan-btn ${selectedPlan === 'annual' ? 'loading' : ''}`}
              onClick={() => handleSelectPlan('annual')}
              disabled={selectedPlan !== null}
            >
              {selectedPlan === 'annual' ? 'جاري التحويل...' : 'اشترك الآن'}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PricingPage;
