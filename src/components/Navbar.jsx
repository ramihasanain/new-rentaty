import React from 'react';
import { Globe, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <div className="navbar-logo" dir="ltr">
          Rentat<span>y</span>
          <div className="logo-dot"></div>
        </div>
        
        <ul className="navbar-links">
          <li><a href="#home" className="active">الرئيسية</a></li>
          <li><a href="#features">المميزات</a></li>
          <li><a href="#pricing">الأسعار</a></li>
          <li><a href="#about">عن النظام</a></li>
          <li><a href="#contact">تواصل معنا</a></li>
        </ul>

        <div className="navbar-actions">
          <div className="language-switch">
            <Globe size={18} />
            <span>EN</span>
          </div>
          <Link to="/auth" className="btn-primary navbar-btn">
            ابدأ الآن
            <ArrowLeft size={18} />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
