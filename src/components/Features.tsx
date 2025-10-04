import {
  Languages,
  BookOpen,
  Mic,
  Volume2,
  GraduationCap,
  Globe,
  Video,
  FileText,
} from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Languages,
      title: 'AI-Powered Translation',
      description:
        'Advanced neural networks translate text, audio, and video content with context-aware accuracy across all 22 Indian languages.',
      color: 'blue',
    },
    {
      icon: BookOpen,
      title: 'Domain-Specific Vocabulary',
      description:
        'Specialized vocabulary banks for technical trades, healthcare, IT, and other skill domains ensure precise terminology.',
      color: 'green',
    },
    {
      icon: Mic,
      title: 'Speech-to-Text',
      description:
        'Convert spoken lectures and demonstrations into text in multiple languages, making content accessible to all learners.',
      color: 'orange',
    },
    {
      icon: Volume2,
      title: 'Text-to-Speech',
      description:
        'Natural-sounding voice synthesis in regional languages brings written content to life for audio-based learning.',
      color: 'red',
    },
    {
      icon: Video,
      title: 'Video Localization',
      description:
        'Automated subtitle generation, dubbing, and on-screen text translation for comprehensive video content adaptation.',
      color: 'indigo',
    },
    {
      icon: FileText,
      title: 'Assessment Translation',
      description:
        'Translate quizzes, tests, and certification exams while maintaining question integrity and difficulty levels.',
      color: 'teal',
    },
    {
      icon: GraduationCap,
      title: 'LMS Integration',
      description:
        'Seamless integration with existing Learning Management Systems and Skill India platforms for easy deployment.',
      color: 'yellow',
    },
    {
      icon: Globe,
      title: 'Cultural Adaptation',
      description:
        'Content is not just translated but culturally adapted with relevant examples, idioms, and context for each region.',
      color: 'pink',
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; icon: string }> = {
      blue: { bg: 'bg-blue-50', text: 'text-blue-600', icon: 'bg-blue-100' },
      green: { bg: 'bg-green-50', text: 'text-green-600', icon: 'bg-green-100' },
      orange: { bg: 'bg-orange-50', text: 'text-orange-600', icon: 'bg-orange-100' },
      red: { bg: 'bg-red-50', text: 'text-red-600', icon: 'bg-red-100' },
      indigo: { bg: 'bg-blue-50', text: 'text-blue-700', icon: 'bg-blue-100' },
      teal: { bg: 'bg-teal-50', text: 'text-teal-600', icon: 'bg-teal-100' },
      yellow: { bg: 'bg-amber-50', text: 'text-amber-600', icon: 'bg-amber-100' },
      pink: { bg: 'bg-rose-50', text: 'text-rose-600', icon: 'bg-rose-100' },
    };
    return colors[color] || colors.blue;
  };

  return (
    <section id="features" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Powerful Features
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive AI capabilities designed specifically for skill education localization
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {features.map((feature, index) => {
            const colors = getColorClasses(feature.color);
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="group bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className={`w-12 h-12 sm:w-14 sm:h-14 ${colors.icon} rounded-lg sm:rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform`}
                >
                  <Icon className={colors.text} size={24} />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{feature.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 sm:mt-16 bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-lg">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8 text-center">
            Supported Languages
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
            {[
              'Hindi',
              'Bengali',
              'Telugu',
              'Marathi',
              'Tamil',
              'Gujarati',
              'Urdu',
              'Kannada',
              'Odia',
              'Malayalam',
              'Punjabi',
              'Assamese',
              'Maithili',
              'Sanskrit',
              'Konkani',
              'Nepali',
              'Manipuri',
              'Sindhi',
              'Dogri',
              'Kashmiri',
              'Santali',
              'Bodo',
            ].map((language, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-lg p-2 sm:p-3 text-center font-medium text-gray-700 hover:shadow-md transition-shadow text-sm sm:text-base"
              >
                {language}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
