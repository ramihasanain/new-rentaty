import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CalendarDays, 
  Users, 
  Receipt, 
  Settings, 
  Bell, 
  LogOut,
  Menu,
  X,
  Package,
  Calendar,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import './DashboardLayout.css';

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState('2 مايو 2026');
  const location = useLocation();

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const navItems = [
    { name: 'لوحة التحكم', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'المواد', path: '/dashboard/items', icon: <Package size={20} /> },
    { name: 'الحجوزات', path: '/dashboard/bookings', icon: <CalendarDays size={20} /> },
    { name: 'العملاء', path: '/dashboard/clients', icon: <Users size={20} /> },
    { name: 'الفواتير', path: '/dashboard/invoices', icon: <Receipt size={20} /> },
    { name: 'الإعدادات', path: '/dashboard/settings', icon: <Settings size={20} /> },
  ];

  return (
    <div className="dashboard-layout">
      {/* Overlay for mobile */}
      {isSidebarOpen && <div className="sidebar-overlay" onClick={toggleSidebar}></div>}

      {/* Sidebar */}
      <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="navbar-logo" dir="ltr">
            Rentat<span>y</span>
            <div className="logo-dot"></div>
          </div>
          <button className="close-sidebar-btn" onClick={toggleSidebar}>
            <X size={24} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <ul>
            {navItems.map((item, index) => (
              <li key={index}>
                <Link 
                  to={item.path} 
                  className={`sidebar-link ${location.pathname === item.path ? 'active' : ''}`}
                  onClick={() => setIsSidebarOpen(false)}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <Link to="/" className="sidebar-link text-danger">
            <LogOut size={20} />
            <span>تسجيل الخروج</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="main-wrapper">
        <header className="dashboard-header">
          <div className="header-left">
            <button className="menu-toggle-btn" onClick={toggleSidebar}>
              <Menu size={24} />
            </button>
            
            {location.pathname === '/dashboard' && (
              <>
                <h2 className="page-title">لوحة التحكم</h2>
                <div className="date-pill layout-date-pill">
                  <button className="pill-btn"><ChevronRight size={18} /></button>
                  <div className="pill-center">
                    <Calendar size={18} className="text-primary" />
                    <span>اليوم: {currentDate}</span>
                  </div>
                  <button className="pill-btn"><ChevronLeft size={18} /></button>
                </div>
              </>
            )}

            <div id="header-portal-target" className="header-portal-target"></div>
          </div>
          
          <div className="header-actions">
            <button className="notification-btn">
              <Bell size={20} />
              <span className="badge">3</span>
            </button>
            <div className="user-profile">
              <div className="avatar">أ.م</div>
              <div className="user-info">
                <span className="user-name">أحمد محمد</span>
                <span className="user-role">مدير النظام</span>
              </div>
            </div>
          </div>
        </header>

        <main className="dashboard-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
