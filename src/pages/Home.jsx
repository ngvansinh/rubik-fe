import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Suspense } from 'react';

// Simple 3D Rubik Cube Component
function RubikCube() {
  const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff8800', '#ffffff'];
  
  return (
    <group>
      {/* Center cube */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.8, 2.8, 2.8]} />
        <meshStandardMaterial color="#333" />
      </mesh>
      
      {/* Create 3x3x3 smaller cubes */}
      {[-1, 0, 1].map((x) =>
        [-1, 0, 1].map((y) =>
          [-1, 0, 1].map((z) => (
            <mesh key={`${x}-${y}-${z}`} position={[x * 1, y * 1, z * 1]}>
              <boxGeometry args={[0.9, 0.9, 0.9]} />
              <meshStandardMaterial 
                color={colors[Math.floor(Math.random() * colors.length)]} 
              />
            </mesh>
          ))
        )
      )}
    </group>
  );
}

const Home = () => {
  const features = [
    {
      icon: '📋',
      title: 'Cross',
      description: 'Học cách tạo dấu cộng trắng - Bước đầu tiên quan trọng',
      link: '/cross',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: '🔄',
      title: 'F2L',
      description: 'Hoàn thành 2 tầng đầu tiên một cách hiệu quả',
      link: '/f2l',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: '🎯',
      title: 'OLL',
      description: 'Định hướng tầng cuối với 57 công thức',
      link: '/oll',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: '✨',
      title: 'PLL',
      description: 'Hoán vị tầng cuối - Hoàn thiện Rubik',
      link: '/pll',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
                Học CFOP
                <span className="block text-primary-500 mt-2">
                  Giải Rubik 3x3
                </span>
              </h1>
              
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                Phương pháp CFOP là phương pháp speedcubing phổ biến nhất thế giới. 
                Học từng bước một cách trực quan và dễ hiểu.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/cfop-intro">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-3 bg-primary-500 text-white font-medium rounded-lg shadow-md hover:bg-primary-600 hover:shadow-lg transition-all duration-200"
                  >
                    Bắt đầu học ngay 🚀
                  </motion.button>
                </Link>
                
                <Link to="/quiz">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-3 bg-white dark:bg-gray-700 text-gray-700 dark:text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200 border border-gray-300 dark:border-gray-600"
                  >
                    Kiểm tra kiến thức 📝
                  </motion.button>
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-500">4</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Bước học</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-500">78</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Công thức</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-500">∞</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Thực hành</div>
                </div>
              </div>
            </motion.div>

            {/* Right Content - 3D Rubik Cube */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-80 md:h-96"
            >
              <Canvas camera={{ position: [5, 5, 5], fov: 50 }}>
                <Suspense fallback={null}>
                  <ambientLight intensity={0.5} />
                  <directionalLight position={[10, 10, 5]} intensity={1} />
                  <RubikCube />
                  <OrbitControls 
                    autoRotate 
                    autoRotateSpeed={1.5}
                    enableZoom={false}
                  />
                </Suspense>
              </Canvas>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              4 Bước CFOP
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Từ người mới bắt đầu đến speedcuber chuyên nghiệp
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link to={feature.link}>
                  <div className="group bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200 border border-gray-200 dark:border-gray-700 h-full">
                    <div className="text-4xl mb-4">{feature.icon}</div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">
                      {feature.description}
                    </p>
                    
                    <div className="flex items-center text-primary-500 font-medium text-sm">
                      Học ngay
                      <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Sẵn sàng trở thành Speedcuber?
            </h2>
            <p className="text-lg text-blue-50 mb-8">
              Hãy bắt đầu hành trình chinh phục Rubik 3x3 ngay hôm nay!
            </p>
            <Link to="/cfop-intro">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-3 bg-white text-primary-600 font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
              >
                Khám phá CFOP ngay 🎓
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
