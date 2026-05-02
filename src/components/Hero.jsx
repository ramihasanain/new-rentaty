import React from 'react';
import { ArrowLeft, PlayCircle, ShieldCheck, CheckCircle2, MonitorSmartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            نظام <span className="text-gradient">ذكي</span> لإدارة عمليات التأجير باحتراف عالمي
          </h1>
          <p className="hero-description">
            حل متكامل لإدارة الحجوزات، التسليم والاسترجاع، متابعة العملاء، وتحقيق أعلى كفاءة تشغيلية
          </p>
          <p className="hero-subtitle-en">Smart Rental Operations Management System</p>
          
          <div className="hero-actions">
            <Link to="/auth" className="btn-primary hero-btn">
              ابدأ الآن مجاناً
              <ArrowLeft size={20} />
            </Link>
            <button className="btn-outline hero-btn-outline">
              <PlayCircle size={20} className="icon-purple" />
              مشاهدة العرض
            </button>
          </div>

          <div className="hero-badges">
            <div className="badge">
              <ShieldCheck size={20} className="icon-purple" />
              <span>آمن 100%</span>
            </div>
            <div className="badge">
              <CheckCircle2 size={20} className="icon-purple" />
              <span>سهل الاستخدام</span>
            </div>
            <div className="badge">
              <MonitorSmartphone size={20} className="icon-purple" />
              <span>يدعم جميع الأجهزة</span>
            </div>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <img src="/images/dashboard.png" alt="Rentaty Dashboard" className="hero-image" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
