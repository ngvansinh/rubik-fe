import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';
import pllData from '../data/pll.json';

const PLL = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All');

  const types = ['All', ...new Set(pllData.map(pll => pll.type))];

  const filteredPLL = pllData.filter(pll => {
    const matchesSearch = pll.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          pll.algorithm.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'All' || pll.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-block bg-purple-100 dark:bg-purple-900 px-4 py-2 rounded-full text-purple-800 dark:text-purple-200 font-semibold mb-4">
            Bước 4 / 4
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6">
            PLL - Permute Last Layer ✨
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Bước cuối cùng! Hoán vị các viên ở tầng cuối để hoàn thành Rubik.
          </p>
        </motion.div>

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            PLL là gì? 🤔
          </h2>
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              <strong className="text-purple-600 dark:text-purple-400">PLL (Permutation of Last Layer)</strong> là 
              bước cuối cùng trong CFOP, dùng để hoán vị (di chuyển) các viên ở tầng cuối về đúng vị trí.
            </p>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Sau khi hoàn thành PLL, Rubik của bạn sẽ được giải hoàn toàn! 🎉
            </p>
            <div className="grid md:grid-cols-3 gap-4 my-6">
              <div className="bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 p-4">
                <p className="text-purple-800 dark:text-purple-200 font-semibold">
                  💡 Có <strong>21 cases PLL</strong> tổng cộng
                </p>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4">
                <p className="text-blue-800 dark:text-blue-200 font-semibold">
                  🔵 <strong>13 cases</strong> hoán vị Edge
                </p>
              </div>
              <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-4">
                <p className="text-red-800 dark:text-red-200 font-semibold">
                  🔴 <strong>8 cases</strong> hoán vị Corner
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-grow">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                🔍 Tìm kiếm công thức
              </label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Nhập tên hoặc công thức..."
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
              />
            </div>

            {/* Filter */}
            <div className="md:w-64">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                🎨 Lọc theo loại
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
              >
                {types.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 text-center text-gray-600 dark:text-gray-400">
            Hiển thị <strong className="text-purple-600 dark:text-purple-400">{filteredPLL.length}</strong> / {pllData.length} công thức
          </div>
        </motion.div>

        {/* PLL Cases Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12"
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPLL.map((pll, index) => (
              <motion.div
                key={pll.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + (index * 0.05) }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all p-6 transform hover:-translate-y-1"
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-4xl">{pll.image}</div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                        {pll.name}
                      </h3>
                      <span className={`inline-block px-2 py-1 text-xs font-semibold rounded ${
                        pll.type === 'Edge' 
                          ? 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
                          : pll.type === 'Corner'
                          ? 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                          : 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200'
                      }`}>
                        {pll.type}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Algorithm */}
                <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Công thức:</p>
                  <code className="text-purple-800 dark:text-purple-200 font-mono font-semibold break-words">
                    {pll.algorithm}
                  </code>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredPLL.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Không tìm thấy công thức nào phù hợp
              </p>
            </div>
          )}
        </motion.div>

        {/* Recognition Tips */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid md:grid-cols-3 gap-6 mb-12"
        >
          <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg p-6 text-white">
            <div className="text-5xl mb-4">👁️</div>
            <h3 className="text-xl font-bold mb-2">Nhận biết nhanh</h3>
            <p className="text-blue-100">Học cách nhận biết PLL chỉ bằng 2 mặt</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl shadow-lg p-6 text-white">
            <div className="text-5xl mb-4">⚡</div>
            <h3 className="text-xl font-bold mb-2">AUF - Adjust U Face</h3>
            <p className="text-purple-100">Điều chỉnh mặt U trước và sau khi làm PLL</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl shadow-lg p-6 text-white">
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-xl font-bold mb-2">Chọn góc nhìn tốt</h3>
            <p className="text-green-100">Xoay Rubik để dễ nhận biết và thực hiện</p>
          </div>
        </motion.div>

        {/* Learning Strategy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl shadow-2xl p-8 text-white mb-12"
        >
          <h2 className="text-3xl font-bold mb-6 text-center">Chiến lược học PLL 📚</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-5xl mb-3">🎯</div>
              <div className="text-2xl font-bold mb-2">Giai đoạn 1</div>
              <div className="text-purple-100">Học 2-Look PLL (6 cases)</div>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-3">📈</div>
              <div className="text-2xl font-bold mb-2">Giai đoạn 2</div>
              <div className="text-purple-100">Thêm 8 cases phổ biến</div>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-3">🏆</div>
              <div className="text-2xl font-bold mb-2">Giai đoạn 3</div>
              <div className="text-purple-100">Hoàn thành cả 21 cases</div>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-3">⚡</div>
              <div className="text-2xl font-bold mb-2">Thành thạo</div>
              <div className="text-purple-100">Nhận biết dưới 1 giây</div>
            </div>
          </div>
        </motion.div>

        {/* Congratulations */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl shadow-2xl p-12 text-white mb-12 text-center"
        >
          <div className="text-8xl mb-6">🎉</div>
          <h2 className="text-4xl font-extrabold mb-4">
            Chúc mừng! Bạn đã hoàn thành 4 bước CFOP!
          </h2>
          <p className="text-xl text-yellow-100 mb-8">
            Bây giờ hãy luyện tập thật nhiều để cải thiện tốc độ của mình!
          </p>
          <Link to="/quiz">
            <button className="px-10 py-5 bg-white text-orange-600 font-bold rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all text-lg">
              Kiểm tra kiến thức của bạn 📝
            </button>
          </Link>
        </motion.div>

        {/* Resources */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Tài nguyên học thêm 📖
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <a 
              href="https://jperm.net/algs/pll"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-purple-50 dark:bg-purple-900/20 rounded-xl p-6 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                JPerm PLL Algorithms
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Tất cả 21 cases PLL với hình minh họa và video
              </p>
            </a>
            <a 
              href="https://www.cubeskills.com/tutorials/pll-algorithms"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-pink-50 dark:bg-pink-900/20 rounded-xl p-6 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-bold text-pink-600 dark:text-pink-400 mb-2">
                CubeSkills PLL Guide
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Hướng dẫn nhận biết và thực hiện PLL nhanh
              </p>
            </a>
          </div>
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="flex justify-between items-center"
        >
          <Link to="/oll">
            <button className="px-8 py-4 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white font-semibold rounded-xl hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
              ← Quay lại OLL
            </button>
          </Link>
          <Link to="/">
            <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
              Về trang chủ 🏠
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default PLL;
