import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Circle, Settings, Users, MapPin, Hotel } from 'lucide-react';

const ServiceConfigurationStep = ({ data, onUpdate, onNext }) => {
  const [selectedServices, setSelectedServices] = useState(data?.services || []);

  const services = [
    {
      id: 'umrah-basic',
      name: 'العمرة الأساسية',
      description: 'خدمات العمرة الأساسية مع النقل والإقامة',
      price: '2500 ريال',
      features: ['النقل من وإلى المطار', 'الإقامة في مكة', 'الإرشاد الديني'],
      color: 'blue'
    },
    {
      id: 'umrah-premium',
      name: 'العمرة المميزة',
      description: 'خدمات عمرة متكاملة مع خدمات إضافية',
      price: '4500 ريال',
      features: ['جميع خدمات الأساسية', 'فنادق 5 نجوم', 'وجبات فاخرة', 'زيارات إضافية'],
      color: 'purple'
    },
    {
      id: 'hajj-standard',
      name: 'الحج القياسي',
      description: 'خدمات الحج الكاملة مع جميع المناسك',
      price: '8500 ريال',
      features: ['جميع مناسك الحج', 'الإقامة في منى وعرفات', 'النقل المنظم'],
      color: 'green'
    }
  ];

  const handleServiceToggle = (serviceId) => {
    const updatedServices = selectedServices.includes(serviceId)
      ? selectedServices.filter(id => id !== serviceId)
      : [...selectedServices, serviceId];
    
    setSelectedServices(updatedServices);
    onUpdate({ services: updatedServices });
  };

  const handleNext = () => {
    if (selectedServices.length > 0) {
      onNext();
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">تكوين الخدمات</h2>
        <p className="text-gray-600">اختر الخدمات المطلوبة لهذا الأمر التشغيلي</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => {
          const isSelected = selectedServices.includes(service.id);
          return (
            <Card 
              key={service.id} 
              className={`cursor-pointer transition-all duration-200 ${
                isSelected 
                  ? 'ring-2 ring-blue-500 bg-blue-50' 
                  : 'hover:shadow-lg'
              }`}
              onClick={() => handleServiceToggle(service.id)}
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{service.name}</CardTitle>
                  {isSelected ? (
                    <CheckCircle className="w-6 h-6 text-blue-600" />
                  ) : (
                    <Circle className="w-6 h-6 text-gray-400" />
                  )}
                </div>
                <div className="text-2xl font-bold text-blue-600">{service.price}</div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="space-y-2">
                  {service.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2 rtl:space-x-reverse">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {selectedServices.length > 0 && (
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-semibold text-blue-900 mb-2">الخدمات المختارة:</h3>
          <div className="flex flex-wrap gap-2">
            {selectedServices.map((serviceId) => {
              const service = services.find(s => s.id === serviceId);
              return (
                <Badge key={serviceId} variant="secondary" className="bg-blue-100 text-blue-800">
                  {service?.name}
                </Badge>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex justify-end">
        <Button 
          onClick={handleNext}
          disabled={selectedServices.length === 0}
          className="bg-blue-600 hover:bg-blue-700"
        >
          التالي
        </Button>
      </div>
    </div>
  );
};

export default ServiceConfigurationStep;

