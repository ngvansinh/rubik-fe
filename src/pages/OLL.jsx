import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';
import ollData from '../data/oll.json';

const OLL = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All');

  const types = ['All', ...new Set(ollData.map(oll => oll.type))];

  const filteredOLL = ollData.filter(oll => {
    const matchesSearch = oll.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          oll.algorithm.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'All' || oll.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-block bg-yellow-100 dark:bg-yellow-900 px-4 py-2 rounded-full text-yellow-800 dark:text-yellow-200 font-semibold mb-4">
            Bước 3 / 4
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6">
            OLL - Orient Last Layer 🎯
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Định hướng tất cả các mặt vàng lên trên. Có 57 trường hợp OLL trong tổng số.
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
            OLL là gì? 🤔
          </h2>
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              <strong className="text-yellow-600 dark:text-yellow-400">OLL (Orientation of Last Layer)</strong> là 
              bước định hướng tất cả các mặt vàng (hoặc màu của tầng cuối) hướng lên trên.
            </p>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Sau bước này, toàn bộ mặt trên sẽ đều có màu vàng, nhưng các viên có thể chưa ở đúng vị trí.
            </p>
            <div className="grid md:grid-cols-2 gap-4 my-6">
              <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-4">
                <p className="text-yellow-800 dark:text-yellow-200 font-semibold">
                  💡 Có <strong>57 cases OLL</strong> trong tổng số
                </p>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4">
                <p className="text-green-800 dark:text-green-200 font-semibold">
                  ✅ Học <strong>10 cases phổ biến</strong> nhất trước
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
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 transition-all"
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
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 transition-all"
              >
                {types.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 text-center text-gray-600 dark:text-gray-400">
            Hiển thị <strong className="text-yellow-600 dark:text-yellow-400">{filteredOLL.length}</strong> / {ollData.length} công thức
          </div>
        </motion.div>

        {/* OLL Cases Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12"
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredOLL.map((oll, index) => (
              <motion.div
                key={oll.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + (index * 0.05) }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all p-6 transform hover:-translate-y-1"
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-4xl">{oll.image}</div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                        {oll.name}
                      </h3>
                      <span className="inline-block px-2 py-1 text-xs font-semibold bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 rounded">
                        {oll.type}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Algorithm */}
                <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Công thức:</p>
                  <code className="text-yellow-800 dark:text-yellow-200 font-mono font-semibold break-words">
                    {oll.algorithm}
                  </code>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredOLL.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Không tìm thấy công thức nào phù hợp
              </p>
            </div>
          )}
        </motion.div>

        {/* Learning Tips */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl shadow-2xl p-8 text-white mb-12"
        >
          <h2 className="text-3xl font-bold mb-6 text-center">Chiến lược học OLL 📚</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-5xl mb-3">🎯</div>
              <div className="text-2xl font-bold mb-2">Giai đoạn 1</div>
              <div className="text-yellow-100">Học 2-Look OLL (10 cases)</div>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-3">📈</div>
              <div className="text-2xl font-bold mb-2">Giai đoạn 2</div>
              <div className="text-yellow-100">Học thêm 20 cases phổ biến</div>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-3">🏆</div>
              <div className="text-2xl font-bold mb-2">Giai đoạn 3</div>
              <div className="text-yellow-100">Hoàn thành cả 57 cases</div>
            </div>
          </div>
        </motion.div>

        {/* Resources */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Tài nguyên học thêm 📖
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <a 
              href="https://jperm.net/algs/oll"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-6 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">
                JPerm OLL Algorithms
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Tất cả 57 cases OLL với hình minh họa chi tiết
              </p>
            </a>
            <a 
              href="https://www.cubeskills.com/tutorials/oll-algorithms"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-orange-50 dark:bg-orange-900/20 rounded-xl p-6 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-bold text-orange-600 dark:text-orange-400 mb-2">
                CubeSkills OLL Guide
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Video hướng dẫn từ các chuyên gia
              </p>
            </a>
          </div>
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex justify-between items-center"
        >
          <Link to="/f2l">
            <button className="px-8 py-4 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white font-semibold rounded-xl hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
              ← Quay lại F2L
            </button>
          </Link>
          <Link to="/pll">
            <button className="px-8 py-4 bg-gradient-to-r from-yellow-600 to-orange-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
              Tiếp theo: PLL →
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default OLL;
