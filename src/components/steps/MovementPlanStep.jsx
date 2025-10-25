import React, { useState, useMemo, useEffect } from 'react';

const MovementPlanStep = ({ data, onDataChange }) => {
  // التأكد من أن data موجود وله البنية الصحيحة
  const safeData = data || {};
  
  const [movements, setMovements] = useState(() => {
    const initialMovements = safeData.movements;
    if (Array.isArray(initialMovements)) {
      return initialMovements;
    }
    return [];
  });
  
  const [showAddMovement, setShowAddMovement] = useState(false);
  const [showPackageSelector, setShowPackageSelector] = useState(false);
  const [showMovementTypesModal, setShowMovementTypesModal] = useState(false);
  const [selectedMovementType, setSelectedMovementType] = useState(null);

  // بيانات الفنادق المستوردة من الإعدادات الأساسية
  const importedHotels = useMemo(() => [
    // فنادق مكة المكرمة
    { id: 1, name: 'فندق الحرم الشريف', city: 'مكة المكرمة', rating: 5, type: 'فاخر' },
    { id: 2, name: 'فندق أبراج البيت', city: 'مكة المكرمة', rating: 5, type: 'فاخر' },
    { id: 3, name: 'فندق هيلتون مكة', city: 'مكة المكرمة', rating: 4, type: 'متوسط' },
    { id: 4, name: 'فندق موفنبيك مكة', city: 'مكة المكرمة', rating: 4, type: 'متوسط' },
    { id: 5, name: 'فندق الصفوة رويال أوركيد', city: 'مكة المكرمة', rating: 3, type: 'اقتصادي' },
    
    // فنادق المدينة المنورة
    { id: 6, name: 'فندق دار الإيمان', city: 'المدينة المنورة', rating: 5, type: 'فاخر' },
    { id: 7, name: 'فندق الطيبة', city: 'المدينة المنورة', rating: 4, type: 'متوسط' },
    { id: 8, name: 'فندق المدينة هيلتون', city: 'المدينة المنورة', rating: 4, type: 'متوسط' },
    { id: 9, name: 'فندق أنوار المدينة', city: 'المدينة المنورة', rating: 3, type: 'اقتصادي' },
    
    // فنادق جدة
    { id: 10, name: 'فندق جدة هيلتون', city: 'جدة', rating: 5, type: 'فاخر' },
    { id: 11, name: 'فندق الكورنيش', city: 'جدة', rating: 4, type: 'متوسط' },
    { id: 12, name: 'فندق البحر الأحمر', city: 'جدة', rating: 3, type: 'اقتصادي' }
  ], []);

  // بيانات شركات النقل المستوردة من الإعدادات الأساسية
  const importedTransportCompanies = useMemo(() => [
    { id: 1, name: 'شركة النقل الذهبي', type: 'حافلات فاخرة', capacity: 50, rating: 5 },
    { id: 2, name: 'شركة الحرمين للنقل', type: 'حافلات متوسطة', capacity: 35, rating: 4 },
    { id: 3, name: 'شركة المدينة للنقل', type: 'حافلات اقتصادية', capacity: 45, rating: 4 },
    { id: 4, name: 'شركة الأمان للنقل', type: 'سيارات خاصة', capacity: 7, rating: 5 },
    { id: 5, name: 'شركة السلام للنقل', type: 'حافلات صغيرة', capacity: 25, rating: 3 },
    { id: 6, name: 'شركة الرحمة للنقل', type: 'حافلات كبيرة', capacity: 55, rating: 4 },
    { id: 7, name: 'شركة الفجر للنقل', type: 'مركبات متنوعة', capacity: 40, rating: 4 }
  ], []);

  // دالة لاستخراج المدينة من مسار التحرك
  const extractDestinationCity = (movementType) => {
    if (!movementType) return null;
    
    const path = movementType.movementPath;
    if (!path) return null;
    
    // للوصول والانتقال بين المدن، المدينة هي الوجهة (to)
    if (movementType.movementCategory === 'وصول' || movementType.movementCategory === 'بين المدن') {
      if (path.to.includes('مكة')) return 'مكة المكرمة';
      if (path.to.includes('المدينة')) return 'المدينة المنورة';
      if (path.to.includes('جدة')) return 'جدة';
    }
    
    // للجولات السياحية، المدينة هي نقطة البداية (from)
    if (movementType.movementCategory === 'جولة سياحية') {
      if (path.from.includes('مكة')) return 'مكة المكرمة';
      if (path.from.includes('المدينة')) return 'المدينة المنورة';
      if (path.from.includes('جدة')) return 'جدة';
    }
    
    return null;
  };

  // دالة لاستخراج مدينة المغادرة من مسار التحرك
  const extractDepartureCity = (movementType) => {
    if (!movementType) return null;
    
    const path = movementType.movementPath;
    if (!path) return null;
    
    // للمغادرة والانتقال بين المدن، مدينة المغادرة هي نقطة البداية (from)
    if (movementType.movementCategory === 'مغادرة' || movementType.movementCategory === 'بين المدن') {
      if (path.from.includes('مكة')) return 'مكة المكرمة';
      if (path.from.includes('المدينة')) return 'المدينة المنورة';
      if (path.from.includes('جدة')) return 'جدة';
    }
    
    return null;
  };

  // دالة للحصول على الفنادق المناسبة للمدينة
  const getHotelsForCity = (city) => {
    if (!city) return [];
    return importedHotels.filter(hotel => hotel.city === city);
  };

  // بيانات أنواع التحركات المستوردة من الإعدادات الأساسية
  const importedMovementTypes = useMemo(() => [
    {
      id: 1,
      movementName: 'وصول من مطار الملك عبدالعزيز إلى مكة المكرمة',
      movementCategory: 'وصول',
      movementPattern: 'من منفذ إلى مدينة',
      movementPath: {
        from: 'مطار الملك عبدالعزيز الدولي (جدة)',
        to: 'فندق مكة المكرمة',
        distance: '85 كم',
        estimatedTime: '90 دقيقة'
      }
    },
    {
      id: 2,
      movementName: 'وصول من مطار الأمير محمد بن عبدالعزيز إلى المدينة المنورة',
      movementCategory: 'وصول',
      movementPattern: 'من منفذ إلى مدينة',
      movementPath: {
        from: 'مطار الأمير محمد بن عبدالعزيز (المدينة)',
        to: 'فندق المدينة المنورة',
        distance: '25 كم',
        estimatedTime: '45 دقيقة'
      }
    },
    {
      id: 3,
      movementName: 'مغادرة من مكة المكرمة إلى مطار الملك عبدالعزيز',
      movementCategory: 'مغادرة',
      movementPattern: 'من مدينة إلى منفذ',
      movementPath: {
        from: 'فندق مكة المكرمة',
        to: 'مطار الملك عبدالعزيز الدولي (جدة)',
        distance: '85 كم',
        estimatedTime: '90 دقيقة'
      }
    },
    {
      id: 4,
      movementName: 'انتقال من مكة المكرمة إلى المدينة المنورة',
      movementCategory: 'بين المدن',
      movementPattern: 'من مدينة إلى مدينة',
      movementPath: {
        from: 'فندق مكة المكرمة',
        to: 'فندق المدينة المنورة',
        distance: '450 كم',
        estimatedTime: '4 ساعات'
      }
    },
    {
      id: 5,
      movementName: 'جولة المشاعر المقدسة',
      movementCategory: 'جولة سياحية',
      movementPattern: 'داخل المدينة الواحدة',
      movementPath: {
        from: 'فندق مكة المكرمة',
        to: 'المشاعر المقدسة',
        distance: '50 كم',
        estimatedTime: '8 ساعات'
      }
    }
  ], []);

  // دوال مساعدة للألوان والأيقونات
  const getCategoryColor = (category) => {
    const colors = {
      'وصول': '#10b981',      // أخضر
      'مغادرة': '#3b82f6',    // أزرق
      'بين المدن': '#8b5cf6', // بنفسجي
      'جولة سياحية': '#f59e0b' // برتقالي
    };
    return colors[category] || '#6b7280';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'وصول': '🛬',
      'مغادرة': '🛫',
      'بين المدن': '🚗',
      'جولة سياحية': '🏛️'
    };
    return icons[category] || '📍';
  };

  // دالة إضافة حركة جديدة
  const addMovement = (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const departureHotelId = formData.get('departureHotel');
    const destinationHotelId = formData.get('destinationHotel');
    const transportCompanyId = formData.get('transportCompany');
    
    // البحث عن بيانات الفندق والشركة
    const departureHotel = departureHotelId ? importedHotels.find(h => h.id == departureHotelId) : null;
    const destinationHotel = destinationHotelId ? importedHotels.find(h => h.id == destinationHotelId) : null;
    const transportCompany = importedTransportCompanies.find(c => c.id == transportCompanyId);
    
    const newMovement = {
      id: Date.now(),
      movementType: selectedMovementType,
      departureHotel: departureHotel,
      destinationHotel: destinationHotel,
      transportCompany: transportCompany,
      vehicleCount: parseInt(formData.get('vehicleCount')),
      date: formData.get('date'),
      time: formData.get('time'),
      addedAt: new Date().toISOString()
    };
    
    const updatedMovements = [...movements, newMovement];
    setMovements(updatedMovements);
    
    // تحديث البيانات في المكون الأب
    if (onDataChange) {
      onDataChange({
        ...safeData,
        movements: updatedMovements
      });
    }
    
    // إغلاق النافذة وإعادة تعيين البيانات
    setShowAddMovement(false);
    setSelectedMovementType(null);
  };

  // دالة حذف حركة
  const removeMovement = (movementId) => {
    const updatedMovements = movements.filter(m => m.id !== movementId);
    setMovements(updatedMovements);
    
    if (onDataChange) {
      onDataChange({
        ...safeData,
        movements: updatedMovements
      });
    }
  };

  // حساب الإحصائيات
  const stats = useMemo(() => {
    const categoryStats = {
      'وصول': 0,
      'مغادرة': 0,
      'بين المدن': 0,
      'جولة سياحية': 0
    };

    movements.forEach(movement => {
      if (categoryStats.hasOwnProperty(movement.category)) {
        categoryStats[movement.category]++;
      }
    });

    return categoryStats;
  }, [movements]);

  return (
    <div className="space-y-6">
      {/* العنوان الرئيسي */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">خطة النقل والتحركات</h2>
        <p className="text-gray-600">إدارة جميع التحركات والنقل للمعتمرين</p>
      </div>

      {/* لوحة الإحصائيات */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">إحصائيات التحركات</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(stats).map(([category, count]) => (
            <div key={category} className="text-center p-4 rounded-lg" style={{backgroundColor: getCategoryColor(category) + '20'}}>
              <div className="text-2xl mb-2">{getCategoryIcon(category)}</div>
              <div className="text-2xl font-bold" style={{color: getCategoryColor(category)}}>{count}</div>
              <div className="text-sm text-gray-600">{category}</div>
            </div>
          ))}
        </div>
      </div>

      {/* أزرار الإجراءات */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => setShowAddMovement(true)}
          className="flex items-center space-x-2 rtl:space-x-reverse bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
        >
          <span>➕</span>
          <span>إضافة حركة</span>
        </button>
        
        <button
          onClick={() => setShowMovementTypesModal(true)}
          className="flex items-center space-x-2 rtl:space-x-reverse bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
        >
          <span>📋</span>
          <span>استعراض أنواع الحركة</span>
        </button>
        
        <button
          onClick={() => setShowPackageSelector(true)}
          className="flex items-center space-x-2 rtl:space-x-reverse bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors"
        >
          <span>📦</span>
          <span>إضافة باقة نقل</span>
        </button>
      </div>

      {/* قائمة التحركات */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800">التحركات المضافة</h3>
        </div>
        
        <div className="p-6">
          {movements.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-6xl mb-4">🚌</div>
              <h4 className="text-lg font-medium text-gray-800 mb-2">لا توجد تحركات مضافة</h4>
              <p className="text-gray-600 mb-4">ابدأ بإضافة التحركات المطلوبة لرحلة العمرة</p>
              <button
                onClick={() => setShowAddMovement(true)}
                className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                إضافة أول حركة
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {movements.map((movement, index) => (
                <div key={movement.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3 rtl:space-x-reverse">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold" style={{backgroundColor: getCategoryColor(movement.category)}}>
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">{movement.movementType?.movementName || movement.movementName || movement.name}</h4>
                        <div className="flex items-center space-x-2 rtl:space-x-reverse text-sm text-gray-600">
                          <span className="flex items-center space-x-1 rtl:space-x-reverse">
                            <span>{getCategoryIcon(movement.movementType?.movementCategory || movement.category)}</span>
                            <span>{movement.movementType?.movementCategory || movement.category}</span>
                          </span>
                          <span>•</span>
                          <span>{movement.movementType?.movementPattern || movement.pattern}</span>
                          {movement.transportCompany && (
                            <>
                              <span>•</span>
                              <span className="flex items-center space-x-1 rtl:space-x-reverse">
                                <span>🚌</span>
                                <span>{movement.transportCompany.name}</span>
                              </span>
                            </>
                          )}
                          {movement.vehicleCount && (
                            <>
                              <span>•</span>
                              <span className="flex items-center space-x-1 rtl:space-x-reverse">
                                <span>🚐</span>
                                <span>{movement.vehicleCount} مركبة</span>
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => removeMovement(movement.id)}
                      className="text-red-500 hover:text-red-700 p-1"
                    >
                      🗑️
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">المسار: </span>
                      <span className="text-gray-600">
                        {movement.movementType?.movementPath ? 
                          `${movement.movementType.movementPath.from} → ${movement.movementType.movementPath.to}` : 
                          `${movement.from} → ${movement.to}`
                        }
                      </span>
                    </div>
                    {movement.movementType?.movementPath && (
                      <div>
                        <span className="font-medium text-gray-700">المسافة والوقت: </span>
                        <span className="text-gray-600">
                          {movement.movementType.movementPath.distance} • {movement.movementType.movementPath.estimatedTime}
                        </span>
                      </div>
                    )}
                    {movement.date && (
                      <div>
                        <span className="font-medium text-gray-700">التاريخ والوقت: </span>
                        <span className="text-gray-600">{movement.date} {movement.time}</span>
                      </div>
                    )}
                    {movement.departureHotel && (
                      <div>
                        <span className="font-medium text-gray-700">فندق المغادرة: </span>
                        <span className="text-gray-600">🏨 {movement.departureHotel.name}</span>
                      </div>
                    )}
                    {movement.destinationHotel && (
                      <div>
                        <span className="font-medium text-gray-700">فندق الوصول: </span>
                        <span className="text-gray-600">🏨 {movement.destinationHotel.name}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* نموذج إضافة حركة جديدة */}
      {showAddMovement && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-800">إضافة حركة جديدة</h3>
                <button
                  onClick={() => {
                    setShowAddMovement(false);
                    setSelectedMovementType(null);
                  }}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>

              <form onSubmit={addMovement} className="space-y-4">
                {/* اختيار نوع التحرك من القائمة المنسدلة */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    اسم التحرك *
                  </label>
                  <select
                    value={selectedMovementType?.id || ''}
                    onChange={(e) => {
                      const selected = importedMovementTypes.find(type => type.id === parseInt(e.target.value));
                      setSelectedMovementType(selected);
                    }}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">اختر نوع التحرك من الإعدادات الأساسية...</option>
                    {importedMovementTypes.map(type => (
                      <option key={type.id} value={type.id}>
                        {getCategoryIcon(type.movementCategory)} {type.movementName}
                      </option>
                    ))}
                  </select>
                </div>

                {/* عرض تفاصيل التحرك المختار */}
                {selectedMovementType && (
                  <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <span className="text-sm font-medium text-gray-600">فئة التحرك:</span>
                        <div className="flex items-center space-x-2 rtl:space-x-reverse mt-1">
                          <span>{getCategoryIcon(selectedMovementType.movementCategory)}</span>
                          <span 
                            className="px-3 py-1 rounded-full text-sm font-medium text-white"
                            style={{ backgroundColor: getCategoryColor(selectedMovementType.movementCategory) }}
                          >
                            {selectedMovementType.movementCategory}
                          </span>
                        </div>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-gray-600">نمط التحرك:</span>
                        <p className="text-gray-800 mt-1">{selectedMovementType.movementPattern}</p>
                      </div>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-600">مسار التحرك:</span>
                      <div className="flex items-center space-x-2 rtl:space-x-reverse mt-1">
                        <span className="text-gray-800">{selectedMovementType.movementPath.from}</span>
                        <span className="text-gray-400">←</span>
                        <span className="text-gray-800">{selectedMovementType.movementPath.to}</span>
                      </div>
                      <div className="text-sm text-gray-500 mt-1">
                        المسافة: {selectedMovementType.movementPath.distance} • 
                        الوقت المتوقع: {selectedMovementType.movementPath.estimatedTime}
                      </div>
                    </div>
                    {/* عرض قوائم الفنادق المتقدمة */}
                    {(() => {
                      const destinationCity = extractDestinationCity(selectedMovementType);
                      const departureCity = extractDepartureCity(selectedMovementType);
                      const destinationHotels = getHotelsForCity(destinationCity);
                      const departureHotels = getHotelsForCity(departureCity);
                      
                      return (
                        <div className="border-t pt-4 space-y-4">
                          {/* فندق المغادرة للتحركات بين المدن والمغادرة */}
                          {departureCity && departureHotels.length > 0 && (
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                🏨 فندق المغادرة في {departureCity} (اختياري)
                              </label>
                              <select
                                name="departureHotel"
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              >
                                <option value="">لا يوجد فندق محدد</option>
                                {departureHotels.map(hotel => (
                                  <option key={hotel.id} value={hotel.id}>
                                    {hotel.name} - {hotel.type} (⭐ {hotel.rating})
                                  </option>
                                ))}
                              </select>
                            </div>
                          )}
                          
                          {/* فندق الوصول للتحركات الوصول وبين المدن */}
                          {destinationCity && destinationHotels.length > 0 && (
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                🏨 فندق الوصول في {destinationCity} (اختياري)
                              </label>
                              <select
                                name="destinationHotel"
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              >
                                <option value="">لا يوجد فندق محدد</option>
                                {destinationHotels.map(hotel => (
                                  <option key={hotel.id} value={hotel.id}>
                                    {hotel.name} - {hotel.type} (⭐ {hotel.rating})
                                  </option>
                                ))}
                              </select>
                            </div>
                          )}
                          
                          {/* شركة النقل */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              🚌 شركة النقل *
                            </label>
                            <select
                              name="transportCompany"
                              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              required
                            >
                              <option value="">اختر شركة النقل...</option>
                              {importedTransportCompanies.map(company => (
                                <option key={company.id} value={company.id}>
                                  {company.name} - {company.type} (سعة: {company.capacity} شخص)
                                </option>
                              ))}
                            </select>
                          </div>
                          
                          {/* عدد المركبات */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              🚐 عدد المركبات *
                            </label>
                            <input
                              type="number"
                              name="vehicleCount"
                              min="1"
                              max="10"
                              defaultValue="1"
                              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              required
                            />
                            <div className="text-xs text-gray-500 mt-1">
                              حدد عدد الحافلات أو السيارات المطلوبة
                            </div>
                          </div>
                        </div>
                      );
                    })()}                  </div>
                )}

                {/* التاريخ والوقت */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      التاريخ *
                    </label>
                    <input
                      type="date"
                      name="date"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الوقت *
                    </label>
                    <input
                      type="time"
                      name="time"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                {/* ملاحظات إضافية */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ملاحظات إضافية
                  </label>
                  <textarea
                    name="notes"
                    rows="3"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="أضف أي ملاحظات خاصة بهذا التحرك..."
                  />
                </div>

                {/* أزرار التحكم */}
                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    disabled={!selectedMovementType}
                    className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                  >
                    إضافة التحرك
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddMovement(false);
                      setSelectedMovementType(null);
                    }}
                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    إلغاء
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* نموذج استعراض أنواع الحركة */}
      {showMovementTypesModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-800">أنواع التحركات المتاحة</h3>
                <button
                  onClick={() => setShowMovementTypesModal(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {importedMovementTypes.map(type => (
                  <div key={type.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center space-x-3 rtl:space-x-reverse mb-3">
                      <span className="text-2xl">{getCategoryIcon(type.movementCategory)}</span>
                      <div>
                        <h4 className="font-semibold text-gray-800">{type.movementName}</h4>
                        <span 
                          className="px-2 py-1 rounded-full text-xs font-medium text-white"
                          style={{ backgroundColor: getCategoryColor(type.movementCategory) }}
                        >
                          {type.movementCategory}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm text-gray-600">
                      <p><strong>النمط:</strong> {type.movementPattern}</p>
                      <p><strong>المسار:</strong> {type.movementPath.from} → {type.movementPath.to}</p>
                      <p><strong>المسافة:</strong> {type.movementPath.distance} • <strong>الوقت:</strong> {type.movementPath.estimatedTime}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* نموذج اختيار باقة النقل */}
      {showPackageSelector && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-800">اختيار باقة النقل</h3>
                <button
                  onClick={() => setShowPackageSelector(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer">
                  <h4 className="font-semibold text-gray-800 mb-2">باقة العمرة الشاملة</h4>
                  <p className="text-sm text-gray-600 mb-2">تشمل جميع التحركات الأساسية للعمرة</p>
                  <div className="text-sm text-gray-500">
                    • وصول من المطار • انتقال للحرم • جولة المشاعر • مغادرة
                  </div>
                </div>
                
                <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer">
                  <h4 className="font-semibold text-gray-800 mb-2">باقة العمرة والمدينة</h4>
                  <p className="text-sm text-gray-600 mb-2">عمرة مع زيارة المدينة المنورة</p>
                  <div className="text-sm text-gray-500">
                    • جميع تحركات العمرة • انتقال للمدينة • جولة المدينة
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MovementPlanStep;

