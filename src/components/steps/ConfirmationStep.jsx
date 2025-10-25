import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  CheckCircle, 
  Download, 
  Share2, 
  Calendar,
  Users,
  FileText,
  Home
} from 'lucide-react';

const ConfirmationStep = ({ data, onBackToHome }) => {
  const generateOperationId = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `OP-${year}${month}${day}-${random}`;
  };

  const operationId = generateOperationId();

  const getTotalPilgrims = () => {
    if (data.basicInfo?.useSubGroups) {
      return data.basicInfo.subGroups?.reduce((total, group) => total + (group.count || 0), 0) || 0;
    }
    return data.basicInfo?.totalPilgrims || 0;
  };

  const getEstimatedDuration = () => {
    // حساب مدة تقديرية بناءً على الخدمات المضافة
    let days = 0;
    
    // حساب أيام الإقامة
    if (data.accommodation?.hotels) {
      data.accommodation.hotels.forEach(hotel => {
        if (hotel.checkIn && hotel.checkOut) {
          const checkIn = new Date(hotel.checkIn);
          const checkOut = new Date(hotel.checkOut);
          const hotelDays = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
          days = Math.max(days, hotelDays);
        }
      });
    }
    
    return days > 0 ? `${days} أيام` : 'غير محدد';
  };

  const handleDownloadPDF = () => {
    // هنا يمكن إضافة منطق تحميل PDF
    console.log('تحميل PDF لأمر التشغيل:', operationId);
  };

  const handleShare = () => {
    // هنا يمكن إضافة منطق المشاركة
    console.log('مشاركة أمر التشغيل:', operationId);
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">تم إنشاء أمر التشغيل بنجاح!</h2>
        <p className="text-gray-600">تم حفظ جميع البيانات وإنشاء أمر التشغيل</p>
      </div>

      {/* معلومات أمر التشغيل */}
      <Card className="border-green-200 bg-green-50">
        <CardHeader>
          <CardTitle className="text-center text-green-800">
            أمر التشغيل رقم: {operationId}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">العميل:</span>
                <span className="font-medium">{data.basicInfo?.client || 'غير محدد'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">اسم المجموعة:</span>
                <span className="font-medium">{data.basicInfo?.groupName || 'غير محدد'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">عدد المعتمرين:</span>
                <span className="font-medium">{getTotalPilgrims()}</span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">رقم النسك:</span>
                <span className="font-medium">{data.basicInfo?.nuskNumber || 'غير محدد'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">المدة المقدرة:</span>
                <span className="font-medium">{getEstimatedDuration()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">تاريخ الإنشاء:</span>
                <span className="font-medium">{new Date().toLocaleDateString('ar-SA')}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ملخص الخدمات */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="text-center">
          <CardContent className="p-4">
            <Users className="w-8 h-8 mx-auto mb-2 text-blue-600" />
            <div className="text-2xl font-bold text-gray-900">{getTotalPilgrims()}</div>
            <div className="text-sm text-gray-600">معتمر</div>
          </CardContent>
        </Card>
        
        <Card className="text-center">
          <CardContent className="p-4">
            <Calendar className="w-8 h-8 mx-auto mb-2 text-green-600" />
            <div className="text-2xl font-bold text-gray-900">
              {(data.flights?.arrival?.length || 0) + (data.flights?.departure?.length || 0)}
            </div>
            <div className="text-sm text-gray-600">رحلة</div>
          </CardContent>
        </Card>
        
        <Card className="text-center">
          <CardContent className="p-4">
            <FileText className="w-8 h-8 mx-auto mb-2 text-purple-600" />
            <div className="text-2xl font-bold text-gray-900">
              {data.accommodation?.hotels?.length || 0}
            </div>
            <div className="text-sm text-gray-600">فندق</div>
          </CardContent>
        </Card>
        
        <Card className="text-center">
          <CardContent className="p-4">
            <CheckCircle className="w-8 h-8 mx-auto mb-2 text-orange-600" />
            <div className="text-2xl font-bold text-gray-900">
              {((data.movements?.packages?.length || 0) + (data.movements?.customMovements?.length || 0))}
            </div>
            <div className="text-sm text-gray-600">تحرك</div>
          </CardContent>
        </Card>
      </div>

      {/* الحالة والتنبيهات */}
      <Card>
        <CardHeader>
          <CardTitle>حالة أمر التشغيل</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4 rtl:space-x-reverse mb-4">
            <Badge className="bg-green-100 text-green-800">نشط</Badge>
            <span className="text-gray-600">جاهز للتنفيذ</span>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">الخطوات التالية:</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• تأكيد حجوزات الطيران</li>
              <li>• التنسيق مع الفنادق</li>
              <li>• إعداد جداول التحركات</li>
              <li>• تجهيز الوثائق المطلوبة</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* الإجراءات */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button onClick={handleDownloadPDF} className="bg-blue-600 hover:bg-blue-700">
          <Download className="w-4 h-4 mr-2" />
          تحميل PDF
        </Button>
        
        <Button onClick={handleShare} variant="outline">
          <Share2 className="w-4 h-4 mr-2" />
          مشاركة
        </Button>
        
        <Button onClick={onBackToHome} variant="outline">
          <Home className="w-4 h-4 mr-2" />
          العودة للرئيسية
        </Button>
      </div>

      {/* رسالة تأكيد إضافية */}
      <div className="text-center text-sm text-gray-600 bg-gray-50 p-4 rounded-lg">
        تم حفظ أمر التشغيل في قاعدة البيانات ويمكن الوصول إليه من لوحة التحكم الرئيسية.
        سيتم إرسال نسخة من التفاصيل إلى البريد الإلكتروني المسجل.
      </div>
    </div>
  );
};

export default ConfirmationStep;

