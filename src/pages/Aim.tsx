import { motion } from 'framer-motion';
import { Target } from 'lucide-react';

function Aim() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto"
    >
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-blue-500/30 p-6 md:p-8 shadow-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg">
            <Target className="text-white" size={28} />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Aim</h1>
        </div>

        <div className="space-y-4 text-blue-100 leading-relaxed">
          <p className="text-lg">
            The aim of this virtual lab experiment is to understand and demonstrate the concept of
            <span className="font-semibold text-orange-400"> Asymmetric Key Distribution using RSA (Rivest-Shamir-Adleman)</span> encryption algorithm.
          </p>

          <div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-5 mt-6">
            <h3 className="text-xl font-semibold text-white mb-3">Key Goals:</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Learn the principles of asymmetric cryptography</li>
              <li>Understand RSA key generation, encryption, and decryption processes</li>
              <li>Explore the practical implementation of public-key cryptography</li>
              <li>Analyze the security advantages of asymmetric encryption over symmetric encryption</li>
              <li>Demonstrate secure message exchange using RSA algorithm</li>
            </ul>
          </div>

          <p className="text-base mt-6 italic border-l-4 border-orange-500 pl-4 py-2">
            This experiment will provide hands-on experience with one of the most widely used
            cryptographic algorithms in modern secure communications, digital signatures, and
            secure key exchange protocols.
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default Aim;
