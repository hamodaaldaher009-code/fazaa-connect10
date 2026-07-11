import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link } from "wouter";


export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    emiratesId: "",
    cardType: "silver",
    address: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCardTypeChange = (value: string) => {
    setFormData(prev => ({ ...prev, cardType: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to confirmation page
    window.location.href = "/confirmation";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-amber-50">
      {/* Header */}
      <header className="border-b border-amber-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center text-white font-bold">
              F
            </div>
            <h1 className="text-xl font-bold text-gray-900">اسعاد</h1>
          </div>
          <nav className="flex gap-4">
            <Link href="/login">
              <Button variant="ghost">دخول</Button>
            </Link>
            <Link href="/register">
              <Button variant="ghost">تسجيل جديد</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="mb-8">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              🇦🇪✨ بطاقة مميّزة للمواطنين والمقيمين
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              بطاقة اسعاد لكل الأسر الإماراتية مربوطة بعدد الأبناء
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            <Link href="/login">
              <Button
                size="lg"
                className="bg-amber-500 hover:bg-amber-600 text-white h-14 text-lg w-full"
              >
                التسجيل في اسعاد
              </Button>
            </Link>
            <Link href="/card-request">
              <Button
                size="lg"
                variant="outline"
                className="h-14 text-lg w-full"
              >
                طلب بطاقة الأسرة
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Card Application Form */}
      <section className="py-12 px-4 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto max-w-2xl">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            أدخل البيانات المطلوبة لأكمال طلب البطاقة
          </h3>

          <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-2xl shadow-lg border border-amber-100">
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-gray-700 font-semibold">
                الاسم الكامل
              </Label>
              <Input
                id="name"
                name="name"
                placeholder="أدخل اسمك الكامل"
                value={formData.name}
                onChange={handleInputChange}
                className="h-12 text-lg"
                required
              />
            </div>

            {/* Mobile */}
            <div className="space-y-2">
              <Label htmlFor="mobile" className="text-gray-700 font-semibold">
                رقم الهاتف
              </Label>
              <Input
                id="mobile"
                name="mobile"
                type="tel"
                placeholder="971501234567"
                value={formData.mobile}
                onChange={handleInputChange}
                className="h-12 text-lg"
                required
              />
            </div>

            {/* Emirates ID */}
            <div className="space-y-2">
              <Label htmlFor="emiratesId" className="text-gray-700 font-semibold">
                رقم الهوية الإماراتية
              </Label>
              <Input
                id="emiratesId"
                name="emiratesId"
                placeholder="784-1234-5678901-1"
                value={formData.emiratesId}
                onChange={handleInputChange}
                className="h-12 text-lg"
                required
              />
            </div>

            {/* Card Type */}
            <div className="space-y-2">
              <Label htmlFor="cardType" className="text-gray-700 font-semibold">
                نوع البطاقة
              </Label>
              <Select value={formData.cardType} onValueChange={handleCardTypeChange}>
                <SelectTrigger className="h-12 text-lg">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="silver">عضوية فضية</SelectItem>
                  <SelectItem value="gold">عضوية ذهبية</SelectItem>
                  <SelectItem value="platinum">عضوية بلاتينية</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Address */}
            <div className="space-y-2">
              <Label htmlFor="address" className="text-gray-700 font-semibold">
                عنوان التوصيل
              </Label>
              <Input
                id="address"
                name="address"
                placeholder="أدخل عنوان التوصيل الكامل"
                value={formData.address}
                onChange={handleInputChange}
                className="h-12 text-lg"
                required
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full bg-amber-500 hover:bg-amber-600 text-white h-14 text-lg font-semibold"
            >
              المتابعة
            </Button>
          </form>
        </div>
      </section>

      {/* Card Types Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            أنواع العضويات
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Silver Card */}
            <Card className="p-8 border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <h4 className="text-2xl font-bold text-amber-600 mb-4">عضوية فضية</h4>
              <p className="text-gray-600 mb-6">
                للأسرة الإماراتية الجديدة من دون أبناء
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ خصومات السفر</li>
                <li>✓ تسوق ومتاجر</li>
                <li>✓ عروض الفنادق</li>
              </ul>
            </Card>

            {/* Gold Card */}
            <Card className="p-8 border-2 border-amber-400 hover:border-amber-500 transition-colors bg-gradient-to-br from-amber-50 to-white">
              <h4 className="text-2xl font-bold text-amber-700 mb-4">عضوية ذهبية</h4>
              <p className="text-gray-600 mb-6">
                للأسرة الإماراتية من 1-3 أبناء
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ جميع مزايا الفضية</li>
                <li>✓ مطاعم وكافيهات</li>
                <li>✓ خدمات صحية</li>
              </ul>
            </Card>

            {/* Platinum Card */}
            <Card className="p-8 border-2 border-amber-600 hover:border-amber-700 transition-colors">
              <h4 className="text-2xl font-bold text-amber-700 mb-4">عضوية بلاتينية</h4>
              <p className="text-gray-600 mb-6">
                للأسرة من 4 أبناء فأكثر أو أصحاب الهمم
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ جميع المزايا السابقة</li>
                <li>✓ ترفيه وفعاليات</li>
                <li>✓ دعم خاص</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white">
        <div className="container mx-auto max-w-4xl">
          <h3 className="text-3xl font-bold mb-12 text-center">
            مزايا وعروض بطاقة اسعاد
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <div className="text-3xl">✈️</div>
              <div>
                <h4 className="font-bold mb-2">خصومات السفر</h4>
                <p className="text-amber-50">خصومات حصرية على تذاكر الطيران وحجز السفر</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-3xl">🛍️</div>
              <div>
                <h4 className="font-bold mb-2">تسوق ومتاجر</h4>
                <p className="text-amber-50">عروض حصرية في تشكيلة واسعة من المتاجر</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-3xl">🏨</div>
              <div>
                <h4 className="font-bold mb-2">عروض الفنادق</h4>
                <p className="text-amber-50">خصومات حصرية في أفخم الفنادق الإماراتية</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-3xl">🍽️</div>
              <div>
                <h4 className="font-bold mb-2">مطاعم وكافيهات</h4>
                <p className="text-amber-50">خصومات في مطاعم وكافيهات على منصة اسعاد</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-3xl">⚕️</div>
              <div>
                <h4 className="font-bold mb-2">خدمات صحية</h4>
                <p className="text-amber-50">خدمات صحية ورعاية مخفضة التكلفة</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-3xl">🎭</div>
              <div>
                <h4 className="font-bold mb-2">ترفيه وفعاليات</h4>
                <p className="text-amber-50">تذاكر الفعاليات بأسعار خاصة</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 text-center">
        <div className="container mx-auto max-w-2xl">
          <h3 className="text-3xl font-bold text-gray-900 mb-6">
            اشترك الآن واستمتع!
          </h3>
          <p className="text-lg text-gray-600 mb-8">
            احصل على بطاقة اسعاد واستمتع بمزايا وعروض حصرية لك ولعائلتك
          </p>
          <Link href="/register">
            <Button
              size="lg"
              className="bg-amber-500 hover:bg-amber-600 text-white h-14 text-lg px-12"
            >
              ابدأ الآن
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 px-4">
        <div className="container mx-auto text-center">
          <p>&copy; 2026 اسعاد - جميع الحقوق محفوظة</p>
        </div>
      </footer>
    </div>
  );
}
