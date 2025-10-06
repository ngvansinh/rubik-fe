import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const CFOPIntro = () => {
  const steps = [
    {
      name: 'Cross',
      icon: '➕',
      description: 'Tạo dấu cộng trắng ở mặt đáy',
      color: 'from-blue-500 to-cyan-500',
      link: '/cross'
    },
    {
      name: 'F2L',
      icon: '🔄',
      description: 'First Two Layers - Hoàn thành 2 tầng đầu',
      color: 'from-green-500 to-emerald-500',
      link: '/f2l'
    },
    {
      name: 'OLL',
      icon: '🎯',
      description: 'Orientation of Last Layer - Định hướng tầng cuối',
      color: 'from-yellow-500 to-orange-500',
      link: '/oll'
    },
    {
      name: 'PLL',
      icon: '✨',
      description: 'Permutation of Last Layer - Hoán vị tầng cuối',
      color: 'from-purple-500 to-pink-500',
      link: '/pll'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6">
            Phương pháp <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">CFOP</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            CFOP (Cross, F2L, OLL, PLL) là phương pháp giải Rubik 3x3 phổ biến nhất được sử dụng bởi 
            hơn 95% speedcubers trên thế giới.
          </p>
        </motion.div>

        {/* What is CFOP */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 md:p-12 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            CFOP là gì? 🤔
          </h2>
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              CFOP (còn gọi là phương pháp Fridrich) được phát triển bởi <strong>Jessica Fridrich</strong> vào những năm 1980. 
              Đây là phương pháp speedcubing hiệu quả nhất hiện nay, cho phép giải Rubik trong vòng <strong>dưới 10 giây</strong>.
            </p>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Phương pháp chia quá trình giải thành <strong>4 bước chính</strong>, mỗi bước có các công thức (algorithms) 
              và kỹ thuật riêng biệt.
            </p>
            <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 my-6">
              <p className="text-blue-800 dark:text-blue-200 font-semibold">
                💡 Mẹo: Học CFOP cần thời gian và kiên nhẫn. Hãy thành thạo từng bước trước khi chuyển sang bước tiếp theo!
              </p>
            </div>
          </div>
        </motion.div>

        {/* History */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 rounded-3xl shadow-xl p-8 md:p-12 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Lịch sử phát triển 📜
          </h2>
          <div className="space-y-4 text-gray-700 dark:text-gray-300">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                1981
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Jessica Fridrich bắt đầu phát triển phương pháp</p>
                <p>Lúc này phương pháp còn chưa hoàn thiện</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                1997
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Công bố chính thức trên Internet</p>
                <p>Phương pháp nhanh chóng lan rộng trong cộng đồng speedcubing</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                2025
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Phương pháp phổ biến nhất thế giới</p>
                <p>Được sử dụng bởi hầu hết các kỷ lục gia thế giới</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 4 Steps Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            4 Bước của CFOP
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="relative"
              >
                <Link to={step.link}>
                  <div className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 transform hover:-translate-y-2">
                    {/* Step Number */}
                    <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-gray-800 to-gray-600 dark:from-gray-200 dark:to-gray-400 rounded-full flex items-center justify-center text-white dark:text-gray-900 font-bold text-xl shadow-lg">
                      {index + 1}
                    </div>

                    {/* Icon */}
                    <div className="text-7xl mb-4 text-center group-hover:scale-110 transition-transform duration-300">
                      {step.icon}
                    </div>

                    {/* Content */}
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 text-center">
                      {step.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-center mb-6">
                      {step.description}
                    </p>

                    {/* Gradient Bar */}
                    <div className={`h-2 rounded-full bg-gradient-to-r ${step.color} group-hover:h-3 transition-all duration-300`}></div>
                  </div>
                </Link>

                {/* Arrow (except last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <svg className="w-8 h-8 text-gray-400 dark:text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl shadow-2xl p-8 md:p-12 mb-12"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-8">
            Tổng quan về CFOP
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-extrabold text-white mb-2">4</div>
              <div className="text-blue-100 font-medium">Bước chính</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-extrabold text-white mb-2">78</div>
              <div className="text-blue-100 font-medium">Công thức tổng</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-extrabold text-white mb-2">~50</div>
              <div className="text-blue-100 font-medium">Giờ luyện tập</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-extrabold text-white mb-2">&lt;20s</div>
              <div className="text-blue-100 font-medium">Thời gian mục tiêu</div>
            </div>
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center"
        >
          <Link to="/cross">
            <button className="px-12 py-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xl font-bold rounded-2xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300">
              Bắt đầu với Cross 🚀
            </button>
          </Link>
          <p className="mt-4 text-gray-600 dark:text-gray-400">
            Bước đầu tiên trong hành trình chinh phục CFOP
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default CFOPIntro;
