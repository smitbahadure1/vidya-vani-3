import { Target, Users, Shield } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            About the Project
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
            Bridging the language divide to make skill education accessible to every Indian
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-12 sm:mb-16">
          <div className="space-y-4 sm:space-y-6">
            <div className="bg-red-50 border-l-4 border-red-600 p-4 sm:p-6 rounded-r-xl">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">The Challenge</h3>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                India's diverse linguistic landscape creates significant barriers in skill education.
                Millions of learners struggle to access quality training content due to language
                constraints, limiting their potential and economic opportunities.
              </p>
            </div>

            <div className="bg-green-50 border-l-4 border-green-600 p-4 sm:p-6 rounded-r-xl">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed font-semibold text-base sm:text-lg">
                "Inclusive & Accessible Skill Training for All"
              </p>
              <p className="text-gray-700 leading-relaxed mt-2 sm:mt-3 text-sm sm:text-base">
                We're building an AI-powered ecosystem that automatically translates and localizes
                skill training content into all 22 official Indian languages, ensuring no learner
                is left behind.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 mt-6 lg:mt-0">
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-start gap-3 sm:gap-4 bg-white p-4 sm:p-6 rounded-xl shadow-sm">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Target className="text-blue-600" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-sm sm:text-base">Problem Statement</h4>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    Language barriers prevent millions from accessing quality skill training,
                    creating inequality in economic opportunities across regions.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4 bg-white p-4 sm:p-6 rounded-xl shadow-sm">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="text-green-600" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-sm sm:text-base">Our Solution</h4>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    Advanced AI technology that understands context, preserves technical accuracy,
                    and adapts content culturally for every Indian language.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4 bg-white p-4 sm:p-6 rounded-xl shadow-sm">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="text-orange-600" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-sm sm:text-base">Government Backed</h4>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    Powered by MSDE & NCVET, ensuring quality standards, wide reach, and
                    integration with national skill development programs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-12 text-white">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 items-center">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">Empowered By</h3>
              <p className="text-blue-100 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
                This initiative is a collaborative effort between the Ministry of Skill Development
                & Entrepreneurship (MSDE) and the National Council for Vocational Education &
                Training (NCVET).
              </p>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                <div className="bg-white/10 backdrop-blur-sm px-4 sm:px-6 py-2 sm:py-3 rounded-lg border border-white/20">
                  <span className="font-semibold text-sm sm:text-base">MSDE</span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm px-4 sm:px-6 py-2 sm:py-3 rounded-lg border border-white/20">
                  <span className="font-semibold text-sm sm:text-base">NCVET</span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm px-4 sm:px-6 py-2 sm:py-3 rounded-lg border border-white/20">
                  <span className="font-semibold text-sm sm:text-base">Skill India</span>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-white/20 mt-6 md:mt-0">
              <div className="space-y-3 sm:space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-blue-100 text-sm sm:text-base">Pan-India Reach</span>
                  <span className="font-bold text-xl sm:text-2xl">28+</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div className="bg-orange-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-blue-100 text-sm sm:text-base">Official Languages</span>
                  <span className="font-bold text-xl sm:text-2xl">22</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-blue-100 text-sm sm:text-base">Training Centers</span>
                  <span className="font-bold text-xl sm:text-2xl">15K+</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div className="bg-blue-400 h-2 rounded-full" style={{ width: '100%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
