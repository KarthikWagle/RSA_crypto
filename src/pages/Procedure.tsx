import { motion } from 'framer-motion';
import { ListOrdered } from 'lucide-react';

function Procedure() {
  const steps = [
    {
      title: 'Navigate to Simulation',
      description: 'Click on the "Simulation" tab in the sidebar to access the interactive RSA encryption tool.'
    },
    {
      title: 'Generate RSA Key Pair',
      description: 'Click the "Generate Keys" button to create a new public-private key pair. The system will automatically generate two prime numbers and calculate the necessary components.'
    },
    {
      title: 'Review Generated Keys',
      description: 'Observe the generated public key (e, n) and private key (d, n) displayed in their respective sections. Note the modulus (n) and exponents.'
    },
    {
      title: 'Enter Plaintext Message',
      description: 'Type your message in the "Plaintext Message" input field. This is the message you want to encrypt.'
    },
    {
      title: 'Encrypt the Message',
      description: 'Click the "Encrypt" button to encrypt your plaintext message using the public key. The encrypted ciphertext will be displayed.'
    },
    {
      title: 'Observe the Ciphertext',
      description: 'Examine the encrypted output. Notice that the ciphertext appears as a series of numbers and is completely different from your original message.'
    },
    {
      title: 'Decrypt the Message',
      description: 'Click the "Decrypt" button to decrypt the ciphertext using the private key. The system will recover the original plaintext message.'
    },
    {
      title: 'Verify the Result',
      description: 'Confirm that the decrypted text matches your original plaintext message, demonstrating the correctness of the RSA algorithm.'
    },
    {
      title: 'Experiment Further',
      description: 'Try different messages, generate new key pairs, and observe how the encryption and decryption process works with various inputs.'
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
            <ListOrdered className="text-white" size={28} />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Procedure</h1>
        </div>

        <p className="text-blue-100 mb-6 leading-relaxed">
          Follow these step-by-step instructions to complete the RSA encryption experiment:
        </p>

        <div className="space-y-4">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-5 hover:bg-blue-900/40 transition-all"
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                    {index + 1}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-blue-200 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 bg-gradient-to-r from-orange-500/10 to-blue-500/10 border border-orange-500/30 rounded-lg p-5">
          <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
            <span className="text-orange-400">⚠️</span>
            Important Notes
          </h3>
          <ul className="text-blue-100 text-sm space-y-2 list-disc list-inside">
            <li>Ensure keys are generated before attempting encryption or decryption</li>
            <li>The same key pair must be used for both encryption and decryption</li>
            <li>Observe the security animations to understand the process visually</li>
            <li>Take note of how the public key can be shared while the private key remains secret</li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

export default Procedure;
