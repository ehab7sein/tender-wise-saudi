import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

const Pricing = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState<string | null>(null);

  const plans = [
    {
      id: "free",
      name: "مجاني",
      price: "0",
      features: [
        "مطابقة عطاءات أساسية",
        "عرض حتى 10 عطاءات شهرياً",
        "إشعارات أسبوعية",
        "دعم البريد الإلكتروني",
      ],
    },
    {
      id: "pro",
      name: "احترافي",
      price: "99",
      popular: true,
      features: [
        "مطابقة عطاءات متقدمة بالذكاء الاصطناعي",
        "عطاءات غير محدودة",
        "إشعارات فورية",
        "تقارير تفصيلية",
        "وصول مبكر للعطاءات",
        "دعم ذو أولوية",
      ],
    },
    {
      id: "enterprise",
      name: "مؤسسات",
      price: "تواصل معنا",
      features: [
        "كل مميزات الاحترافي",
        "حلول مخصصة",
        "مدير حساب مخصص",
        "تدريب الفريق",
        "تكامل مع أنظمتك",
        "SLA مضمون",
      ],
    },
  ];

  const handleSubscribe = async (planId: string) => {
    setLoading(planId);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast({
          title: "يجب تسجيل الدخول",
          description: "يرجى تسجيل الدخول أولاً للاشتراك",
          variant: "destructive",
        });
        navigate("/auth");
        return;
      }

      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Create or update subscription
      const { error: subError } = await supabase
        .from("subscriptions")
        .upsert({
          user_id: user.id,
          plan: planId as "free" | "pro" | "enterprise",
          status: "active",
          expires_at: planId === "free" ? null : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        } as any);

      if (subError) throw subError;

      toast({
        title: "تم الاشتراك بنجاح! 🎉",
        description: `تم تفعيل الباقة ${plans.find(p => p.id === planId)?.name}`,
      });

      navigate("/dashboard");
    } catch (error: any) {
      toast({
        title: "حدث خطأ",
        description: error.message || "فشل الاشتراك، يرجى المحاولة مرة أخرى",
        variant: "destructive",
      });
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/95">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            اختر الباقة المناسبة لك
          </h1>
          <p className="text-muted-foreground text-lg">
            ابدأ مجاناً وقم بالترقية عندما تحتاج المزيد
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className={`relative ${
                plan.popular
                  ? "border-primary shadow-lg shadow-primary/20 scale-105"
                  : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                  الأكثر شعبية
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription>
                  <span className="text-4xl font-bold text-foreground">
                    {plan.price === "تواصل معنا" ? plan.price : `${plan.price} ريال`}
                  </span>
                  {plan.price !== "تواصل معنا" && (
                    <span className="text-muted-foreground">/شهر</span>
                  )}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full"
                  variant={plan.popular ? "default" : "outline"}
                  onClick={() => handleSubscribe(plan.id)}
                  disabled={loading === plan.id || plan.id === "enterprise"}
                >
                  {loading === plan.id
                    ? "جاري المعالجة..."
                    : plan.id === "enterprise"
                    ? "تواصل معنا"
                    : plan.id === "free"
                    ? "ابدأ مجاناً"
                    : "اشترك الآن"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pricing;
