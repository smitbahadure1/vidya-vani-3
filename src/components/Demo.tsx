import { useState } from 'react';
import { Upload, Languages, CheckCircle, Loader } from 'lucide-react';

export default function Demo() {
  const [inputText, setInputText] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('hindi');
  const [translatedText, setTranslatedText] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);

  const languages = [
    { code: 'hindi', name: 'Hindi', native: 'हिन्दी' },
    { code: 'bengali', name: 'Bengali', native: 'বাংলা' },
    { code: 'tamil', name: 'Tamil', native: 'தமிழ்' },
    { code: 'telugu', name: 'Telugu', native: 'తెలుగు' },
    { code: 'marathi', name: 'Marathi', native: 'मराठी' },
    { code: 'gujarati', name: 'Gujarati', native: 'ગુજરાતી' },
  ];

  const sampleTranslations: Record<string, string> = {
    hindi: 'कौशल विकास प्रशिक्षण में आपका स्वागत है। यह कोर्स आपको उद्योग के लिए तैयार करेगा।',
    bengali: 'দক্ষতা উন্নয়ন প্রশিক্ষণে আপনাকে স্বাগতম। এই কোর্সটি আপনাকে শিল্পের জন্য প্রস্তুত করবে।',
    tamil:
      'திறன் மேம்பாட்டு பயிற்சிக்கு உங்களை வரவேற்கிறோம். இந்த பாடநெறி உங்களை தொழில்துறைக்கு தயார்படுத்தும்.',
    telugu:
      'నైపుణ్య అభివృద్ధి శిక్షణకు స్వాగతం. ఈ కోర్సు మిమ్మల్ని పరిశ్రమ కోసం సిద్ధం చేస్తుంది.',
    marathi: 'कौशल्य विकास प्रशिक्षणात आपले स्वागत आहे. हा अभ्यासक्रम तुम्हाला उद्योगासाठी तयार करेल.',
    gujarati: 'કૌશલ્ય વિકાસ તાલીમમાં તમારું સ્વાગત છે. આ કોર્સ તમને ઉદ્યોગ માટે તૈયાર કરશે.',
  };

  const handleTranslate = () => {
    if (!inputText.trim()) return;

    setIsTranslating(true);
    setTranslatedText('');

    setTimeout(() => {
      setTranslatedText(sampleTranslations[selectedLanguage]);
      setIsTranslating(false);
    }, 1500);
  };

  const handleSampleText = () => {
    setInputText('Welcome to Skill Development Training. This course will prepare you for the industry.');
    setTranslatedText('');
  };

  return (
    <section id="demo" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Try It Out</h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the power of AI-driven translation. Enter your text and see instant
            localization.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
              {/* Input Section */}
              <div className="p-4 sm:p-6 lg:p-8">
                <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Upload className="text-blue-600" size={16} />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900">Original Content</h3>
                </div>

                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Enter your training content in English..."
                  className="w-full h-32 sm:h-40 lg:h-48 p-3 sm:p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none text-gray-700 text-sm sm:text-base"
                />

                <button
                  onClick={handleSampleText}
                  className="mt-3 sm:mt-4 text-blue-600 text-sm font-medium hover:text-blue-700 transition-colors"
                >
                  Use sample text
                </button>
              </div>

              {/* Output Section */}
              <div className="p-4 sm:p-6 lg:p-8">
                <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Languages className="text-green-600" size={16} />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900">Translated Content</h3>
                </div>

                <div className="w-full h-32 sm:h-40 lg:h-48 p-3 sm:p-4 border-2 border-gray-200 rounded-xl bg-gray-50 overflow-y-auto">
                  {isTranslating ? (
                    <div className="flex items-center justify-center h-full">
                      <Loader className="text-blue-600 animate-spin" size={24} />
                    </div>
                  ) : translatedText ? (
                    <div className="space-y-2 sm:space-y-3">
                      <div className="flex items-center gap-2 text-green-600 text-xs sm:text-sm font-medium">
                        <CheckCircle size={14} />
                        Translation Complete
                      </div>
                      <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed">{translatedText}</p>
                    </div>
                  ) : (
                    <p className="text-gray-400 text-center flex items-center justify-center h-full text-sm sm:text-base">
                      Translated text will appear here...
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-stretch sm:items-end">
                <div className="flex-1 w-full">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Target Language
                  </label>
                  <select
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value)}
                    className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-white text-sm sm:text-base"
                  >
                    {languages.map((lang) => (
                      <option key={lang.code} value={lang.code}>
                        {lang.name} ({lang.native})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="w-full sm:w-auto">
                  <button
                    onClick={handleTranslate}
                    disabled={!inputText.trim() || isTranslating}
                    className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 sm:px-8 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl text-sm sm:text-base"
                  >
                    {isTranslating ? 'Translating...' : 'Translate Now'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-12">
            <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg text-center">
              <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1 sm:mb-2">{'<2s'}</div>
              <div className="text-gray-600 text-sm sm:text-base">Average Translation Time</div>
            </div>
            <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg text-center">
              <div className="text-2xl sm:text-3xl font-bold text-green-600 mb-1 sm:mb-2">99%</div>
              <div className="text-gray-600 text-sm sm:text-base">Accuracy Rate</div>
            </div>
            <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg text-center">
              <div className="text-2xl sm:text-3xl font-bold text-orange-600 mb-1 sm:mb-2">22</div>
              <div className="text-gray-600 text-sm sm:text-base">Languages Supported</div>
            </div>
          </div>

          {/* Note */}
          <div className="mt-6 sm:mt-8 bg-blue-50 border border-blue-200 rounded-xl p-4 sm:p-6">
            <p className="text-blue-900 text-xs sm:text-sm leading-relaxed">
              <strong>Note:</strong> This is a demonstration interface showing simplified
              translation capabilities. The production system includes advanced features like video
              localization, audio dubbing, assessment translation, and full LMS integration with
              quality assurance workflows.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
