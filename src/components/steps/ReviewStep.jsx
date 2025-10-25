import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  CheckCircle, 
  Users, 
  Plane, 
  Hotel, 
  MapPin, 
  Star, 
  Utensils, 
  Camera,
  Calendar,
  Clock
} from 'lucide-react';

const ReviewStep = ({ data, onNext, onPrevious }) => {
  const formatDate = (dateString) => {
    if (!dateString) return 'غير محدد';
    return new Date(dateString).toLocaleDateString('ar-SA');
  };

  const getTotalPilgrims = () => {
    if (data.basicInfo?.useSubGroups) {
      return data.basicInfo.subGroups?.reduce((total, group) => total + (group.count || 0), 0) || 0;
    }
    return data.basicInfo?.totalPilgrims || 0;
  };

  const getTotalFlights = () => {
    const arrivals = data.flights?.arrival?.length || 0;
    const departures = data.flights?.departure?.length || 0;
    return arrivals + departures;
  };

  const getTotalHotels = () => {
    return data.accommodation?.hotels?.length || 0;
  };

  const getTotalMovements = () => {
    const packages = data.movements?.packages?.length || 0;
    const custom = data.movements?.customMovements?.length || 0;
    return packages + custom;
  };

  const getTotalAdditionalServices = () => {
    const rawdah = data.additionalServices?.rawdah?.length || 0;
    const meals = data.additionalServices?.meals?.length || 0;
    const tours = data.additionalServices?.tours?.length || 0;
    return rawdah + meals + tours;
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">مراجعة أمر التشغيل</h2>
        <p className="text-gray-600">تأكد من صحة جميع البيانات قبل الحفظ</p>
      </div>

      {/* ملخص سريع */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="text-center">
          <CardContent className="p-4">
            <Users className="w-8 h-8 mx-auto mb-2 text-blue-600" />
            <div className="text-2xl font-bold text-gray-900">{getTotalPilgrims()}</div>
            <div className="text-sm text-gray-600">معتمر</div>
          </CardContent>
        </Card>
        
        <Card className="text-center">
          <CardContent className="p-4">
            <Plane className="w-8 h-8 mx-auto mb-2 text-green-600" />
            <div className="text-2xl font-bold text-gray-900">{getTotalFlights()}</div>
            <div className="text-sm text-gray-600">رحلة</div>
          </CardContent>
        </Card>
        
        <Card className="text-center">
          <CardContent className="p-4">
            <Hotel className="w-8 h-8 mx-auto mb-2 text-purple-600" />
            <div className="text-2xl font-bold text-gray-900">{getTotalHotels()}</div>
            <div className="text-sm text-gray-600">فندق</div>
          </CardContent>
        </Card>
        
        <Card className="text-center">
          <CardContent className="p-4">
            <MapPin className="w-8 h-8 mx-auto mb-2 text-orange-600" />
            <div className="text-2xl font-bold text-gray-900">{getTotalMovements()}</div>
            <div className="text-sm text-gray-600">تحرك</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* المعلومات الأساسية */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 rtl:space-x-reverse">
              <Users className="w-5 h-5" />
              <span>المعلومات الأساسية</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">العميل:</span>
              <span className="font-medium">{data.basicInfo?.client || 'غير محدد'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">رقم النسك:</span>
              <span className="font-medium">{data.basicInfo?.nuskNumber || 'غير محدد'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">اسم المجموعة:</span>
              <span className="font-medium">{data.basicInfo?.groupName || 'غير محدد'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">عدد المعتمرين:</span>
              <span className="font-medium">{getTotalPilgrims()}</span>
            </div>
            {data.basicInfo?.useSubGroups && (
              <div className="mt-3">
                <span className="text-gray-600 text-sm">المجموعات الفرعية:</span>
                <div className="mt-1 space-y-1">
                  {data.basicInfo.subGroups?.map((group, index) => (
                    <div key={index} className="text-sm bg-gray-50 p-2 rounded">
                      {group.name}: {group.count} معتمر
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* الرحلات */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 rtl:space-x-reverse">
              <Plane className="w-5 h-5" />
              <span>الرحلات</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <span className="text-gray-600 text-sm">رحلات الوصول:</span>
              {data.flights?.arrival?.length > 0 ? (
                <div className="mt-1 space-y-1">
                  {data.flights.arrival.map((flight, index) => (
                    <div key={index} className="text-sm bg-green-50 p-2 rounded">
                      {flight.flightNumber} - {formatDate(flight.date)} - {flight.passengers} مسافر
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-sm text-gray-500 mt-1">لا توجد رحلات وصول</div>
              )}
            </div>
            
            <div>
              <span className="text-gray-600 text-sm">رحلات المغادرة:</span>
              {data.flights?.departure?.length > 0 ? (
                <div className="mt-1 space-y-1">
                  {data.flights.departure.map((flight, index) => (
                    <div key={index} className="text-sm bg-red-50 p-2 rounded">
                      {flight.flightNumber} - {formatDate(flight.date)} - {flight.passengers} مسافر
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-sm text-gray-500 mt-1">لا توجد رحلات مغادرة</div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* الإقامة */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 rtl:space-x-reverse">
              <Hotel className="w-5 h-5" />
              <span>الإقامة</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.accommodation?.hotels?.length > 0 ? (
              data.accommodation.hotels.map((hotel, index) => (
                <div key={index} className="bg-purple-50 p-3 rounded">
                  <div className="font-medium">{hotel.hotelName}</div>
                  <div className="text-sm text-gray-600">
                    {hotel.city === 'makkah' ? 'مكة المكرمة' : 'المدينة المنورة'}
                  </div>
                  <div className="text-sm text-gray-600">
                    {formatDate(hotel.checkIn)} - {formatDate(hotel.checkOut)}
                  </div>
                  <div className="text-sm text-gray-600">
                    {hotel.rooms} غرفة - {hotel.guests} نزيل
                  </div>
                </div>
              ))
            ) : (
              <div className="text-sm text-gray-500">لا توجد حجوزات فنادق</div>
            )}
          </CardContent>
        </Card>

        {/* التحركات */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 rtl:space-x-reverse">
              <MapPin className="w-5 h-5" />
              <span>التحركات</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.movements?.packages?.length > 0 && (
              <div>
                <span className="text-gray-600 text-sm">باقات النقل:</span>
                <div className="mt-1 space-y-1">
                  {data.movements.packages.map((pkg, index) => (
                    <div key={index} className="text-sm bg-blue-50 p-2 rounded">
                      {pkg.name} - {pkg.vehicles} مركبة
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {data.movements?.customMovements?.length > 0 && (
              <div>
                <span className="text-gray-600 text-sm">التحركات المخصصة:</span>
                <div className="mt-1 space-y-1">
                  {data.movements.customMovements.map((movement, index) => (
                    <div key={index} className="text-sm bg-orange-50 p-2 rounded">
                      {movement.name} - {formatDate(movement.date)}
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {getTotalMovements() === 0 && (
              <div className="text-sm text-gray-500">لا توجد تحركات محددة</div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* الخدمات الإضافية */}
      {getTotalAdditionalServices() > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>الخدمات الإضافية</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {data.additionalServices?.rawdah?.length > 0 && (
                <div>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse mb-2">
                    <Star className="w-4 h-4 text-green-600" />
                    <span className="font-medium">حجوزات الروضة</span>
                  </div>
                  <div className="space-y-1">
                    {data.additionalServices.rawdah.map((booking, index) => (
                      <div key={index} className="text-sm bg-green-50 p-2 rounded">
                        {formatDate(booking.date)} - {booking.participants} مشارك
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {data.additionalServices?.meals?.length > 0 && (
                <div>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse mb-2">
                    <Utensils className="w-4 h-4 text-orange-600" />
                    <span className="font-medium">خدمات الوجبات</span>
                  </div>
                  <div className="space-y-1">
                    {data.additionalServices.meals.map((meal, index) => (
                      <div key={index} className="text-sm bg-orange-50 p-2 rounded">
                        {meal.type} - {meal.participants} مشارك
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {data.additionalServices?.tours?.length > 0 && (
                <div>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse mb-2">
                    <Camera className="w-4 h-4 text-blue-600" />
                    <span className="font-medium">الجولات السياحية</span>
                  </div>
                  <div className="space-y-1">
                    {data.additionalServices.tours.map((tour, index) => (
                      <div key={index} className="text-sm bg-blue-50 p-2 rounded">
                        {tour.tourName} - {tour.participants} مشارك
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-between">
        <Button onClick={onPrevious} variant="outline">
          السابق
        </Button>
        <Button onClick={onNext} className="bg-green-600 hover:bg-green-700">
          <CheckCircle className="w-4 h-4 mr-2" />
          حفظ أمر التشغيل
        </Button>
      </div>
    </div>
  );
};

export default ReviewStep;

