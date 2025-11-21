import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/lang";
import { useTranslation } from "@/hooks/useTranslation";
import { cn } from "@/lib/utils";
import { 
  TrendingUp,
  Users,
  DollarSign,
  Heart,
  BarChart3,
  Zap,
  Cloud,
  Shield,
  Cog,
  Headphones,
  Play,
  ExternalLink
} from "lucide-react";
import { useState } from "react";

export function CRMShowcase() {
  const { dir } = useLanguage();
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('crm');

  // Statistics cards (top row)
  const statsCards = [
    {
      icon: TrendingUp,
      value: '+100%',
      label: dir === 'rtl' ? 'معدل النمو' : 'Growth Rate',
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-500'
    },
    {
      icon: BarChart3,
      value: '+85%',
      label: dir === 'rtl' ? 'نمو حجم العمليات' : 'Operations Growth',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-500'
    },
    {
      icon: DollarSign,
      value: '50%',
      label: dir === 'rtl' ? 'نمو في الإيرادات' : 'Revenue Growth',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-500'
    },
    {
      icon: Heart,
      value: '70%',
      label: dir === 'rtl' ? 'رضا العملاء' : 'Customer Satisfaction',
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-500'
    }
  ];

  // Feature cards (bottom grid)
  const featureCards = [
    {
      icon: BarChart3,
      title: dir === 'rtl' ? 'تقارير تفاعلية متقدمة' : 'Advanced Interactive Reports',
      description: dir === 'rtl' ? 'رؤى شاملة لأداء عملك بتقارير مرئية تفاعلية' : 'Comprehensive insights with interactive visual reports',
      color: 'from-pink-500 to-pink-600',
      bgColor: 'bg-pink-500'
    },
    {
      icon: Zap,
      title: dir === 'rtl' ? 'تكامل سريع وبيانات سلسة' : 'Fast Integration & Seamless Data',
      description: dir === 'rtl' ? 'اتصال سريع بأنظمتك الحالية وتبادل البيانات بسلاسة' : 'Quick connection with existing systems and smooth data exchange',
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-500'
    },
    {
      icon: Cloud,
      title: dir === 'rtl' ? 'قواعد السحابة الذكية' : 'Smart Cloud Database',
      description: dir === 'rtl' ? 'تخزين آمن ووصول سريع لبياناتك من أي مكان' : 'Secure storage and fast access to your data from anywhere',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-500'
    },
    {
      icon: Shield,
      title: dir === 'rtl' ? 'أمان بيانات متقدم' : 'Advanced Data Security',
      description: dir === 'rtl' ? 'حماية قوية لبياناتك مع أعلى معايير الأمان والخصوصية' : 'Strong protection with highest security and privacy standards',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-500'
    },
    {
      icon: Cog,
      title: dir === 'rtl' ? 'أتمتة سير العمل' : 'Workflow Automation',
      description: dir === 'rtl' ? 'أتمتة المهام المتكررة وتوفير الوقت والجهد' : 'Automate repetitive tasks and save time and effort',
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-500'
    },
    {
      icon: Headphones,
      title: dir === 'rtl' ? 'دعم فني متواصل' : 'Continuous Technical Support',
      description: dir === 'rtl' ? 'فريق دعم متخصص متاح على مدار الساعة لمساعدتك' : 'Specialized support team available 24/7 to help you',
      color: 'from-orange-600 to-orange-700',
      bgColor: 'bg-orange-600'
    }
  ];

  const tabs = [
    { id: 'crm', label: dir === 'rtl' ? 'نظام CRM' : 'CRM System' },
    { id: 'erp', label: dir === 'rtl' ? 'نظام ERP' : 'ERP System' },
    { id: 'support', label: dir === 'rtl' ? 'الدعم الفني' : 'Technical Support' }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-[#2d4a7c] via-[#3d5a8c] to-[#4d6a9c] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full">
          <svg width="60" height="60" viewBox="0 0 60 60" className="absolute top-0 left-0 fill-current text-white">
            <defs>
              <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <circle cx="30" cy="30" r="1.5" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-4xl mx-auto mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm text-white/80 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Users className="w-4 h-4" />
            {dir === 'rtl' ? 'نظام إدارة متكامل' : 'Integrated Management System'}
          </motion.div>

          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {dir === 'rtl' 
              ? 'نظام إدارة العملاء الذي نسرّع نمو أعمالك'
              : 'The CRM System That Accelerates Your Business Growth'
            }
          </motion.h2>
          <motion.p
            className="text-lg text-white/80"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            {dir === 'rtl' 
              ? 'حلول شاملة لإدارة أعمالك ومعلوماتك وعملائك، مع أفضل المعايير التقنية'
              : 'Comprehensive solutions for managing your business, data, and customers with the best technical standards'
            }
          </motion.p>
        </motion.div>

        {/* Statistics Cards (Top Row) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12">
          {statsCards.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={index}
                className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 overflow-hidden group hover:bg-white/15 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                data-testid={`stat-card-${index}`}
              >
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center mb-4",
                    stat.bgColor
                  )}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-sm text-white/70">{stat.label}</div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Tab Navigation */}
        <motion.div
          className="flex justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {tabs.map((tab, tabIndex) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "relative px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 overflow-hidden",
                activeTab === tab.id
                  ? "bg-gradient-to-r from-yellow-400 to-yellow-500 text-[#2d4a7c] shadow-lg shadow-yellow-500/30"
                  : "bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm border border-white/20"
              )}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + tabIndex * 0.1 }}
              viewport={{ once: true }}
              data-testid={`tab-${tab.id}`}
            >
              {activeTab === tab.id && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-500"
                  layoutId="activeTab"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {tab.label}
                {activeTab === tab.id && (
                  <motion.span
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", duration: 0.5 }}
                    className="w-2 h-2 bg-[#2d4a7c] rounded-full"
                  />
                )}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Feature Cards Grid (Bottom Section) */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {featureCards.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={index}
                className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all duration-500 overflow-hidden group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.02 }}
                data-testid={`feature-card-${index}`}
              >
                {/* Gradient overlay on hover */}
                <motion.div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500",
                    feature.color
                  )}
                  initial={false}
                />

                {/* Animated corner decoration */}
                <motion.div
                  className="absolute top-0 right-0 w-20 h-20 bg-white/5 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  initial={false}
                />

                {/* Icon */}
                <motion.div 
                  className="relative z-10 mb-4"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className={cn(
                    "w-14 h-14 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300",
                    feature.bgColor
                  )}>
                    <IconComponent className="w-7 h-7 text-white" />
                  </div>
                </motion.div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-white/90 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed group-hover:text-white/80 transition-colors duration-300">
                    {feature.description}
                  </p>
                </div>

                {/* Bottom indicator dot */}
                <motion.div
                  className={cn("absolute bottom-4 left-4 w-2 h-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300", feature.bgColor)}
                  initial={false}
                />
              </motion.div>
            );
          })}
        </div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <Button
            size="lg"
            className="bg-white text-[#2d4a7c] hover:bg-white/90 px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group"
            data-testid="crm-primary-cta"
          >
            <Play className={cn(
              "w-5 h-5 group-hover:scale-110 transition-transform",
              dir === 'rtl' ? 'ml-2' : 'mr-2'
            )} />
            {dir === 'rtl' ? 'ابدأ تجربتك المجانية' : 'Start Free Trial'}
          </Button>
          
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-xl transition-all duration-300 group backdrop-blur-sm"
            data-testid="crm-secondary-cta"
          >
            <ExternalLink className={cn(
              "w-5 h-5 group-hover:scale-110 transition-transform",
              dir === 'rtl' ? 'ml-2' : 'mr-2'
            )} />
            {dir === 'rtl' ? 'تواصل معنا' : 'Contact Us'}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
