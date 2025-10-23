import { motion } from 'framer-motion';
import { BookOpen, Key, Lock, Unlock } from 'lucide-react';

function Theory() {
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
            <BookOpen className="text-white" size={28} />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Theory</h1>
        </div>

        <div className="space-y-6 text-blue-100 leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3 flex items-center gap-2">
              <Key size={24} className="text-orange-400" />
              What is RSA?
            </h2>
            <p>
              RSA (Rivest-Shamir-Adleman) is a public-key cryptosystem that is widely used for secure data transmission.
              It was first described in 1977 by Ron Rivest, Adi Shamir, and Leonard Adleman.
              RSA is an asymmetric cryptographic algorithm, meaning it uses a pair of keys: a public key for encryption
              and a private key for decryption.
            </p>
          </section>

          <section className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-5">
            <h3 className="text-xl font-semibold text-white mb-3">Key Concepts:</h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <Lock className="text-orange-400 flex-shrink-0 mt-1" size={20} />
                <div>
                  <h4 className="font-semibold text-white">Public Key</h4>
                  <p className="text-sm">Used for encryption. Can be shared openly with anyone who wants to send you encrypted messages.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Unlock className="text-orange-400 flex-shrink-0 mt-1" size={20} />
                <div>
                  <h4 className="font-semibold text-white">Private Key</h4>
                  <p className="text-sm">Used for decryption. Must be kept secret and secure. Only the owner can decrypt messages encrypted with the corresponding public key.</p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">How RSA Works</h2>
            <div className="space-y-3">
              <div className="bg-slate-700/50 rounded-lg p-4">
                <h4 className="font-semibold text-orange-400 mb-2">1. Key Generation</h4>
                <ul className="list-disc list-inside space-y-1 text-sm">
                  <li>Select two large prime numbers (p and q)</li>
                  <li>Calculate n = p × q (modulus)</li>
                  <li>Calculate φ(n) = (p-1) × (q-1)</li>
                  <li>Choose public exponent e (commonly 65537)</li>
                  <li>Calculate private exponent d where (d × e) mod φ(n) = 1</li>
                </ul>
              </div>

              <div className="bg-slate-700/50 rounded-lg p-4">
                <h4 className="font-semibold text-orange-400 mb-2">2. Encryption</h4>
                <p className="text-sm">Ciphertext = (Plaintext ^ e) mod n</p>
              </div>

              <div className="bg-slate-700/50 rounded-lg p-4">
                <h4 className="font-semibold text-orange-400 mb-2">3. Decryption</h4>
                <p className="text-sm">Plaintext = (Ciphertext ^ d) mod n</p>
              </div>
            </div>
          </section>

          <section className="border-l-4 border-orange-500 pl-4 py-2">
            <h3 className="text-lg font-semibold text-white mb-2">Security</h3>
            <p className="text-sm">
              The security of RSA relies on the computational difficulty of factoring large numbers.
              While it's easy to multiply two large primes together, it's extremely difficult to
              factor the result back into its prime components. This mathematical asymmetry forms
              the foundation of RSA's security.
            </p>
          </section>
        </div>
      </div>
    </motion.div>
  );
}

export default Theory;
