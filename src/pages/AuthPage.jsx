import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Mail, Lock, User, ArrowLeft } from 'lucide-react';
import './AuthPage.css';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate authentication/registration success
    if (isLogin) {
      navigate('/dashboard');
    } else {
      navigate('/pricing');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        
        <div className="auth-form-section">
          <Link to="/" className="back-link">
            <ArrowRight size={20} />
            العودة للرئيسية
          </Link>
          
          <div className="auth-header">
            <div className="navbar-logo" dir="ltr">
              Rentat<span>y</span>
              <div className="logo-dot"></div>
            </div>
            <h2>{isLogin ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}</h2>
            <p>
              {isLogin 
                ? 'مرحباً بعودتك! يرجى إدخال بياناتك للمتابعة.' 
                : 'ابدأ رحلتك معنا وجرب النظام مجاناً لمدة 7 أيام.'}
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="form-group">
                <label>الاسم الكامل</label>
                <div className="input-wrapper">
                  <User size={18} className="input-icon" />
                  <input type="text" placeholder="أدخل اسمك الكامل" required />
                </div>
              </div>
            )}
            
            <div className="form-group">
              <label>البريد الإلكتروني</label>
              <div className="input-wrapper">
                <Mail size={18} className="input-icon" />
                <input type="email" placeholder="name@example.com" required />
              </div>
            </div>
            
            <div className="form-group">
              <label>كلمة المرور</label>
              <div className="input-wrapper">
                <Lock size={18} className="input-icon" />
                <input type="password" placeholder="••••••••" required />
              </div>
            </div>

            <button type="submit" className="btn-primary auth-submit-btn">
              {isLogin ? 'دخول' : 'إنشاء حساب'}
              <ArrowLeft size={18} />
            </button>
          </form>

          <div className="auth-toggle">
            <p>
              {isLogin ? 'ليس لديك حساب؟ ' : 'لديك حساب بالفعل؟ '}
              <button className="toggle-btn" onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? 'سجل مجاناً' : 'تسجيل الدخول'}
              </button>
            </p>
          </div>
        </div>

        <div className="auth-illustration-section">
          <div className="illustration-content">
            <h3>إدارة أسهل، نمو أسرع</h3>
            <p>انضم إلى مئات الشركات التي تثق بـ Rentaty لإدارة عمليات التأجير باحترافية.</p>
          </div>
          <img src="/images/dashboard.png" alt="Dashboard" className="auth-image" />
        </div>

      </div>
    </div>
  );
};

export default AuthPage;
