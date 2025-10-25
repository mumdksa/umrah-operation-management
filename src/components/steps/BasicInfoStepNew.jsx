import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Plus, Minus, Users } from 'lucide-react';

const BasicInfoStepNew = ({ data, onUpdate, onNext, onPrevious }) => {
  const [formData, setFormData] = useState({
    client: data?.client || '',
    nuskNumber: data?.nuskNumber || '',
    groupName: data?.groupName || '',
    totalPilgrims: data?.totalPilgrims || 0,
    useSubGroups: data?.useSubGroups || false,
    subGroups: data?.subGroups || []
  });

  const clients = [
    'شركة الحرمين للسياحة',
    'مؤسسة الأمل للعمرة',
    'شركة النور للحج والعمرة',
    'مجموعة الفردوس السياحية',
    'شركة الأنوار للعمرة'
  ];

  const handleInputChange = (field, value) => {
    const updatedData = { ...formData, [field]: value };
    setFormData(updatedData);
    onUpdate(updatedData);
  };

  const addSubGroup = () => {
    const newSubGroup = {
      id: Date.now(),
      name: `مجموعة فرعية ${formData.subGroups.length + 1}`,
      count: 0,
      leader: ''
    };
    const updatedSubGroups = [...formData.subGroups, newSubGroup];
    handleInputChange('subGroups', updatedSubGroups);
  };

  const removeSubGroup = (id) => {
    const updatedSubGroups = formData.subGroups.filter(group => group.id !== id);
    handleInputChange('subGroups', updatedSubGroups);
  };

  const updateSubGroup = (id, field, value) => {
    const updatedSubGroups = formData.subGroups.map(group =>
      group.id === id ? { ...group, [field]: value } : group
    );
    handleInputChange('subGroups', updatedSubGroups);
  };

  const getTotalFromSubGroups = () => {
    return formData.subGroups.reduce((total, group) => total + (parseInt(group.count) || 0), 0);
  };

  const canProceed = () => {
    return formData.client && formData.nuskNumber && formData.groupName && 
           (formData.totalPilgrims > 0 || getTotalFromSubGroups() > 0);
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">المعلومات الأساسية</h2>
        <p className="text-gray-600">أدخل معلومات العملية والمجموعة</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* معلومات العملية */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 rtl:space-x-reverse">
              <Users className="w-5 h-5" />
              <span>معلومات العملية</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="client">العميل</Label>
              <Select value={formData.client} onValueChange={(value) => handleInputChange('client', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="اختر العميل" />
                </SelectTrigger>
                <SelectContent>
                  {clients.map((client) => (
                    <SelectItem key={client} value={client}>{client}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="nuskNumber">رقم النسك</Label>
              <Input
                id="nuskNumber"
                value={formData.nuskNumber}
                onChange={(e) => handleInputChange('nuskNumber', e.target.value)}
                placeholder="أدخل رقم النسك"
              />
            </div>

            <div>
              <Label htmlFor="groupName">اسم المجموعة</Label>
              <Input
                id="groupName"
                value={formData.groupName}
                onChange={(e) => handleInputChange('groupName', e.target.value)}
                placeholder="أدخل اسم المجموعة"
              />
            </div>
          </CardContent>
        </Card>

        {/* إدارة المعتمرين */}
        <Card>
          <CardHeader>
            <CardTitle>إدارة المعتمرين</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <Switch
                checked={formData.useSubGroups}
                onCheckedChange={(checked) => handleInputChange('useSubGroups', checked)}
              />
              <Label>استخدام مجموعات فرعية</Label>
            </div>

            {!formData.useSubGroups ? (
              <div>
                <Label htmlFor="totalPilgrims">إجمالي المعتمرين</Label>
                <Input
                  id="totalPilgrims"
                  type="number"
                  value={formData.totalPilgrims}
                  onChange={(e) => handleInputChange('totalPilgrims', parseInt(e.target.value) || 0)}
                  placeholder="أدخل عدد المعتمرين"
                />
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">المجموعات الفرعية</span>
                  <Button onClick={addSubGroup} size="sm">
                    <Plus className="w-4 h-4 mr-1" />
                    إضافة مجموعة
                  </Button>
                </div>

                {formData.subGroups.map((group) => (
                  <div key={group.id} className="border p-3 rounded-lg space-y-2">
                    <div className="flex items-center justify-between">
                      <Input
                        value={group.name}
                        onChange={(e) => updateSubGroup(group.id, 'name', e.target.value)}
                        placeholder="اسم المجموعة الفرعية"
                        className="flex-1 mr-2"
                      />
                      <Button
                        onClick={() => removeSubGroup(group.id)}
                        variant="outline"
                        size="sm"
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <Input
                        type="number"
                        value={group.count}
                        onChange={(e) => updateSubGroup(group.id, 'count', parseInt(e.target.value) || 0)}
                        placeholder="عدد المعتمرين"
                      />
                      <Input
                        value={group.leader}
                        onChange={(e) => updateSubGroup(group.id, 'leader', e.target.value)}
                        placeholder="قائد المجموعة"
                      />
                    </div>
                  </div>
                ))}

                {formData.subGroups.length > 0 && (
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <span className="font-medium text-blue-900">
                      إجمالي المعتمرين: {getTotalFromSubGroups()}
                    </span>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-between">
        <Button onClick={onPrevious} variant="outline">
          السابق
        </Button>
        <Button 
          onClick={onNext}
          disabled={!canProceed()}
          className="bg-blue-600 hover:bg-blue-700"
        >
          التالي
        </Button>
      </div>
    </div>
  );
};

export default BasicInfoStepNew;

