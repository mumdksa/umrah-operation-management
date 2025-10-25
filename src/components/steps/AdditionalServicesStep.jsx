import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Plus, Minus, Star, Utensils, Camera } from 'lucide-react';

const AdditionalServicesStep = ({ data, onUpdate, onNext, onPrevious }) => {
  const [services, setServices] = useState({
    rawdah: data?.rawdah || [],
    meals: data?.meals || [],
    tours: data?.tours || [],
    ...data
  });

  const rawdahSlots = [
    { time: '06:00 - 08:00', price: 150 },
    { time: '08:00 - 10:00', price: 200 },
    { time: '10:00 - 12:00', price: 250 },
    { time: '14:00 - 16:00', price: 200 },
    { time: '16:00 - 18:00', price: 150 },
    { time: '20:00 - 22:00', price: 300 }
  ];

  const mealOptions = [
    { name: 'إفطار فاخر', price: 50, description: 'وجبة إفطار متنوعة' },
    { name: 'غداء تقليدي', price: 80, description: 'أطباق سعودية تقليدية' },
    { name: 'عشاء دولي', price: 100, description: 'مأكولات عالمية متنوعة' },
    { name: 'وجبات خفيفة', price: 30, description: 'وجبات خفيفة ومشروبات' }
  ];

  const tourOptions = [
    { name: 'زيارة المسجد النبوي', price: 100, duration: '4 ساعات' },
    { name: 'جولة تاريخية في مكة', price: 150, duration: '6 ساعات' },
    { name: 'زيارة غار حراء', price: 80, duration: '3 ساعات' },
    { name: 'جولة في المدينة المنورة', price: 120, duration: '5 ساعات' }
  ];

  const addRawdahBooking = () => {
    const newBooking = {
      id: Date.now(),
      date: '',
      timeSlot: '',
      participants: 0,
      notes: ''
    };
    const updated = [...services.rawdah, newBooking];
    updateServices('rawdah', updated);
  };

  const addMealService = () => {
    const newMeal = {
      id: Date.now(),
      type: '',
      date: '',
      participants: 0,
      specialRequests: ''
    };
    const updated = [...services.meals, newMeal];
    updateServices('meals', updated);
  };

  const addTourService = () => {
    const newTour = {
      id: Date.now(),
      tourName: '',
      date: '',
      participants: 0,
      guide: ''
    };
    const updated = [...services.tours, newTour];
    updateServices('tours', updated);
  };

  const updateServices = (type, data) => {
    const updated = { ...services, [type]: data };
    setServices(updated);
    onUpdate(updated);
  };

  const removeService = (type, id) => {
    const updated = services[type].filter(item => item.id !== id);
    updateServices(type, updated);
  };

  const updateService = (type, id, field, value) => {
    const updated = services[type].map(item =>
      item.id === id ? { ...item, [field]: value } : item
    );
    updateServices(type, updated);
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">الخدمات الإضافية</h2>
        <p className="text-gray-600">الروضة والتجهيزات والسهيلات</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* حجوزات الروضة */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2 rtl:space-x-reverse">
                <Star className="w-5 h-5 text-green-600" />
                <span>حجوزات الروضة</span>
              </CardTitle>
              <Button onClick={addRawdahBooking} size="sm">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {services.rawdah.length === 0 ? (
              <div className="text-center py-4 text-gray-500">
                <Star className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">لا توجد حجوزات</p>
              </div>
            ) : (
              services.rawdah.map((booking) => (
                <div key={booking.id} className="border p-3 rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sm">حجز الروضة</span>
                    <Button
                      onClick={() => removeService('rawdah', booking.id)}
                      variant="outline"
                      size="sm"
                    >
                      <Minus className="w-3 h-3" />
                    </Button>
                  </div>
                  
                  <div className="space-y-2">
                    <div>
                      <Label className="text-xs">التاريخ</Label>
                      <Input
                        type="date"
                        value={booking.date}
                        onChange={(e) => updateService('rawdah', booking.id, 'date', e.target.value)}
                        className="h-8"
                      />
                    </div>
                    
                    <div>
                      <Label className="text-xs">الوقت</Label>
                      <Select 
                        value={booking.timeSlot} 
                        onValueChange={(value) => updateService('rawdah', booking.id, 'timeSlot', value)}
                      >
                        <SelectTrigger className="h-8">
                          <SelectValue placeholder="اختر الوقت" />
                        </SelectTrigger>
                        <SelectContent>
                          {rawdahSlots.map((slot) => (
                            <SelectItem key={slot.time} value={slot.time}>
                              {slot.time} - {slot.price} ريال
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label className="text-xs">عدد المشاركين</Label>
                      <Input
                        type="number"
                        value={booking.participants}
                        onChange={(e) => updateService('rawdah', booking.id, 'participants', parseInt(e.target.value) || 0)}
                        className="h-8"
                      />
                    </div>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* خدمات الوجبات */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2 rtl:space-x-reverse">
                <Utensils className="w-5 h-5 text-orange-600" />
                <span>خدمات الوجبات</span>
              </CardTitle>
              <Button onClick={addMealService} size="sm">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {services.meals.length === 0 ? (
              <div className="text-center py-4 text-gray-500">
                <Utensils className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">لا توجد وجبات</p>
              </div>
            ) : (
              services.meals.map((meal) => (
                <div key={meal.id} className="border p-3 rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sm">خدمة وجبات</span>
                    <Button
                      onClick={() => removeService('meals', meal.id)}
                      variant="outline"
                      size="sm"
                    >
                      <Minus className="w-3 h-3" />
                    </Button>
                  </div>
                  
                  <div className="space-y-2">
                    <div>
                      <Label className="text-xs">نوع الوجبة</Label>
                      <Select 
                        value={meal.type} 
                        onValueChange={(value) => updateService('meals', meal.id, 'type', value)}
                      >
                        <SelectTrigger className="h-8">
                          <SelectValue placeholder="اختر الوجبة" />
                        </SelectTrigger>
                        <SelectContent>
                          {mealOptions.map((option) => (
                            <SelectItem key={option.name} value={option.name}>
                              {option.name} - {option.price} ريال
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label className="text-xs">التاريخ</Label>
                      <Input
                        type="date"
                        value={meal.date}
                        onChange={(e) => updateService('meals', meal.id, 'date', e.target.value)}
                        className="h-8"
                      />
                    </div>
                    
                    <div>
                      <Label className="text-xs">عدد المشاركين</Label>
                      <Input
                        type="number"
                        value={meal.participants}
                        onChange={(e) => updateService('meals', meal.id, 'participants', parseInt(e.target.value) || 0)}
                        className="h-8"
                      />
                    </div>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* الجولات السياحية */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2 rtl:space-x-reverse">
                <Camera className="w-5 h-5 text-blue-600" />
                <span>الجولات السياحية</span>
              </CardTitle>
              <Button onClick={addTourService} size="sm">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {services.tours.length === 0 ? (
              <div className="text-center py-4 text-gray-500">
                <Camera className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">لا توجد جولات</p>
              </div>
            ) : (
              services.tours.map((tour) => (
                <div key={tour.id} className="border p-3 rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sm">جولة سياحية</span>
                    <Button
                      onClick={() => removeService('tours', tour.id)}
                      variant="outline"
                      size="sm"
                    >
                      <Minus className="w-3 h-3" />
                    </Button>
                  </div>
                  
                  <div className="space-y-2">
                    <div>
                      <Label className="text-xs">نوع الجولة</Label>
                      <Select 
                        value={tour.tourName} 
                        onValueChange={(value) => updateService('tours', tour.id, 'tourName', value)}
                      >
                        <SelectTrigger className="h-8">
                          <SelectValue placeholder="اختر الجولة" />
                        </SelectTrigger>
                        <SelectContent>
                          {tourOptions.map((option) => (
                            <SelectItem key={option.name} value={option.name}>
                              {option.name} - {option.duration}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label className="text-xs">التاريخ</Label>
                      <Input
                        type="date"
                        value={tour.date}
                        onChange={(e) => updateService('tours', tour.id, 'date', e.target.value)}
                        className="h-8"
                      />
                    </div>
                    
                    <div>
                      <Label className="text-xs">عدد المشاركين</Label>
                      <Input
                        type="number"
                        value={tour.participants}
                        onChange={(e) => updateService('tours', tour.id, 'participants', parseInt(e.target.value) || 0)}
                        className="h-8"
                      />
                    </div>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      {/* ملخص الخدمات */}
      {(services.rawdah.length > 0 || services.meals.length > 0 || services.tours.length > 0) && (
        <Card className="bg-blue-50">
          <CardContent className="p-4">
            <h3 className="font-semibold text-blue-900 mb-2">ملخص الخدمات الإضافية</h3>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-blue-700">حجوزات الروضة: </span>
                <span className="font-medium">{services.rawdah.length}</span>
              </div>
              <div>
                <span className="text-blue-700">خدمات الوجبات: </span>
                <span className="font-medium">{services.meals.length}</span>
              </div>
              <div>
                <span className="text-blue-700">الجولات السياحية: </span>
                <span className="font-medium">{services.tours.length}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-between">
        <Button onClick={onPrevious} variant="outline">
          السابق
        </Button>
        <Button onClick={onNext} className="bg-blue-600 hover:bg-blue-700">
          التالي
        </Button>
      </div>
    </div>
  );
};

export default AdditionalServicesStep;

