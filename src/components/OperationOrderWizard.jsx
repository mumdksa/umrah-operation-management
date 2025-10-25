import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Circle, ArrowRight, ArrowLeft, Home } from 'lucide-react';

// استيراد خطوات المعالج
import ServiceConfigurationStep from './steps/ServiceConfigurationStep';
import BasicInfoStepNew from './steps/BasicInfoStepNew';
import ArrivalDepartureStep from './steps/ArrivalDepartureStep';
import AccommodationStep from './steps/AccommodationStep';
import MovementPlanStep from './steps/MovementPlanStep';
import AdditionalServicesStep from './steps/AdditionalServicesStep';
import ReviewStep from './steps/ReviewStep';
import ConfirmationStep from './steps/ConfirmationStep';

const OperationOrderWizard = ({ onBackToHome }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [operationData, setOperationData] = useState({
    serviceType: null,
    basicInfo: {
      client: null,
      nuskNumber: '',
      groupName: '',
      totalPilgrims: 0,
      subGroups: [],
      useSubGroups: false
    },
    flights: {
      arrival: [],
      departure: []
    },
    accommodation: {
      hotels: []
    },
    movements: {
      packages: [],
      customMovements: []
    },
    additionalServices: {
      rawdah: [],
      meals: [],
      tours: []
    }
  });

  // خطوات المعالج
  const steps = [
    { id: 1, title: 'تكوين الخدمات', description: 'تحديد الخدمات المطلوبة ومقدميها', component: ServiceConfigurationStep },
    { id: 2, title: 'المعلومات الأساسية', description: 'العملية والمعتمرين والمجموعات', component: BasicInfoStepNew },
    { id: 3, title: 'الوصول والمغادرة', description: 'إدارة رحلات الوصول والمغادرة عبر جميع المنافذ', component: ArrivalDepartureStep },
    { id: 4, title: 'الإقامة', description: 'حجوزات الفنادق والإقامة', component: AccommodationStep },
    { id: 5, title: 'خطة النقل والتحركات', description: 'إدارة جميع التحركات والنقل للمعتمرين', component: MovementPlanStep },
    { id: 6, title: 'الخدمات الإضافية', description: 'الوجبات والتجهيزات والتسهيلات', component: AdditionalServicesStep },
    { id: 7, title: 'المراجعة والتوثيق', description: 'التحقق والتأكيد والتوثيق', component: ReviewStep },
    { id: 8, title: 'التأكيد والتفعيل', description: 'الضبط والإشعارات والتفعيل', component: ConfirmationStep }
  ];

  const currentStepData = steps.find(step => step.id === currentStep);
  const CurrentStepComponent = currentStepData.component;

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (stepId) => {
    setCurrentStep(stepId);
  };

  const updateOperationData = (stepData) => {
    setOperationData(prev => ({
      ...prev,
      ...stepData
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4" dir="rtl">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button 
            onClick={onBackToHome}
            variant="outline"
            className="flex items-center space-x-2 rtl:space-x-reverse"
          >
            <Home className="w-4 h-4" />
            <span>العودة للصفحة الرئيسية</span>
          </Button>
          <div className="text-center flex-1">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">إنشاء أمر تشغيل جديد</h1>
            <p className="text-gray-600">سيتم إنشاء الكود تلقائياً</p>
          </div>
          <div className="w-48"></div> {/* Spacer for balance */}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Steps Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="text-lg">خطوات العملية</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {steps.map((step) => (
                  <div
                    key={step.id}
                    className={`p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                      currentStep === step.id
                        ? 'bg-green-100 border-2 border-green-500'
                        : currentStep > step.id
                        ? 'bg-green-50 border border-green-200'
                        : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
                    }`}
                    onClick={() => handleStepClick(step.id)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex-shrink-0">
                        {currentStep > step.id ? (
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        ) : (
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold ${
                            currentStep === step.id
                              ? 'bg-green-600 text-white'
                              : 'bg-gray-300 text-gray-600'
                          }`}>
                            {step.id}
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className={`font-semibold text-sm ${
                          currentStep === step.id ? 'text-green-800' : 'text-gray-700'
                        }`}>
                          {step.title}
                        </h3>
                        <p className="text-xs text-gray-500 mt-1 leading-tight">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card className="min-h-[600px]">
              <CardHeader className="border-b">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl text-green-700">
                      {currentStepData.title}
                    </CardTitle>
                    <p className="text-gray-600 mt-1">{currentStepData.description}</p>
                  </div>
                  <Badge variant="outline" className="text-green-600 border-green-600">
                    الخطوة {currentStep} من {steps.length}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="p-6">
                <CurrentStepComponent
                  data={operationData}
                  onUpdate={updateOperationData}
                  onNext={handleNext}
                />
              </CardContent>

              {/* Navigation */}
              <div className="border-t p-6">
                <div className="flex justify-between">
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentStep === 1}
                    className="flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    الخطوة السابقة
                  </Button>
                  
                  <Button
                    onClick={handleNext}
                    disabled={currentStep === steps.length}
                    className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
                  >
                    {currentStep === steps.length ? 'إنهاء' : 'الخطوة التالية'}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OperationOrderWizard;

