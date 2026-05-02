import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  ArrowRight,
  UploadCloud,
  CheckCircle2,
  X,
  Info,
  DollarSign
} from 'lucide-react';
import './ItemsPage.css';

const ItemsPage = () => {
  const [view, setView] = useState('list'); // 'list' or 'add'
  const [showFilters, setShowFilters] = useState(false);
  
  // Add Form State
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    isRentable: true,
    isSellable: false,
    quantity: 0,
    price: '',
    purchaseDate: '',
    codes: [],
    customInfo: [{ key: '', value: '' }]
  });

  const handleQuantityChange = (e) => {
    const qty = parseInt(e.target.value) || 0;
    const newCodes = Array.from({ length: qty }, (_, i) => `D27-00${i + 1}`);
    setFormData({ ...formData, quantity: qty, codes: newCodes });
  };

  const handleCodeChange = (index, value) => {
    const newCodes = [...formData.codes];
    newCodes[index] = value;
    setFormData({ ...formData, codes: newCodes });
  };

  const addCustomInfoField = () => {
    setFormData({
      ...formData,
      customInfo: [...formData.customInfo, { key: '', value: '' }]
    });
  };

  const updateCustomInfo = (index, field, value) => {
    const updated = [...formData.customInfo];
    updated[index][field] = value;
    setFormData({ ...formData, customInfo: updated });
  };

  const removeCustomInfoField = (index) => {
    const updated = formData.customInfo.filter((_, i) => i !== index);
    setFormData({ ...formData, customInfo: updated });
  };

  // Mock list data (Expanded for dense view)
  const itemsList = [
    { id: '1', name: 'فستان زفاف أبيض مطرز', category: 'فساتين زفاف', stock: 3, type: 'both', rentPrice: '150', rentDiscount: '10', salePrice: '800', saleDiscount: '50', image: '/images/wedding.png' },
    { id: '2', name: 'فستان سهرة أسود', category: 'فساتين سهرة', stock: 5, type: 'rent', rentPrice: '50', rentDiscount: '0', salePrice: '-', saleDiscount: '-', image: '/images/black.png' },
    { id: '3', name: 'فستان خطوبة أحمر', category: 'فساتين خطوبة', stock: 0, type: 'rent', rentPrice: '80', rentDiscount: '15', salePrice: '-', saleDiscount: '-', image: '/images/red.png' },
    { id: '4', name: 'بدلة رجالية رسمية', category: 'بدلات رجالية', stock: 12, type: 'sale', rentPrice: '-', rentDiscount: '-', salePrice: '120', saleDiscount: '0', image: '/images/black.png' },
    { id: '5', name: 'فستان زفاف دانتيل', category: 'فساتين زفاف', stock: 1, type: 'both', rentPrice: '200', rentDiscount: '25', salePrice: '1200', saleDiscount: '100', image: '/images/wedding.png' },
    { id: '6', name: 'فستان سهرة أخضر', category: 'فساتين سهرة', stock: 2, type: 'rent', rentPrice: '65', rentDiscount: '5', salePrice: '-', saleDiscount: '-', image: '/images/black.png' },
    { id: '7', name: 'طقم ولادي للمناسبات', category: 'أطفال', stock: 8, type: 'sale', rentPrice: '-', rentDiscount: '-', salePrice: '45', saleDiscount: '0', image: '/images/wedding.png' },
    { id: '8', name: 'فستان خطوبة ناعم', category: 'فساتين خطوبة', stock: 0, type: 'both', rentPrice: '90', rentDiscount: '0', salePrice: '450', saleDiscount: '50', image: '/images/red.png' },
    { id: '9', name: 'طرحة زفاف مطرزة', category: 'إكسسوارات', stock: 15, type: 'sale', rentPrice: '-', rentDiscount: '-', salePrice: '30', saleDiscount: '5', image: '/images/wedding.png' },
    { id: '10', name: 'فستان سهرة ذهبي', category: 'فساتين سهرة', stock: 4, type: 'both', rentPrice: '120', rentDiscount: '20', salePrice: '600', saleDiscount: '0', image: '/images/black.png' },
    { id: '11', name: 'تاج زفاف كريستال', category: 'إكسسوارات', stock: 7, type: 'rent', rentPrice: '25', rentDiscount: '0', salePrice: '-', saleDiscount: '-', image: '/images/wedding.png' },
    { id: '12', name: 'بدلة عريس بيضاء', category: 'بدلات رجالية', stock: 2, type: 'both', rentPrice: '100', rentDiscount: '10', salePrice: '300', saleDiscount: '0', image: '/images/black.png' },
  ];

  const [portalTarget, setPortalTarget] = useState(null);

  useEffect(() => {
    // Look for the portal target in the global layout
    const target = document.getElementById('header-portal-target');
    if (target) {
      setPortalTarget(target);
    }
  }, []);

  const getTypeLabel = (type) => {
    switch(type) {
      case 'rent': return <span className="type-badge rent">تأجير فقط</span>;
      case 'sale': return <span className="type-badge sale">بيع فقط</span>;
      case 'both': return <span className="type-badge both">تأجير وبيع</span>;
      default: return null;
    }
  };

  return (
    <div className="items-page">
      {view === 'list' ? (
        <div className="list-view-container">
          {portalTarget ? createPortal(
            <div className="global-portal-header">
              <div className="header-left-group">
                <h2 className="text-2xl font-black text-slate-900">إدارة المواد</h2>
                <button className="btn-primary btn-sm" onClick={() => setView('add')}>
                  <Plus size={18} />
                  إضافة مادة
                </button>
              </div>

              <div className="header-right-group">
                <div className="search-box compact">
                  <Search size={16} className="search-icon" />
                  <input type="text" placeholder="بحث سريع..." />
                </div>
                <button 
                  className={`btn-icon-filter ${showFilters ? 'active' : ''}`}
                  onClick={() => setShowFilters(!showFilters)}
                  title="تصفية متقدمة"
                >
                  <Filter size={18} />
                </button>
              </div>
            </div>,
            portalTarget
          ) : null}  
            {showFilters && (
              <div className="advanced-filters-panel">
                <div className="filter-group">
                  <span className="filter-label">التصنيف:</span>
                  <div className="filter-toggles">
                    <button className="filter-toggle active">الكل</button>
                    <button className="filter-toggle">تأجير</button>
                    <button className="filter-toggle">بيع</button>
                  </div>
                </div>

                <div className="filter-group">
                  <span className="filter-label">الفترة (من - إلى):</span>
                  <div className="date-range-filter">
                    <input type="date" className="custom-input date-input" />
                    <span className="date-sep">-</span>
                    <input type="date" className="custom-input date-input" />
                  </div>
                </div>

                <div className="filter-group">
                  <span className="filter-label">الفئة:</span>
                  <div className="custom-select-wrapper">
                    <select className="custom-select">
                      <option value="">جميع الفئات</option>
                      <option value="1">فساتين زفاف</option>
                      <option value="2">فساتين سهرة</option>
                      <option value="3">بدلات رجالية</option>
                    </select>
                  </div>
                </div>

                <div className="filter-group hide-out-stock">
                  <label className="checkbox-label">
                    <input type="checkbox" className="custom-checkbox" />
                    <span>إخفاء الغير متوفر</span>
                  </label>
                </div>
              </div>
            )}

          <div className="items-grid">
            {itemsList.map(item => (
              <div key={item.id} className={`item-card ${item.stock === 0 ? 'out-of-stock' : ''}`}>
                <div className="item-card-header">
                  <div className="item-card-img-placeholder">
                    <img src={item.image} alt={item.name} className="item-card-image" />
                    {item.stock === 0 && <div className="stock-overlay">نفدت</div>}
                  </div>
                  <div className="item-card-quick-info">
                    <div className="flex-between">
                      <div className="tags-row">
                        {getTypeLabel(item.type)}
                        <span className="item-category-tag">{item.category}</span>
                      </div>
                      <div className={`qty-badge ${item.stock === 0 ? 'danger' : 'success'}`}>
                        {item.stock} قطع
                      </div>
                    </div>
                    <h3 className="item-title">{item.name}</h3>
                  </div>
                </div>
                
                <div className="item-card-body">
                  <div className="pricing-grid">
                    <div className={`price-col ${item.type === 'sale' ? 'disabled' : ''}`}>
                      <span className="price-label">التأجير</span>
                      <div className="price-val">
                        {item.rentPrice !== '-' ? `${item.rentPrice} د.أ` : '-'}
                        {item.rentDiscount !== '0' && item.rentDiscount !== '-' && <span className="discount">حد الخصم {item.rentDiscount} د.أ</span>}
                      </div>
                    </div>
                    <div className="price-divider"></div>
                    <div className={`price-col ${item.type === 'rent' ? 'disabled' : ''}`}>
                      <span className="price-label">البيع</span>
                      <div className="price-val">
                        {item.salePrice !== '-' ? `${item.salePrice} د.أ` : '-'}
                        {item.saleDiscount !== '0' && item.saleDiscount !== '-' && <span className="discount">حد الخصم {item.saleDiscount} د.أ</span>}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="item-card-footer">
                  {item.stock === 0 ? (
                    <button className="btn-action unavailable" disabled>غير متاح حالياً</button>
                  ) : (
                    <>
                      {item.type !== 'sale' && <button className="btn-action rent-btn">تأجير الآن</button>}
                      {item.type !== 'rent' && <button className="btn-action sale-btn">بيع الآن</button>}
                    </>
                  )}
                  <button className="btn-icon-dots"><MoreVertical size={16}/></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="add-view">
          <div className="page-header-actions">
            <div>
              <button className="btn-back" onClick={() => setView('list')}>
                <ArrowRight size={20} />
                العودة للقائمة
              </button>
              <h2 className="text-2xl font-black text-slate-900 mt-2">إضافة مادة جديدة</h2>
              <p className="text-slate-500 mt-1">أدخل تفاصيل المادة الجديدة في الأقسام أدناه</p>
            </div>
            <div className="header-buttons">
              <button className="btn-outline" onClick={() => setView('list')}>إلغاء</button>
              <button className="btn-primary" onClick={() => setView('list')}>إضافة المادة</button>
            </div>
          </div>

          <div className="form-sections">
            {/* Step 1: Basic Info */}
            <div className="form-section premium-card">
              <div className="section-badge">1</div>
              <div className="section-content">
                <h3 className="section-title">المعلومات الأساسية</h3>
                
                <div className="form-grid">
                  <div className="form-group span-2">
                    <label>اسم المادة <span className="text-danger">*</span></label>
                    <input type="text" className="form-input" placeholder="مثال: فستان زفاف ملكي مطرز" />
                  </div>
                  
                  <div className="form-group span-1">
                    <label>الفئة <span className="text-danger">*</span></label>
                    <select className="form-input">
                      <option value="">اختر الفئة</option>
                      <option value="1">فساتين زفاف</option>
                      <option value="2">فساتين سهرة</option>
                      <option value="3">بدلات رجالية</option>
                    </select>
                  </div>

                  <div className="form-group span-3">
                    <label>الوصف</label>
                    <textarea className="form-input textarea" placeholder="وصف مفصل للمادة، نوع القماش، الماركة..."></textarea>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Availability */}
            <div className="form-section premium-card">
              <div className="section-badge">2</div>
              <div className="section-content">
                <h3 className="section-title">إعدادات التوفر</h3>
                <p className="section-desc">حدد كيف يمكن التعامل مع هذه المادة في النظام.</p>
                
                <div className="toggles-grid">
                  <label className="toggle-card">
                    <div className="toggle-info">
                      <h4>متاح للتأجير</h4>
                      <p>يمكن للعملاء استئجار هذه المادة لفترة محددة.</p>
                    </div>
                    <div className="custom-switch">
                      <input 
                        type="checkbox" 
                        checked={formData.isRentable} 
                        onChange={(e) => setFormData({...formData, isRentable: e.target.checked})}
                      />
                      <span className="slider"></span>
                    </div>
                  </label>

                  <label className="toggle-card">
                    <div className="toggle-info">
                      <h4>متاح للبيع</h4>
                      <p>يمكن للعملاء شراء هذه المادة وامتلاكها نهائياً.</p>
                    </div>
                    <div className="custom-switch">
                      <input 
                        type="checkbox" 
                        checked={formData.isSellable} 
                        onChange={(e) => setFormData({...formData, isSellable: e.target.checked})}
                      />
                      <span className="slider"></span>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Step 3: Price & Inventory */}
            <div className="form-section premium-card">
              <div className="section-badge">3</div>
              <div className="section-content">
                <h3 className="section-title">السعر والمخزون</h3>
                
                <div className="form-grid">
                  <div className="form-group">
                    <label>الكمية المتوفرة <span className="text-danger">*</span></label>
                    <input 
                      type="number" 
                      className="form-input text-xl" 
                      min="0" 
                      value={formData.quantity}
                      onChange={handleQuantityChange}
                    />
                    <small className="help-text text-primary">سيتم إنشاء كود فريد لكل قطعة تلقائياً في القسم التالي.</small>
                  </div>

                  <div className="form-group">
                    <label>سعر الشراء (د.أ)</label>
                    <div className="input-with-icon">
                      <input type="number" className="form-input" placeholder="0.00" />
                      <DollarSign className="input-icon" size={18} />
                    </div>
                    <small className="help-text">السعر الذي تم شراء المادة به من المورد</small>
                  </div>

                  <div className="form-group">
                    <label>تاريخ الشراء</label>
                    <input type="date" className="form-input" />
                    <small className="help-text">تاريخ الشراء لأغراض الجرد والحسابات</small>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 4: Auto-generated Codes */}
            <div className="form-section premium-card">
              <div className="section-badge">4</div>
              <div className="section-content">
                <h3 className="section-title">أكواد المواد (الباركود)</h3>
                
                {formData.quantity > 0 ? (
                  <>
                    <div className="info-box">
                      <Info size={20} className="text-primary" />
                      <div>
                        <strong>ملاحظة:</strong> تم إنشاء الأكواد تلقائياً بناءً على الكمية التي أدخلتها. يمكنك تعديلها لتتطابق مع المقاسات أو الألوان (مثال: D27-Red-M).
                      </div>
                    </div>
                    
                    <div className="codes-grid">
                      {formData.codes.map((code, index) => (
                        <div key={index} className="code-input-wrapper">
                          <span className="code-number">{index + 1}</span>
                          <input 
                            type="text" 
                            className="form-input font-mono" 
                            value={code} 
                            onChange={(e) => handleCodeChange(index, e.target.value)}
                          />
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="empty-state-small">
                    أدخل الكمية المتوفرة في القسم السابق لإنشاء أكواد المواد تلقائياً.
                  </div>
                )}
              </div>
            </div>

            {/* Step 5: Dynamic Key-Value Info */}
            <div className="form-section premium-card">
              <div className="section-badge">5</div>
              <div className="section-content">
                <h3 className="section-title">معلومات إضافية (اختياري)</h3>
                <p className="section-desc">أضف أي تفاصيل أخرى ترغب بظهورها للعميل أو للبحث (مثل: اللون، المقاس، الماركة).</p>
                
                <div className="dynamic-list">
                  {formData.customInfo.map((info, index) => (
                    <div key={index} className="dynamic-row">
                      <div className="form-group mb-0">
                        <input 
                          type="text" 
                          className="form-input" 
                          placeholder="المفتاح (مثال: اللون)" 
                          value={info.key}
                          onChange={(e) => updateCustomInfo(index, 'key', e.target.value)}
                        />
                      </div>
                      <div className="form-group mb-0">
                        <input 
                          type="text" 
                          className="form-input" 
                          placeholder="القيمة (مثال: أزرق ملكي)" 
                          value={info.value}
                          onChange={(e) => updateCustomInfo(index, 'value', e.target.value)}
                        />
                      </div>
                      <button 
                        className="btn-icon-danger" 
                        onClick={() => removeCustomInfoField(index)}
                        disabled={formData.customInfo.length === 1 && !info.key && !info.value}
                      >
                        <X size={20} />
                      </button>
                    </div>
                  ))}
                  
                  <button className="btn-add-row" onClick={addCustomInfoField}>
                    <Plus size={16} /> إضافة حقل آخر
                  </button>
                </div>
              </div>
            </div>

            {/* Step 6: Image Upload */}
            <div className="form-section premium-card">
              <div className="section-badge">6</div>
              <div className="section-content">
                <h3 className="section-title">صور المادة</h3>
                
                <div className="upload-area">
                  <div className="upload-icon-circle">
                    <UploadCloud size={32} />
                  </div>
                  <h4>اسحب وأفلت الصور هنا</h4>
                  <p>أو انقر لاختيار ملف من جهازك (PNG, JPG بحد أقصى 5MB)</p>
                  <button className="btn-outline mt-4">استعراض الملفات</button>
                </div>
              </div>
            </div>
            
            <div className="form-footer-actions">
              <button className="btn-outline lg" onClick={() => setView('list')}>إلغاء</button>
              <button className="btn-primary lg" onClick={() => setView('list')}>
                <CheckCircle2 size={20} />
                حفظ وإضافة المادة
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default ItemsPage;
