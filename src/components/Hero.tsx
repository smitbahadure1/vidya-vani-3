import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  const scrollToDemo = () => {
    document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="pt-20 bg-gradient-to-br from-blue-50 via-white to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6 sm:space-y-8">
            <div className="inline-block">
              <span className="bg-blue-100 text-blue-800 text-xs sm:text-sm font-semibold px-3 sm:px-4 py-2 rounded-full">
                Government of India Initiative
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Breaking Language Barriers in{' '}
              <span className="text-blue-600">Skill Education</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed">
              Empowering millions of learners across India with AI-powered multilingual content
              localization for inclusive and accessible skill training in all 22 official languages.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button
                onClick={scrollToAbout}
                className="group bg-blue-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold hover:bg-blue-700 transition-all hover:shadow-lg hover:scale-105 flex items-center justify-center gap-2"
              >
                Learn More
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={scrollToDemo}
                className="group bg-white text-blue-600 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold border-2 border-blue-600 hover:bg-blue-50 transition-all hover:shadow-lg flex items-center justify-center gap-2"
              >
                <Play size={18} className="group-hover:scale-110 transition-transform" />
                Try Demo
              </button>
            </div>

            <div className="flex items-center justify-between sm:justify-start sm:gap-6 lg:gap-8 pt-4">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-blue-600">22</div>
                <div className="text-xs sm:text-sm text-gray-600">Languages</div>
              </div>
              <div className="h-8 sm:h-12 w-px bg-gray-300"></div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-green-600">100%</div>
                <div className="text-xs sm:text-sm text-gray-600">Inclusive</div>
              </div>
              <div className="h-8 sm:h-12 w-px bg-gray-300"></div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-orange-600">AI-Powered</div>
                <div className="text-xs sm:text-sm text-gray-600">Technology</div>
              </div>
            </div>
          </div>

          <div className="relative mt-8 lg:mt-0">
            <div className="relative bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-2xl">
              <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-16 h-16 sm:w-24 sm:h-24 bg-orange-500 rounded-full opacity-20 blur-2xl"></div>
              <div className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 w-20 h-20 sm:w-32 sm:h-32 bg-green-500 rounded-full opacity-20 blur-2xl"></div>

              <div className="relative space-y-3 sm:space-y-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-xl p-4 sm:p-6 border border-white/20">
                  <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                    <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-white/90 text-xs sm:text-sm font-medium">English → Hindi</span>
                  </div>
                  <p className="text-white text-sm sm:text-base lg:text-lg">Welcome to Skill Training</p>
                  <p className="text-blue-200 text-sm sm:text-base lg:text-lg mt-1 sm:mt-2">कौशल प्रशिक्षण में आपका स्वागत है</p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-xl p-4 sm:p-6 border border-white/20">
                  <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                    <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-white/90 text-xs sm:text-sm font-medium">English → Tamil</span>
                  </div>
                  <p className="text-white text-sm sm:text-base lg:text-lg">Learn New Skills Today</p>
                  <p className="text-blue-200 text-sm sm:text-base lg:text-lg mt-1 sm:mt-2">இன்று புதிய திறன்களைக் கற்றுக்கொள்ளுங்கள்</p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-xl p-4 sm:p-6 border border-white/20">
                  <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                    <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-white/90 text-xs sm:text-sm font-medium">English → Bengali</span>
                  </div>
                  <p className="text-white text-sm sm:text-base lg:text-lg">Build Your Future</p>
                  <p className="text-blue-200 text-sm sm:text-base lg:text-lg mt-1 sm:mt-2">আপনার ভবিষ্যৎ তৈরি করুন</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
