import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

function Objective() {
  const objectives = [
    {
      title: 'Understand Asymmetric Cryptography',
      description: 'Learn the fundamental differences between symmetric and asymmetric encryption and their use cases.'
    },
    {
      title: 'Master RSA Key Generation',
      description: 'Understand the mathematical principles behind generating secure public and private key pairs.'
    },
    {
      title: 'Implement Encryption Process',
      description: 'Learn how to encrypt plaintext messages using the public key and RSA algorithm.'
    },
    {
      title: 'Implement Decryption Process',
      description: 'Understand how to decrypt ciphertext using the private key to retrieve the original message.'
    },
    {
      title: 'Analyze Security Implications',
      description: 'Evaluate the security strengths and potential vulnerabilities of RSA encryption.'
    },
    {
      title: 'Apply to Real-World Scenarios',
      description: 'Recognize practical applications of RSA in SSL/TLS, digital signatures, and secure communications.'
    }
  ];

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
            <CheckCircle className="text-white" size={28} />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Objective</h1>
        </div>

        <p className="text-blue-100 mb-6 leading-relaxed">
          This experiment aims to achieve the following learning objectives:
        </p>

        <div className="space-y-4">
          {objectives.map((objective, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-5 hover:bg-blue-900/40 transition-all"
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold">
                    {index + 1}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">{objective.title}</h3>
                  <p className="text-blue-200 text-sm">{objective.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 bg-slate-700/50 border-l-4 border-orange-500 rounded-lg p-5">
          <h3 className="text-lg font-semibold text-white mb-2">Expected Outcome</h3>
          <p className="text-blue-100 text-sm leading-relaxed">
            Upon completion of this lab, students will have a comprehensive understanding of RSA encryption,
            the ability to implement secure key exchange mechanisms, and the knowledge to apply these concepts
            in building secure communication systems.
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default Objective;
