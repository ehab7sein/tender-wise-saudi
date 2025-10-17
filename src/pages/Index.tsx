import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Sparkles, Target, Bell, TrendingUp } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-l from-primary to-primary-light bg-clip-text text-transparent">
            تندرماتش
          </h1>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => navigate("/auth")}>
              تسجيل الدخول
            </Button>
            <Button 
              onClick={() => navigate("/auth")}
              className="bg-gradient-to-l from-primary to-primary-light hover:opacity-90"
            >
              ابدأ الآن مجاناً
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent"></div>
        <div className="container mx-auto px-4 py-20 md:py-32 relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent-foreground px-4 py-2 rounded-full text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              <span>مدعوم بالذكاء الاصطناعي</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              اكتشف المناقصات الحكومية
              <br />
              <span className="bg-gradient-to-l from-primary to-primary-light bg-clip-text text-transparent">
                المطابقة لنشاط شركتك
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              منصة ذكية تجمع المناقصات الحكومية السعودية وتطابقها تلقائياً مع نشاط شركتك باستخدام الذكاء الاصطناعي
            </p>

            <div className="flex gap-4 justify-center flex-wrap">
              <Button 
                size="lg"
                onClick={() => navigate("/auth")}
                className="bg-gradient-to-l from-primary to-primary-light hover:opacity-90 text-lg px-8"
              >
                ابدأ الآن مجاناً
                <ArrowLeft className="mr-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => navigate("/dashboard")}
              >
                عرض تجريبي
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-12">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">+500</div>
                <div className="text-sm text-muted-foreground mt-1">مناقصة نشطة</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">+200</div>
                <div className="text-sm text-muted-foreground mt-1">شركة مسجلة</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">95%</div>
                <div className="text-sm text-muted-foreground mt-1">دقة المطابقة</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              لماذا تندرماتش؟
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              نوفر لك الوقت والجهد في البحث عن المناقصات المناسبة
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="bg-card p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">مطابقة ذكية</h3>
              <p className="text-muted-foreground">
                يطابق الذكاء الاصطناعي المناقصات مع نشاط شركتك تلقائياً
              </p>
            </div>

            <div className="bg-card p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">تحديثات فورية</h3>
              <p className="text-muted-foreground">
                احصل على إشعارات فورية عند نشر مناقصات جديدة تناسبك
              </p>
            </div>

            <div className="bg-card p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Bell className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">تنبيهات مخصصة</h3>
              <p className="text-muted-foreground">
                اضبط التنبيهات حسب تفضيلاتك واحصل على ما يهمك فقط
              </p>
            </div>

            <div className="bg-card p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">تقارير تفصيلية</h3>
              <p className="text-muted-foreground">
                احصل على تحليلات وتقارير تساعدك في اتخاذ القرار
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-gradient-to-l from-primary to-primary-light rounded-2xl p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              جاهز للبدء؟
            </h2>
            <p className="text-xl mb-8 opacity-90">
              سجل الآن واحصل على أول 30 يوم مجاناً
            </p>
            <Button 
              size="lg"
              onClick={() => navigate("/auth")}
              className="bg-white text-primary hover:bg-white/90 text-lg px-8"
            >
              ابدأ الآن
              <ArrowLeft className="mr-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 bg-secondary/30">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2024 تندرماتش. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
