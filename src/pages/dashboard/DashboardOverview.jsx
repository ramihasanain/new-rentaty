import React, { useState } from 'react';
import { 
  Package, 
  RefreshCcw, 
  Eye, 
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import './DashboardOverview.css';

const DashboardOverview = () => {
  const [visibleDeliveries, setVisibleDeliveries] = useState(3);
  const [visibleReturns, setVisibleReturns] = useState(3);
  const [visibleOperations, setVisibleOperations] = useState(3);
  const [visiblePayments, setVisiblePayments] = useState(3);

  // Mock Data
  const deliveries = [
    { id: '#RNT-1001', item: 'فستان زفاف ملكي', image: '/images/wedding.png', client: 'سارة أحمد', status: 'pending', time: '10:00 ص' },
    { id: '#RNT-1002', item: 'فستان سهرة أسود', image: '/images/black.png', client: 'نورة خالد', status: 'delivered', time: '09:15 ص' },
    { id: '#RNT-1003', item: 'فستان خطوبة أحمر', image: '/images/red.png', client: 'ريم عبدالله', status: 'pending', time: '01:30 م' },
    { id: '#RNT-1004', item: 'فستان زفاف مطرز', image: '/images/wedding.png', client: 'لمى يوسف', status: 'pending', time: '03:00 م' },
    { id: '#RNT-1005', item: 'بدلة رجالية سوداء', image: '/images/black.png', client: 'محمد علي', status: 'delivered', time: '04:15 م' },
  ];

  const returns = [
    { id: '#RNT-0985', item: 'فستان خطوبة أحمر', image: '/images/red.png', client: 'مها سعيد', status: 'returned', time: '11:00 ص' },
    { id: '#RNT-0980', item: 'فستان سهرة أسود', image: '/images/black.png', client: 'عبير محمد', status: 'late', time: 'أمس' },
    { id: '#RNT-0975', item: 'فستان زفاف كلاسيك', image: '/images/wedding.png', client: 'هدى عبدالله', status: 'returned', time: '02:00 م' },
    { id: '#RNT-0972', item: 'بدلة رسمية', image: '/images/black.png', client: 'فهد سعود', status: 'late', time: 'منذ يومين' },
  ];

  const operations = [
    { id: 1, item: 'فستان زفاف ملكي', image: '/images/wedding.png', client: 'سارة أحمد', bookDate: '20 أبريل 2026', delDate: '2 مايو 2026', retDate: '5 مايو 2026', status: 'pending_delivery', amount: '250 د.أ', remaining: '100 د.أ' },
    { id: 2, item: 'فستان سهرة أسود', image: '/images/black.png', client: 'نورة خالد', bookDate: '25 أبريل 2026', delDate: '2 مايو 2026', retDate: '3 مايو 2026', status: 'delivered', amount: '80 د.أ', remaining: '0 د.أ' },
    { id: 3, item: 'فستان خطوبة أحمر', image: '/images/red.png', client: 'مها سعيد', bookDate: '15 أبريل 2026', delDate: '30 أبريل 2026', retDate: '2 مايو 2026', status: 'returned', amount: '150 د.أ', remaining: '0 د.أ' },
    { id: 4, item: 'فستان سهرة أسود', image: '/images/black.png', client: 'عبير محمد', bookDate: '28 أبريل 2026', delDate: '29 أبريل 2026', retDate: '1 مايو 2026', status: 'late_return', amount: '90 د.أ', remaining: '20 د.أ' },
    { id: 5, item: 'بدلة عريس', image: '/images/black.png', client: 'سالم سعد', bookDate: '1 مايو 2026', delDate: '2 مايو 2026', retDate: '4 مايو 2026', status: 'pending_delivery', amount: '120 د.أ', remaining: '50 د.أ' },
  ];

  const payments = [
    { id: '#PAY-501', client: 'سارة أحمد', method: 'نقدي', amount: '150 د.أ', time: '10:05 ص' },
    { id: '#PAY-502', client: 'نورة خالد', method: 'بطاقة ائتمان', amount: '80 د.أ', time: '09:20 ص' },
    { id: '#PAY-503', client: 'سالم سعد', method: 'تحويل بنكي', amount: '70 د.أ', time: '11:45 ص' },
    { id: '#PAY-504', client: 'هدى عبدالله', method: 'نقدي', amount: '50 د.أ', time: '01:30 م' },
  ];

  const getStatusBadge = (status) => {
    switch(status) {
      case 'pending':
      case 'pending_delivery':
        return <span className="pill-badge warning"><Clock size={14} /> بانتظار التسليم</span>;
      case 'delivered':
        return <span className="pill-badge success"><CheckCircle2 size={14} /> تم التسليم</span>;
      case 'returned':
        return <span className="pill-badge success"><CheckCircle2 size={14} /> تم الإرجاع</span>;
      case 'late':
      case 'late_return':
        return <span className="pill-badge danger"><AlertCircle size={14} /> متأخرة</span>;
      default:
        return <span className="pill-badge">غير معروف</span>;
    }
  };

  return (
    <div className="dashboard-overview zero-scroll">
      
      <div className="dashboard-operational-layout">
        
        {/* Right Sidebar: Deliveries & Returns */}
        <div className="operational-sidebar">
          {/* Ticket-Style Deliveries */}
          <div className="section-wrapper">
            <div className="section-header">
              <h3>تسليمات اليوم <span className="header-badge">{deliveries.length}</span></h3>
            </div>
            <div className="ticket-list">
              {deliveries.slice(0, visibleDeliveries).map(item => (
                <div key={item.id} className={`ticket-card ${item.status === 'delivered' ? 'ticket-success' : 'ticket-warning'}`}>
                  <div className="ticket-main">
                    <img src={item.image} alt={item.item} className="ticket-img" />
                    <div className="ticket-info">
                      <h4>{item.item}</h4>
                      <p>{item.client} <span className="dot-sep">•</span> {item.time}</p>
                    </div>
                  </div>
                  
                  <div className="ticket-side">
                    {getStatusBadge(item.status)}
                    <div className="ticket-actions">
                      <button><Eye size={16} /></button>
                      <button><FileText size={16} /></button>
                    </div>
                  </div>
                </div>
              ))}
              {deliveries.length > visibleDeliveries && (
                <button className="btn-load-more" onClick={() => setVisibleDeliveries(prev => prev + 3)}>
                  تحميل المزيد
                </button>
              )}
            </div>
          </div>

          {/* Ticket-Style Returns */}
          <div className="section-wrapper mt-4">
            <div className="section-header">
              <h3>إرجاعات اليوم <span className="header-badge">{returns.length}</span></h3>
            </div>
            <div className="ticket-list">
              {returns.slice(0, visibleReturns).map(item => (
                <div key={item.id} className={`ticket-card ${item.status === 'returned' ? 'ticket-success' : 'ticket-danger'}`}>
                  <div className="ticket-main">
                    <img src={item.image} alt={item.item} className="ticket-img" />
                    <div className="ticket-info">
                      <h4>{item.item}</h4>
                      <p>{item.client} <span className="dot-sep">•</span> {item.time}</p>
                    </div>
                  </div>
                  
                  <div className="ticket-side">
                    {getStatusBadge(item.status)}
                    <div className="ticket-actions">
                      <button><Eye size={16} /></button>
                      <button><FileText size={16} /></button>
                    </div>
                  </div>
                </div>
              ))}
              {returns.length > visibleReturns && (
                <button className="btn-load-more" onClick={() => setVisibleReturns(prev => prev + 3)}>
                  تحميل المزيد
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Main Area: Operations & Payments */}
        <div className="operational-main">
          {/* Card-Row Operations Layout */}
          <div className="section-wrapper">
            <div className="section-header">
              <h3>العمليات اليوم</h3>
            </div>
            
            <div className="card-rows-container">
              <div className="card-row-header">
                <div className="col-item">المادة والعميل</div>
                <div className="col-dates">التواريخ</div>
                <div className="col-status">الحالة</div>
                <div className="col-finance">المالية</div>
                <div className="col-actions">الإجراءات</div>
              </div>
              
              {operations.slice(0, visibleOperations).map(op => (
                <div key={op.id} className="card-row-item">
                  <div className="col-item flex-info">
                    <img src={op.image} alt={op.item} className="row-img" />
                    <div>
                      <h4>{op.item}</h4>
                      <p>{op.client}</p>
                    </div>
                  </div>
                  
                  <div className="col-dates details-stack">
                    <div className="date-item"><span>ت. حجز:</span> {op.bookDate}</div>
                    <div className="date-item"><span>ت. تسليم:</span> {op.delDate}</div>
                  </div>
                  
                  <div className="col-status">
                    {getStatusBadge(op.status)}
                  </div>
                  
                  <div className="col-finance details-stack">
                    <div className="finance-item"><span>المبلغ:</span> <strong>{op.amount}</strong></div>
                    <div className="finance-item">
                      <span>المتبقي:</span> 
                      <strong className={op.remaining !== '0 د.أ' ? 'text-danger' : 'text-success'}>{op.remaining}</strong>
                    </div>
                  </div>
                  
                  <div className="col-actions row-actions">
                    <button className="icon-btn"><Eye size={16} /></button>
                    <button className="icon-btn"><FileText size={16} /></button>
                  </div>
                </div>
              ))}
              {operations.length > visibleOperations && (
                <div className="load-more-wrapper">
                  <button className="btn-load-more" onClick={() => setVisibleOperations(prev => prev + 3)}>
                    تحميل المزيد
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Card-Row Payments Layout */}
          <div className="section-wrapper mt-4">
            <div className="section-header flex-between">
              <h3>المدفوعات اليوم</h3>
              <div className="pill-badge success lg">المجموع: 280 د.أ</div>
            </div>
            
            <div className="card-rows-container">
              <div className="card-row-header payments-header">
                <div>رقم السند</div>
                <div>العميل</div>
                <div>طريقة الدفع</div>
                <div>الوقت</div>
                <div>المبلغ</div>
              </div>
              
              {payments.slice(0, visiblePayments).map(pay => (
                <div key={pay.id} className="card-row-item payments-row">
                  <div><span className="light-tag">{pay.id}</span></div>
                  <div><strong>{pay.client}</strong></div>
                  <div>{pay.method}</div>
                  <div className="text-muted">{pay.time}</div>
                  <div className="text-success text-xl"><strong>{pay.amount}</strong></div>
                </div>
              ))}
              {payments.length > visiblePayments && (
                <div className="load-more-wrapper">
                  <button className="btn-load-more" onClick={() => setVisiblePayments(prev => prev + 3)}>
                    تحميل المزيد
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default DashboardOverview;
