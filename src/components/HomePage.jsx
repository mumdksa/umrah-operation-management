import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  FileText, 
  Users, 
  MapPin, 
  Calendar,
  Settings,
  BarChart3,
  Clock,
  CheckCircle
} from 'lucide-react';

const HomePage = ({ onNavigateToOperationOrder }) => {
  // بيانات وهمية للإحصائيات
  const stats = [
    { title: 'أوامر التشغيل النشطة', value: '12', icon: FileText, color: 'bg-blue-500' },
    { title: 'المعتمرين الحاليين', value: '1,247', icon: Users, color: 'bg-green-500' },
    { title: 'التحركات اليوم', value: '8', icon: MapPin, color: 'bg-purple-500' },
    { title: 'الرحلات المجدولة', value: '15', icon: Calendar, color: 'bg-orange-500' }
  ];

  // أوامر التشغيل الأخيرة
  const recentOrders = [
    { id: 'OP-2025-001', client: 'شركة الحرمين للسياحة', pilgrims: 150, status: 'نشط', date: '2025-01-15' },
    { id: 'OP-2025-002', client: 'مؤسسة الأمل للعمرة', pilgrims: 200, status: 'مكتمل', date: '2025-01-14' },
    { id: 'OP-2025-003', client: 'شركة النور للحج والعمرة', pilgrims: 180, status: 'قيد التنفيذ', date: '2025-01-13' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'نشط': return 'bg-green-100 text-green-800';
      case 'مكتمل': return 'bg-blue-100 text-blue-800';
      case 'قيد التنفيذ': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* الشريط العلوي */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4 rtl:space-x-reverse">
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">🕋</span>
                </div>
                <h1 className="text-xl font-bold text-gray-900">نظام إدارة أوامر التشغيل</h1>
              </div>
            </div>
            <div className="flex items-center space-x-4 rtl:space-x-reverse">
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 ml-2" />
                الإعدادات
              </Button>
              <Button variant="outline" size="sm">
                <BarChart3 className="w-4 h-4 ml-2" />
                التقارير
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* المحتوى الرئيسي */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* الترحيب والإجراءات السريعة */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="mb-4 md:mb-0">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">مرحباً بك في نظام إدارة أوامر التشغيل</h2>
              <p className="text-gray-600">إدارة شاملة لأوامر التشغيل والعمليات للحج والعمرة</p>
            </div>
            <div className="flex space-x-3 rtl:space-x-reverse">
              <Button 
                onClick={onNavigateToOperationOrder}
                className="bg-blue-600 hover:bg-blue-700 text-white"
                size="lg"
              >
                <Plus className="w-5 h-5 ml-2" />
                إنشاء أمر تشغيل جديد
              </Button>
            </div>
          </div>
        </div>

        {/* الإحصائيات */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* الشبكة الرئيسية */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* أوامر التشغيل الأخيرة */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold">أوامر التشغيل الأخيرة</CardTitle>
                  <Button variant="outline" size="sm">
                    عرض الكل
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center space-x-4 rtl:space-x-reverse">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <FileText className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{order.id}</h4>
                          <p className="text-sm text-gray-600">{order.client}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4 rtl:space-x-reverse">
                        <div className="text-right">
                          <p className="text-sm font-medium text-gray-900">{order.pilgrims} معتمر</p>
                          <p className="text-xs text-gray-500">{order.date}</p>
                        </div>
                        <Badge className={getStatusColor(order.status)}>
                          {order.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* الإجراءات السريعة */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">الإجراءات السريعة</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button 
                    onClick={onNavigateToOperationOrder}
                    className="w-full justify-start bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200"
                    variant="outline"
                  >
                    <Plus className="w-4 h-4 ml-2" />
                    إنشاء أمر تشغيل جديد
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Users className="w-4 h-4 ml-2" />
                    إدارة المعتمرين
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <MapPin className="w-4 h-4 ml-2" />
                    تتبع التحركات
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Calendar className="w-4 h-4 ml-2" />
                    جدولة الرحلات
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <BarChart3 className="w-4 h-4 ml-2" />
                    عرض التقارير
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* التنبيهات */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">التنبيهات</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3 rtl:space-x-reverse p-3 bg-yellow-50 rounded-lg">
                    <Clock className="w-5 h-5 text-yellow-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-yellow-800">رحلة وصول قريبة</p>
                      <p className="text-xs text-yellow-600">رحلة SV123 تصل خلال ساعتين</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 rtl:space-x-reverse p-3 bg-green-50 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-green-800">تم إكمال التحرك</p>
                      <p className="text-xs text-green-600">انتقال المجموعة A إلى المدينة</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;

