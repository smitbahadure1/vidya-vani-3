import { Heart, TrendingUp, Users as Users2, Globe as Globe2, Award, Zap } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: Heart,
      title: 'True Inclusivity',
      description:
        'Every learner, regardless of their native language, can access quality skill training in a language they understand and feel comfortable with.',
      stats: '22 Languages',
      color: 'red',
    },
    {
      icon: Zap,
      title: 'Speed & Efficiency',
      description:
        'Automated AI translation is 10x faster than manual localization, enabling rapid content deployment across all regions simultaneously.',
      stats: '10x Faster',
      color: 'yellow',
    },
    {
      icon: TrendingUp,
      title: 'Cost-Effective',
      description:
        'Reduce localization costs by up to 95% compared to traditional translation services while maintaining high quality standards.',
      stats: '95% Savings',
      color: 'green',
    },
    {
      icon: Users2,
      title: 'Enhanced Engagement',
      description:
        'Learners show 3x higher completion rates when training is delivered in their native language, improving skill acquisition outcomes.',
      stats: '3x Completion',
      color: 'blue',
    },
    {
      icon: Globe2,
      title: 'Pan-India Reach',
      description:
        'Instantly expand your training programs to all states and territories, reaching millions of learners across diverse regions.',
      stats: '28+ States',
      color: 'teal',
    },
    {
      icon: Award,
      title: 'Quality Assurance',
      description:
        'Maintain consistent quality across all languages with AI-powered accuracy checks and domain-specific terminology preservation.',
      stats: '99% Accuracy',
      color: 'orange',
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { gradient: string; text: string; badge: string }> = {
      red: {
        gradient: 'from-red-50 to-red-100',
        text: 'text-red-600',
        badge: 'bg-red-100 text-red-700',
      },
      yellow: {
        gradient: 'from-amber-50 to-amber-100',
        text: 'text-amber-600',
        badge: 'bg-amber-100 text-amber-700',
      },
      green: {
        gradient: 'from-green-50 to-green-100',
        text: 'text-green-600',
        badge: 'bg-green-100 text-green-700',
      },
      blue: {
        gradient: 'from-blue-50 to-blue-100',
        text: 'text-blue-600',
        badge: 'bg-blue-100 text-blue-700',
      },
      teal: {
        gradient: 'from-teal-50 to-teal-100',
        text: 'text-teal-600',
        badge: 'bg-teal-100 text-teal-700',
      },
      orange: {
        gradient: 'from-orange-50 to-orange-100',
        text: 'text-orange-600',
        badge: 'bg-orange-100 text-orange-700',
      },
    };
    return colors[color] || colors.blue;
  };

  return (
    <section id="benefits" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Key Benefits</h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
            Transforming skill education through intelligent localization
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {benefits.map((benefit, index) => {
            const colors = getColorClasses(benefit.color);
            const Icon = benefit.icon;

            return (
              <div
                key={index}
                className="group bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div
                  className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br ${colors.gradient} rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform`}
                >
                  <Icon className={colors.text} size={24} />
                </div>

                <div className="mb-3 sm:mb-4">
                  <span
                    className={`${colors.badge} text-xs font-bold px-2 sm:px-3 py-1 rounded-full`}
                  >
                    {benefit.stats}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{benefit.description}</p>
              </div>
            );
          })}
        </div>

        {/* Impact Metrics */}
        <div className="mt-12 sm:mt-16 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12">
          <div className="text-center mb-8 sm:mb-12">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3 sm:mb-4">Real Impact</h3>
            <p className="text-blue-100 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
              Measurable outcomes that demonstrate the transformative power of inclusive education
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-white/20 text-center">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-1 sm:mb-2">100M+</div>
              <div className="text-blue-100 text-sm sm:text-base">Potential Learners</div>
              <div className="text-blue-200 text-xs sm:text-sm mt-1 sm:mt-2">Across all states</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-white/20 text-center">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-1 sm:mb-2">15K+</div>
              <div className="text-blue-100 text-sm sm:text-base">Training Centers</div>
              <div className="text-blue-200 text-xs sm:text-sm mt-1 sm:mt-2">Ready to integrate</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-white/20 text-center">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-1 sm:mb-2">500+</div>
              <div className="text-blue-100 text-sm sm:text-base">Skill Courses</div>
              <div className="text-blue-200 text-xs sm:text-sm mt-1 sm:mt-2">Being localized</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-white/20 text-center">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-1 sm:mb-2">₹1000Cr+</div>
              <div className="text-blue-100 text-sm sm:text-base">Cost Savings</div>
              <div className="text-blue-200 text-xs sm:text-sm mt-1 sm:mt-2">Annual projection</div>
            </div>
          </div>
        </div>

        {/* Testimonial Style Quote */}
        <div className="mt-12 sm:mt-16 bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-12 shadow-xl border-l-4 border-blue-600">
          <div className="flex items-start gap-4 sm:gap-6">
            <div className="text-4xl sm:text-5xl lg:text-6xl text-blue-600 leading-none flex-shrink-0">"</div>
            <div>
              <p className="text-lg sm:text-xl lg:text-2xl text-gray-700 leading-relaxed mb-4 sm:mb-6">
                Language should never be a barrier to learning. With this AI-powered localization
                engine, we're ensuring that every Indian, in every corner of our nation, has equal
                access to quality skill training that can transform their lives and livelihoods.
              </p>
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center text-white font-bold text-sm sm:text-lg lg:text-xl">
                  MSDE
                </div>
                <div>
                  <div className="font-bold text-gray-900 text-sm sm:text-base">
                    Ministry of Skill Development & Entrepreneurship
                  </div>
                  <div className="text-gray-600 text-xs sm:text-sm">Government of India</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
