import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Star, Calendar, Building2, MapPin, TrendingUp, FileText, Bell } from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  // Mock tender data
  const tenders = [
    {
      id: 1,
      title: "مشروع إنشاء مبنى إداري حكومي",
      authority: "وزارة الشؤون البلدية والقروية",
      category: "مقاولات",
      deadline: "2024-12-15",
      value: "5,000,000 ريال",
      location: "الرياض",
      matchScore: 95,
      status: "نشطة",
    },
    {
      id: 2,
      title: "توريد وتركيب أنظمة تقنية معلومات",
      authority: "وزارة الصحة",
      category: "تقنية معلومات",
      deadline: "2024-12-20",
      value: "3,200,000 ريال",
      location: "جدة",
      matchScore: 88,
      status: "نشطة",
    },
    {
      id: 3,
      title: "خدمات استشارية لتطوير البنية التحتية",
      authority: "هيئة النقل",
      category: "استشارات",
      deadline: "2024-12-10",
      value: "1,500,000 ريال",
      location: "الدمام",
      matchScore: 82,
      status: "نشطة",
    },
  ];

  const stats = [
    { label: "مناقصات مطابقة", value: "12", icon: TrendingUp, color: "text-primary" },
    { label: "منتهية قريباً", value: "5", icon: Calendar, color: "text-accent" },
    { label: "محفوظة", value: "8", icon: Star, color: "text-success" },
    { label: "تنبيهات جديدة", value: "3", icon: Bell, color: "text-destructive" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-l from-primary to-primary-light bg-clip-text text-transparent">
              تندرماتش
            </h1>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm">
                الإعدادات
              </Button>
              <Button variant="ghost" size="sm" onClick={() => navigate("/")}>
                تسجيل الخروج
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">مرحباً بك في لوحة التحكم</h2>
          <p className="text-muted-foreground">إليك المناقصات المطابقة لنشاط شركتك</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold">{stat.value}</p>
                    </div>
                    <div className={`${stat.color} bg-primary/10 p-3 rounded-lg`}>
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Search and Filters */}
        <div className="flex gap-4 mb-6 flex-wrap">
          <div className="flex-1 min-w-[300px]">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="ابحث في المناقصات..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pr-10"
              />
            </div>
          </div>
          <Button variant="outline">
            <Filter className="ml-2 h-4 w-4" />
            تصفية
          </Button>
        </div>

        {/* Tenders List */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold mb-4">المناقصات المطابقة ({tenders.length})</h3>
          
          {tenders.map((tender) => (
            <Card key={tender.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-xl">{tender.title}</CardTitle>
                      <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                        {tender.matchScore}% مطابقة
                      </Badge>
                    </div>
                    <CardDescription className="flex items-center gap-2">
                      <Building2 className="h-4 w-4" />
                      {tender.authority}
                    </CardDescription>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Star className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">التصنيف</p>
                    <Badge variant="secondary">{tender.category}</Badge>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">القيمة</p>
                    <p className="font-semibold">{tender.value}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1 flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      الموقع
                    </p>
                    <p className="font-semibold">{tender.location}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1 flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      آخر موعد
                    </p>
                    <p className="font-semibold">{tender.deadline}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button className="bg-gradient-to-l from-primary to-primary-light">
                    <FileText className="ml-2 h-4 w-4" />
                    عرض التفاصيل
                  </Button>
                  <Button variant="outline">تحميل المستندات</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
