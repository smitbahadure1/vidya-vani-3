import { Upload, Brain, Rocket, ArrowRight } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: Upload,
      title: 'Upload Content',
      description:
        'Training providers upload their course materials - documents, videos, audio, presentations, or assessments.',
      color: 'blue',
    },
    {
      icon: Brain,
      title: 'AI Translation & Adaptation',
      description:
        'Our AI engine processes the content, translates it accurately, adapts cultural context, and maintains technical precision.',
      color: 'green',
    },
    {
      icon: Rocket,
      title: 'LMS Integration',
      description:
        'Localized content is automatically deployed to your LMS platform, ready for learners to access in their preferred language.',
      color: 'orange',
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; border: string; text: string }> = {
      blue: { bg: 'bg-blue-600', border: 'border-blue-600', text: 'text-blue-600' },
      green: { bg: 'bg-green-600', border: 'border-green-600', text: 'text-green-600' },
      orange: { bg: 'bg-orange-600', border: 'border-orange-600', text: 'text-orange-600' },
    };
    return colors[color] || colors.blue;
  };

  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">How It Works</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Three simple steps to transform your content into multilingual learning experiences
          </p>
        </div>

        <div className="relative">
          {/* Connection Lines - Desktop */}
          <div className="hidden lg:block absolute top-1/4 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-green-200 to-orange-200 z-0"></div>

          <div className="grid lg:grid-cols-3 gap-8 relative z-10">
            {steps.map((step, index) => {
              const colors = getColorClasses(step.color);
              const Icon = step.icon;

              return (
                <div key={index} className="relative">
                  {/* Step Number Badge */}
                  <div className="flex justify-center mb-6">
                    <div
                      className={`w-16 h-16 ${colors.bg} rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg`}
                    >
                      {index + 1}
                    </div>
                  </div>

                  {/* Card */}
                  <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border-2 border-gray-100 hover:border-gray-200">
                    <div className="flex justify-center mb-6">
                      <div
                        className={`w-20 h-20 bg-gradient-to-br ${
                          step.color === 'blue'
                            ? 'from-blue-50 to-blue-100'
                            : step.color === 'green'
                            ? 'from-green-50 to-green-100'
                            : 'from-orange-50 to-orange-100'
                        } rounded-2xl flex items-center justify-center`}
                      >
                        <Icon className={colors.text} size={40} />
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-center">
                      {step.description}
                    </p>
                  </div>

                  {/* Arrow - Desktop Only */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:flex absolute top-12 -right-8 items-center justify-center">
                      <ArrowRight className="text-gray-300" size={48} />
                    </div>
                  )}

                  {/* Arrow - Mobile Only */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden flex justify-center my-6">
                      <ArrowRight className="text-gray-300 rotate-90" size={40} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Additional Info Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 lg:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="text-white">
              <h3 className="text-3xl font-bold mb-4">Fast & Efficient</h3>
              <p className="text-blue-100 leading-relaxed mb-6">
                Our AI-powered pipeline processes content in minutes, not weeks. What traditionally
                took months of manual translation work now happens automatically while you focus on
                creating great training content.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-blue-50">Automated quality assurance checks</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-blue-50">Real-time processing status tracking</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-blue-50">Version control and content updates</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="text-4xl font-bold text-white mb-2">10x</div>
                <div className="text-blue-100 text-sm">Faster than manual translation</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="text-4xl font-bold text-white mb-2">95%</div>
                <div className="text-blue-100 text-sm">Cost reduction</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="text-4xl font-bold text-white mb-2">24/7</div>
                <div className="text-blue-100 text-sm">Automated processing</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="text-4xl font-bold text-white mb-2">100%</div>
                <div className="text-blue-100 text-sm">Quality consistency</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
