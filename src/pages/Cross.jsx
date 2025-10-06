import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Cross = () => {
  const tips = [
    {
      icon: '👀',
      title: 'Quan sát trước',
      description: 'Xem xét vị trí các edge trắng trước khi bắt đầu xoay'
    },
    {
      icon: '⚡',
      title: 'Tối ưu di chuyển',
      description: 'Cố gắng hoàn thành Cross trong 8 nước đi hoặc ít hơn'
    },
    {
      icon: '🎯',
      title: 'Căn chỉnh màu',
      description: 'Đảm bảo màu của các edge khớp với màu trung tâm bên cạnh'
    },
    {
      icon: '🔄',
      title: 'Luyện tập nhiều',
      description: 'Thực hành Cross mỗi ngày để cải thiện tốc độ'
    }
  ];

  const examples = [
    {
      case: 'Edge trắng ở tầng trên',
      solution: "F' hoặc R' để đưa xuống, sau đó căn chỉnh",
      moves: "F' U R U' R'"
    },
    {
      case: 'Edge trắng ở tầng giữa',
      solution: 'Xoay layer chứa edge để đưa lên trên',
      moves: "R U R'"
    },
    {
      case: 'Edge trắng đã ở đúng vị trí',
      solution: 'Giữ nguyên và làm các edge khác',
      moves: '(Không cần di chuyển)'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-block bg-blue-100 dark:bg-blue-900 px-4 py-2 rounded-full text-blue-800 dark:text-blue-200 font-semibold mb-4">
            Bước 1 / 4
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6">
            Cross - Dấu Cộng Trắng ➕
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Bước đầu tiên và quan trọng nhất trong CFOP. Tạo dấu cộng trắng hoàn hảo ở mặt đáy.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Left Column - Theory */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Cross là gì? 🤔
              </h2>
              <div className="space-y-4 text-gray-700 dark:text-gray-300">
                <p>
                  <strong className="text-blue-600 dark:text-blue-400">Cross</strong> (Dấu cộng) 
                  là bước tạo một dấu cộng (+) màu trắng ở mặt đáy của Rubik, đồng thời các edge 
                  trắng phải khớp màu với các mặt trung tâm xung quanh.
                </p>
                <p>
                  Đây là nền tảng cho toàn bộ quá trình giải. Một Cross tốt sẽ giúp bạn tiết kiệm 
                  rất nhiều thời gian ở các bước sau.
                </p>
                <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 my-4">
                  <p className="text-blue-800 dark:text-blue-200 font-semibold">
                    💡 Mục tiêu: Hoàn thành Cross trong <strong>8 nước đi</strong> hoặc ít hơn
                  </p>
                </div>
                <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-4">
                  <p className="text-yellow-800 dark:text-yellow-200 font-semibold">
                    ⚠️ Lưu ý: Màu của các edge phải khớp với màu trung tâm của các mặt bên cạnh!
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Video/Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl shadow-xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Video hướng dẫn 🎥</h3>
              <div className="aspect-video bg-gray-900 rounded-xl flex items-center justify-center mb-4">
                <div className="text-center">
                  <svg className="w-20 h-20 mx-auto mb-4 opacity-50" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
                  </svg>
                  <p className="text-sm opacity-75">Video hướng dẫn chi tiết</p>
                </div>
              </div>
              <a 
                href="https://www.youtube.com/results?search_query=rubik+cross+tutorial"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-white text-blue-600 text-center py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Xem trên YouTube →
              </a>
            </div>
          </motion.div>
        </div>

        {/* Tips Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Mẹo thực hiện Cross hiệu quả ⚡
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tips.map((tip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="text-5xl mb-4">{tip.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {tip.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {tip.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Examples Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Các trường hợp thường gặp 📝
          </h2>
          <div className="space-y-4">
            {examples.map((example, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {index + 1}
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {example.case}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-3">
                      {example.solution}
                    </p>
                    <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 inline-block">
                      <code className="text-blue-800 dark:text-blue-200 font-mono font-semibold">
                        {example.moves}
                      </code>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Practice Tips */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl shadow-2xl p-8 text-white mb-12"
        >
          <h2 className="text-3xl font-bold mb-6 text-center">Lộ trình luyện tập 🎯</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">1-2 tuần</div>
              <div className="text-green-100">Học cách giải Cross cơ bản</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">2-4 tuần</div>
              <div className="text-green-100">Giảm số nước đi xuống 8-12</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">1-2 tháng</div>
              <div className="text-green-100">Làm Cross mù (không nhìn)</div>
            </div>
          </div>
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="flex justify-between items-center"
        >
          <Link to="/cfop-intro">
            <button className="px-8 py-4 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white font-semibold rounded-xl hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
              ← Quay lại CFOP
            </button>
          </Link>
          <Link to="/f2l">
            <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
              Tiếp theo: F2L →
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Cross;
