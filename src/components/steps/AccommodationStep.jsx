import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Minus, Hotel, Star, MapPin } from 'lucide-react';

const AccommodationStep = ({ data, onUpdate, onNext, onPrevious }) => {
  const [hotels, setHotels] = useState(data?.hotels || []);

  const hotelOptions = {
    makkah: [
      { name: 'فندق الحرم الشريف', rating: 5, distance: '50م من الحرم' },
      { name: 'فندق أبراج البيت', rating: 5, distance: '100م من الحرم' },
      { name: 'فندق دار التوحيد', rating: 4, distance: '200م من الحرم' },
      { name: 'فندق الصفوة رويال أوركيد', rating: 5, distance: '300م من الحرم' }
    ],
    madinah: [
      { name: 'فندق دار الإيمان', rating: 5, distance: '100م من المسجد النبوي' },
      { name: 'فندق الأنوار المدينة موفنبيك', rating: 5, distance: '150م من المسجد النبوي' },
      { name: 'فندق شذا المدينة', rating: 4, distance: '200م من المسجد النبوي' },
      { name: 'فندق المدينة هيلتون', rating: 5, distance: '300م من المسجد النبوي' }
    ]
  };

  const addHotel = () => {
    const newHotel = {
      id: Date.now(),
      city: '',
      hotelName: '',
      checkIn: '',
      checkOut: '',
      rooms: 0,
      guests: 0,
      roomType: ''
    };
    const updated = [...hotels, newHotel];
    setHotels(updated);
    onUpdate({ hotels: updated });
  };

  const removeHotel = (id) => {
    const updated = hotels.filter(hotel => hotel.id !== id);
    setHotels(updated);
    onUpdate({ hotels: updated });
  };

  const updateHotel = (id, field, value) => {
    const updated = hotels.map(hotel =>
      hotel.id === id ? { ...hotel, [field]: value } : hotel
    );
    setHotels(updated);
    onUpdate({ hotels: updated });
  };

  const getHotelOptions = (city) => {
    return hotelOptions[city] || [];
  };

  const HotelCard = ({ hotel, onUpdate, onRemove }) => (
    <div className="border p-4 rounded-lg space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-medium">حجز فندق</h4>
        <Button onClick={onRemove} variant="outline" size="sm">
          <Minus className="w-4 h-4" />
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>المدينة</Label>
          <Select value={hotel.city} onValueChange={(value) => onUpdate('city', value)}>
            <SelectTrigger>
              <SelectValue placeholder="اختر المدينة" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="makkah">مكة المكرمة</SelectItem>
              <SelectItem value="madinah">المدينة المنورة</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label>الفندق</Label>
          <Select 
            value={hotel.hotelName} 
            onValueChange={(value) => onUpdate('hotelName', value)}
            disabled={!hotel.city}
          >
            <SelectTrigger>
              <SelectValue placeholder="اختر الفندق" />
            </SelectTrigger>
            <SelectContent>
              {getHotelOptions(hotel.city).map((hotelOption) => (
                <SelectItem key={hotelOption.name} value={hotelOption.name}>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <span>{hotelOption.name}</span>
                    <div className="flex items-center">
                      {[...Array(hotelOption.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {hotel.city && hotel.hotelName && (
            <p className="text-xs text-gray-500 mt-1">
              <MapPin className="w-3 h-3 inline mr-1" />
              {getHotelOptions(hotel.city).find(h => h.name === hotel.hotelName)?.distance}
            </p>
          )}
        </div>

        <div>
          <Label>تاريخ الوصول</Label>
          <Input
            type="date"
            value={hotel.checkIn}
            onChange={(e) => onUpdate('checkIn', e.target.value)}
          />
        </div>

        <div>
          <Label>تاريخ المغادرة</Label>
          <Input
            type="date"
            value={hotel.checkOut}
            onChange={(e) => onUpdate('checkOut', e.target.value)}
          />
        </div>

        <div>
          <Label>عدد الغرف</Label>
          <Input
            type="number"
            value={hotel.rooms}
            onChange={(e) => onUpdate('rooms', parseInt(e.target.value) || 0)}
            placeholder="0"
          />
        </div>

        <div>
          <Label>عدد النزلاء</Label>
          <Input
            type="number"
            value={hotel.guests}
            onChange={(e) => onUpdate('guests', parseInt(e.target.value) || 0)}
            placeholder="0"
          />
        </div>

        <div className="col-span-2">
          <Label>نوع الغرفة</Label>
          <Select value={hotel.roomType} onValueChange={(value) => onUpdate('roomType', value)}>
            <SelectTrigger>
              <SelectValue placeholder="اختر نوع الغرفة" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="single">غرفة مفردة</SelectItem>
              <SelectItem value="double">غرفة مزدوجة</SelectItem>
              <SelectItem value="triple">غرفة ثلاثية</SelectItem>
              <SelectItem value="quad">غرفة رباعية</SelectItem>
              <SelectItem value="suite">جناح</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );

  const getTotalNights = () => {
    return hotels.reduce((total, hotel) => {
      if (hotel.checkIn && hotel.checkOut) {
        const checkIn = new Date(hotel.checkIn);
        const checkOut = new Date(hotel.checkOut);
        const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
        return total + (nights > 0 ? nights : 0);
      }
      return total;
    }, 0);
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">الإقامة</h2>
        <p className="text-gray-600">حجوزات الفنادق والإقامة</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2 rtl:space-x-reverse">
              <Hotel className="w-5 h-5" />
              <span>حجوزات الفنادق</span>
            </CardTitle>
            <Button onClick={addHotel} size="sm">
              <Plus className="w-4 h-4 mr-1" />
              إضافة فندق
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {hotels.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Hotel className="w-12 h-12 mx-auto mb-2 text-gray-300" />
              <p>لم يتم إضافة حجوزات فنادق بعد</p>
            </div>
          ) : (
            hotels.map((hotel) => (
              <HotelCard
                key={hotel.id}
                hotel={hotel}
                onUpdate={(field, value) => updateHotel(hotel.id, field, value)}
                onRemove={() => removeHotel(hotel.id)}
              />
            ))
          )}
        </CardContent>
      </Card>

      {/* ملخص الإقامة */}
      {hotels.length > 0 && (
        <Card className="bg-blue-50">
          <CardContent className="p-4">
            <h3 className="font-semibold text-blue-900 mb-2">ملخص الإقامة</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-blue-700">إجمالي الفنادق: </span>
                <span className="font-medium">{hotels.length}</span>
              </div>
              <div>
                <span className="text-blue-700">إجمالي الغرف: </span>
                <span className="font-medium">
                  {hotels.reduce((total, hotel) => total + hotel.rooms, 0)}
                </span>
              </div>
              <div>
                <span className="text-blue-700">إجمالي النزلاء: </span>
                <span className="font-medium">
                  {hotels.reduce((total, hotel) => total + hotel.guests, 0)}
                </span>
              </div>
              <div>
                <span className="text-blue-700">إجمالي الليالي: </span>
                <span className="font-medium">{getTotalNights()}</span>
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

export default AccommodationStep;

