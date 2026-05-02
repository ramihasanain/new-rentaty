import React from 'react';
import { Mail, MapPin, Heart } from 'lucide-react';
import './Footer.css';

const FacebookIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>;
const InstagramIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;
const LinkedinIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>;
const YoutubeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>;

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        
        <div className="footer-brand">
          <div className="footer-logo" dir="ltr">
            Rentat<span>y</span>
            <div className="logo-dot"></div>
          </div>
          <p className="footer-description">
            نظام إدارة عمليات التأجير
            <br />
            حلول ذكية لإدارة أعمالك باحتراف وموثوقية
          </p>
          <div className="social-icons">
            <a href="#" className="social-icon"><FacebookIcon /></a>
            <a href="#" className="social-icon"><InstagramIcon /></a>
            <a href="#" className="social-icon"><LinkedinIcon /></a>
            <a href="#" className="social-icon"><YoutubeIcon /></a>
          </div>
        </div>

        <div className="footer-links">
          <h4 className="footer-heading">روابط سريعة</h4>
          <ul>
            <li><a href="#">الرئيسية</a></li>
            <li><a href="#">المميزات</a></li>
            <li><a href="#">الأسعار</a></li>
            <li><a href="#">عن النظام</a></li>
            <li><a href="#">تواصل معنا</a></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4 className="footer-heading">الموارد</h4>
          <ul>
            <li><a href="#">الأسئلة الشائعة</a></li>
            <li><a href="#">الدعم الفني</a></li>
            <li><a href="#">سياسة الخصوصية</a></li>
            <li><a href="#">الشروط والأحكام</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4 className="footer-heading">تواصل معنا</h4>
          <div className="contact-item">
            <Mail size={18} />
            <span dir="ltr">info@rentaty.com</span>
          </div>
          <div className="contact-item">
            <Mail size={18} />
            <span dir="ltr">support@rentaty.com</span>
          </div>
          <div className="contact-item">
            <MapPin size={18} />
            <span>عمان - الأردن</span>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <div className="container bottom-container">
          <p>© جميع الحقوق محفوظة Rentaty 2024</p>
          <p className="made-with-love">
            نخدم عملاءنا حول العالم باحترافية وجودة عالية <Heart size={14} className="heart-icon" />
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
