import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';

const F2L = () => {
  const [selectedCase, setSelectedCase] = useState(null);

  const f2lCases = [
    {
      id: 1,
      name: 'Case 1: Corner & Edge cùng ở trên',
      image: '🔴🔵',
      algorithm: "U (R U' R')",
      description: 'Corner và Edge đều ở tầng trên, cùng hướng'
    },
    {
      id: 2,
      name: 'Case 2: Corner trên, Edge giữa',
      image: '🔴🟢',
      algorithm: "(R U R' U') (R U R')",
      description: 'Corner ở trên, Edge ở tầng giữa'
    },
    {
      id: 3,
      name: 'Case 3: Split Pair',
      image: '🔵🟡',
      algorithm: "U' (R U' R' U) (R U' R')",
      description: 'Corner và Edge tách biệt nhau'
    },
    {
      id: 4,
      name: 'Case 4: Corner dưới, Edge trên',
      image: '🟢🔴',
      algorithm: "y' (R' U' R) (U R' U' R)",
      description: 'Corner đã ở dưới, Edge ở trên'
    }
  ];

  const tips = [
    {
      icon: '👁️',
      title: 'Nhận biết nhanh',
      description: 'Học cách nhận biết các trường hợp F2L chỉ bằng mắt'
    },
    {
      icon: '🔄',
      title: 'Look-ahead',
      description: 'Trong khi làm cặp này, quan sát cặp tiếp theo'
    },
    {
      icon: '⚡',
      title: 'Fingertricks',
      description: 'Sử dụng kỹ thuật ngón tay để tăng tốc độ'
    },
    {
      icon: '🎯',
      title: 'Không cube rotation',
      description: 'Cố gắng giảm thiểu việc xoay Rubik'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-block bg-green-100 dark:bg-green-900 px-4 py-2 rounded-full text-green-800 dark:text-green-200 font-semibold mb-4">
            Bước 2 / 4
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6">
            F2L - First Two Layers 🔄
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Hoàn thành 2 tầng đầu tiên bằng cách ghép các cặp Corner-Edge một cách hiệu quả.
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
            F2L là gì? 🤔
          </h2>
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              <strong className="text-green-600 dark:text-green-400">F2L (First Two Layers)</strong> là 
              phần khó nhất và tốn thời gian nhất trong CFOP, chiếm khoảng <strong>50-60%</strong> thời gian 
              giải tổng thể.
            </p>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Thay vì giải từng tầng một, F2L kết hợp việc giải corner và edge cùng lúc thành các 
              <strong> cặp (pairs)</strong>, sau đó đưa chúng vào đúng vị trí.
            </p>
            <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4 my-4">
              <p className="text-green-800 dark:text-green-200 font-semibold">
                💡 Mục tiêu: Có <strong>41 trường hợp F2L</strong> cơ bản, nhưng bạn chỉ cần học 4-6 case phổ biến nhất để bắt đầu!
              </p>
            </div>
          </div>
        </motion.div>

        {/* Basic Concept */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid md:grid-cols-3 gap-6 mb-12"
        >
          <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl shadow-lg p-6 text-white">
            <div className="text-5xl mb-4">1️⃣</div>
            <h3 className="text-xl font-bold mb-2">Tìm cặp</h3>
            <p className="text-green-100">Tìm Corner và Edge cùng màu</p>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg p-6 text-white">
            <div className="text-5xl mb-4">2️⃣</div>
            <h3 className="text-xl font-bold mb-2">Ghép cặp</h3>
            <p className="text-blue-100">Đưa chúng lại gần nhau</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl shadow-lg p-6 text-white">
            <div className="text-5xl mb-4">3️⃣</div>
            <h3 className="text-xl font-bold mb-2">Chèn vào slot</h3>
            <p className="text-purple-100">Đưa cặp vào đúng vị trí</p>
          </div>
        </motion.div>

        {/* F2L Cases */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
            4 Trường hợp F2L cơ bản 📚
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {f2lCases.map((f2lCase, index) => (
              <motion.div
                key={f2lCase.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                onClick={() => setSelectedCase(f2lCase.id === selectedCase ? null : f2lCase.id)}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 cursor-pointer hover:shadow-2xl transition-all transform hover:-translate-y-1"
              >
                <div className="flex items-start space-x-4">
                  <div className="text-6xl">{f2lCase.image}</div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {f2lCase.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-3">
                      {f2lCase.description}
                    </p>
                    {selectedCase === f2lCase.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 mt-4"
                      >
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Công thức:</p>
                        <code className="text-green-800 dark:text-green-200 font-mono font-bold text-lg">
                          {f2lCase.algorithm}
                        </code>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-gray-600 dark:text-gray-400 mt-6">
            💡 Click vào mỗi case để xem công thức chi tiết
          </p>
        </motion.div>

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Mẹo thực hành F2L hiệu quả ⚡
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tips.map((tip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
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

        {/* Learning Path */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl shadow-2xl p-8 text-white mb-12"
        >
          <h2 className="text-3xl font-bold mb-6 text-center">Lộ trình học F2L 🎯</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">Tuần 1-2</div>
              <div className="text-green-100">Học 4 case cơ bản</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">Tuần 3-4</div>
              <div className="text-green-100">Thêm 10 case phổ biến</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">Tháng 2-3</div>
              <div className="text-green-100">Học hết 41 cases</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">Tháng 4+</div>
              <div className="text-green-100">Thành thạo look-ahead</div>
            </div>
          </div>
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
              href="https://jperm.net/algs/f2l"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                JPerm F2L Algorithms
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Tất cả 41 cases F2L với hình minh họa và video
              </p>
            </a>
            <a 
              href="https://www.cubeskills.com/tutorials/f2l"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-green-50 dark:bg-green-900/20 rounded-xl p-6 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-bold text-green-600 dark:text-green-400 mb-2">
                CubeSkills F2L Tutorial
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Video hướng dẫn chi tiết từ Feliks Zemdegs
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
          <Link to="/cross">
            <button className="px-8 py-4 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white font-semibold rounded-xl hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
              ← Quay lại Cross
            </button>
          </Link>
          <Link to="/oll">
            <button className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
              Tiếp theo: OLL →
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default F2L;
