import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Minus, Plane, Calendar, Clock } from 'lucide-react';

const ArrivalDepartureStep = ({ data, onUpdate, onNext, onPrevious }) => {
  const [arrivalFlights, setArrivalFlights] = useState(data?.arrival || []);
  const [departureFlights, setDepartureFlights] = useState(data?.departure || []);

  const airports = [
    { code: 'JED', name: 'مطار الملك عبدالعزيز الدولي - جدة' },
    { code: 'MED', name: 'مطار الأمير محمد بن عبدالعزيز - المدينة' },
    { code: 'RUH', name: 'مطار الملك خالد الدولي - الرياض' },
    { code: 'DMM', name: 'مطار الملك فهد الدولي - الدمام' }
  ];

  const airlines = [
    'الخطوط السعودية',
    'طيران ناس',
    'طيران أديل',
    'فلاي دبي',
    'الإمارات',
    'القطرية'
  ];

  const addFlight = (type) => {
    const newFlight = {
      id: Date.now(),
      flightNumber: '',
      airline: '',
      airport: '',
      date: '',
      time: '',
      passengers: 0
    };

    if (type === 'arrival') {
      const updated = [...arrivalFlights, newFlight];
      setArrivalFlights(updated);
      onUpdate({ arrival: updated, departure: departureFlights });
    } else {
      const updated = [...departureFlights, newFlight];
      setDepartureFlights(updated);
      onUpdate({ arrival: arrivalFlights, departure: updated });
    }
  };

  const removeFlight = (type, id) => {
    if (type === 'arrival') {
      const updated = arrivalFlights.filter(flight => flight.id !== id);
      setArrivalFlights(updated);
      onUpdate({ arrival: updated, departure: departureFlights });
    } else {
      const updated = departureFlights.filter(flight => flight.id !== id);
      setDepartureFlights(updated);
      onUpdate({ arrival: arrivalFlights, departure: updated });
    }
  };

  const updateFlight = (type, id, field, value) => {
    if (type === 'arrival') {
      const updated = arrivalFlights.map(flight =>
        flight.id === id ? { ...flight, [field]: value } : flight
      );
      setArrivalFlights(updated);
      onUpdate({ arrival: updated, departure: departureFlights });
    } else {
      const updated = departureFlights.map(flight =>
        flight.id === id ? { ...flight, [field]: value } : flight
      );
      setDepartureFlights(updated);
      onUpdate({ arrival: arrivalFlights, departure: updated });
    }
  };

  const FlightCard = ({ flight, type, onUpdate, onRemove }) => (
    <div className="border p-4 rounded-lg space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-medium">رحلة {type === 'arrival' ? 'الوصول' : 'المغادرة'}</h4>
        <Button onClick={onRemove} variant="outline" size="sm">
          <Minus className="w-4 h-4" />
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>رقم الرحلة</Label>
          <Input
            value={flight.flightNumber}
            onChange={(e) => onUpdate('flightNumber', e.target.value)}
            placeholder="SV123"
          />
        </div>
        <div>
          <Label>شركة الطيران</Label>
          <Select value={flight.airline} onValueChange={(value) => onUpdate('airline', value)}>
            <SelectTrigger>
              <SelectValue placeholder="اختر الشركة" />
            </SelectTrigger>
            <SelectContent>
              {airlines.map((airline) => (
                <SelectItem key={airline} value={airline}>{airline}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>المطار</Label>
          <Select value={flight.airport} onValueChange={(value) => onUpdate('airport', value)}>
            <SelectTrigger>
              <SelectValue placeholder="اختر المطار" />
            </SelectTrigger>
            <SelectContent>
              {airports.map((airport) => (
                <SelectItem key={airport.code} value={airport.code}>
                  {airport.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>عدد المسافرين</Label>
          <Input
            type="number"
            value={flight.passengers}
            onChange={(e) => onUpdate('passengers', parseInt(e.target.value) || 0)}
            placeholder="0"
          />
        </div>
        <div>
          <Label>التاريخ</Label>
          <Input
            type="date"
            value={flight.date}
            onChange={(e) => onUpdate('date', e.target.value)}
          />
        </div>
        <div>
          <Label>الوقت</Label>
          <Input
            type="time"
            value={flight.time}
            onChange={(e) => onUpdate('time', e.target.value)}
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">الوصول والمغادرة</h2>
        <p className="text-gray-600">إدارة رحلات الوصول والمغادرة عبر جميع المنافذ</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* رحلات الوصول */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2 rtl:space-x-reverse">
                <Plane className="w-5 h-5 text-green-600" />
                <span>رحلات الوصول</span>
              </CardTitle>
              <Button onClick={() => addFlight('arrival')} size="sm">
                <Plus className="w-4 h-4 mr-1" />
                إضافة رحلة
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {arrivalFlights.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Plane className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p>لم يتم إضافة رحلات وصول بعد</p>
              </div>
            ) : (
              arrivalFlights.map((flight) => (
                <FlightCard
                  key={flight.id}
                  flight={flight}
                  type="arrival"
                  onUpdate={(field, value) => updateFlight('arrival', flight.id, field, value)}
                  onRemove={() => removeFlight('arrival', flight.id)}
                />
              ))
            )}
          </CardContent>
        </Card>

        {/* رحلات المغادرة */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2 rtl:space-x-reverse">
                <Plane className="w-5 h-5 text-red-600 transform rotate-45" />
                <span>رحلات المغادرة</span>
              </CardTitle>
              <Button onClick={() => addFlight('departure')} size="sm">
                <Plus className="w-4 h-4 mr-1" />
                إضافة رحلة
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {departureFlights.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Plane className="w-12 h-12 mx-auto mb-2 text-gray-300 transform rotate-45" />
                <p>لم يتم إضافة رحلات مغادرة بعد</p>
              </div>
            ) : (
              departureFlights.map((flight) => (
                <FlightCard
                  key={flight.id}
                  flight={flight}
                  type="departure"
                  onUpdate={(field, value) => updateFlight('departure', flight.id, field, value)}
                  onRemove={() => removeFlight('departure', flight.id)}
                />
              ))
            )}
          </CardContent>
        </Card>
      </div>

      {/* ملخص */}
      {(arrivalFlights.length > 0 || departureFlights.length > 0) && (
        <Card className="bg-blue-50">
          <CardContent className="p-4">
            <h3 className="font-semibold text-blue-900 mb-2">ملخص الرحلات</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-blue-700">رحلات الوصول: </span>
                <span className="font-medium">{arrivalFlights.length}</span>
              </div>
              <div>
                <span className="text-blue-700">رحلات المغادرة: </span>
                <span className="font-medium">{departureFlights.length}</span>
              </div>
              <div>
                <span className="text-blue-700">إجمالي الواصلين: </span>
                <span className="font-medium">
                  {arrivalFlights.reduce((total, flight) => total + flight.passengers, 0)}
                </span>
              </div>
              <div>
                <span className="text-blue-700">إجمالي المغادرين: </span>
                <span className="font-medium">
                  {departureFlights.reduce((total, flight) => total + flight.passengers, 0)}
                </span>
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

export default ArrivalDepartureStep;

