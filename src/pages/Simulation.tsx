import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Key, Lock, Unlock, ArrowRight, RefreshCw } from 'lucide-react';

interface KeyPair {
  publicKey: { e: number; n: number };
  privateKey: { d: number; n: number };
  p: number;
  q: number;
}

// Utility to check primality (basic, fast enough for small primes)
const isPrime = (num: number): boolean => {
  if (num < 2) return false;
  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) return false;
  }
  return true;
};

// Generate random prime between min and max
const generateRandomPrime = (min: number, max: number): number => {
  let prime = 0;
  while (!isPrime(prime)) {
    prime = Math.floor(Math.random() * (max - min)) + min;
  }
  return prime;
};

function Simulation() {
  const [plaintext, setPlaintext] = useState('');
  const [ciphertext, setCiphertext] = useState('');
  const [decryptedText, setDecryptedText] = useState('');
  const [keys, setKeys] = useState<KeyPair | null>(null);
  const [isEncrypting, setIsEncrypting] = useState(false);
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateKeys = () => {
    setIsGenerating(true);
    setTimeout(() => {
      let p = generateRandomPrime(50, 150);
      let q = generateRandomPrime(50, 150);
      while (p === q) {
        q = generateRandomPrime(50, 150);
      }

      const n = p * q;
      const phi = (p - 1) * (q - 1);
      const e = 17; // small public exponent

      let d = 1;
      while ((d * e) % phi !== 1) {
        d++;
      }

      setKeys({
        publicKey: { e, n },
        privateKey: { d, n },
        p,
        q
      });
      setCiphertext('');
      setDecryptedText('');
      setIsGenerating(false);
    }, 1000);
  };

  const textToNumbers = (text: string): number[] => {
    return text.split('').map(char => char.charCodeAt(0));
  };

  const numbersToText = (numbers: number[]): string => {
    return numbers.map(num => String.fromCharCode(num)).join('');
  };

  const modPow = (base: number, exponent: number, modulus: number): number => {
    if (modulus === 1) return 0;
    let result = 1;
    base = base % modulus;
    while (exponent > 0) {
      if (exponent % 2 === 1) {
        result = (result * base) % modulus;
      }
      exponent = Math.floor(exponent / 2);
      base = (base * base) % modulus;
    }
    return result;
  };

  const encrypt = () => {
    if (!keys || !plaintext) return;

    setIsEncrypting(true);
    setTimeout(() => {
      const numbers = textToNumbers(plaintext);
      const encrypted = numbers.map(num =>
        modPow(num, keys.publicKey.e, keys.publicKey.n)
      );
      setCiphertext(encrypted.join(','));
      setDecryptedText('');
      setIsEncrypting(false);
    }, 800);
  };

  const decrypt = () => {
    if (!keys || !ciphertext) return;

    setIsDecrypting(true);
    setTimeout(() => {
      const encrypted = ciphertext.split(',').map(Number);
      const decrypted = encrypted.map(num =>
        modPow(num, keys.privateKey.d, keys.privateKey.n)
      );
      setDecryptedText(numbersToText(decrypted));
      setIsDecrypting(false);
    }, 800);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto"
    >
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-blue-500/30 p-6 md:p-8 shadow-2xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg">
            <Cpu className="text-white" size={28} />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">RSA Simulation</h1>
        </div>

        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border border-blue-500/30 rounded-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                <Key className="text-orange-400" />
                Key Generation
              </h2>
              <button
                onClick={generateKeys}
                disabled={isGenerating}
                className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-orange-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="animate-spin" size={20} />
                    Generating...
                  </>
                ) : (
                  <>
                    <Key size={20} />
                    Generate Keys
                  </>
                )}
              </button>
            </div>

            <AnimatePresence>
              {keys && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="grid md:grid-cols-2 gap-4 mt-4"
                >
                  <div className="bg-slate-800/50 rounded-lg p-4 border border-green-500/30">
                    <h3 className="text-green-400 font-semibold mb-2 flex items-center gap-2">
                      <Unlock size={18} />
                      Public Key
                    </h3>
                    <div className="text-blue-100 text-sm space-y-1 font-mono">
                      <p>e = {keys.publicKey.e}</p>
                      <p>n = {keys.publicKey.n}</p>
                    </div>
                    <p className="text-xs text-blue-300 mt-2 italic">Can be shared publicly</p>
                  </div>

                  <div className="bg-slate-800/50 rounded-lg p-4 border border-red-500/30">
                    <h3 className="text-red-400 font-semibold mb-2 flex items-center gap-2">
                      <Lock size={18} />
                      Private Key
                    </h3>
                    <div className="text-blue-100 text-sm space-y-1 font-mono">
                      <p>d = {keys.privateKey.d}</p>
                      <p>n = {keys.privateKey.n}</p>
                    </div>
                    <p className="text-xs text-blue-300 mt-2 italic">Must be kept secret</p>
                  </div>

                  <div className="md:col-span-2 bg-slate-800/50 rounded-lg p-4 border border-blue-500/30">
                    <h3 className="text-blue-400 font-semibold mb-2">Prime Factors (Internal)</h3>
                    <div className="text-blue-100 text-sm font-mono">
                      <p>p = {keys.p}, q = {keys.q}</p>
                      <p className="text-xs text-blue-300 mt-1">n = p × q = {keys.p} × {keys.q} = {keys.publicKey.n}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Encryption and Decryption UI (unchanged) */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Encryption */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-6"
            >
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Unlock className="text-orange-400" />
                Encryption (Public Key)
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-blue-200 text-sm mb-2">Plaintext Message</label>
                  <textarea
                    value={plaintext}
                    onChange={(e) => setPlaintext(e.target.value)}
                    placeholder="Enter your message..."
                    className="w-full bg-slate-800 text-white border border-blue-500/30 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                    rows={3}
                  />
                </div>

                <button
                  onClick={encrypt}
                  disabled={!keys || !plaintext || isEncrypting}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-4 py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-green-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isEncrypting ? (
                    <>
                      <RefreshCw className="animate-spin" size={20} />
                      Encrypting...
                    </>
                  ) : (
                    <>
                      <Lock size={20} />
                      Encrypt Message
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            {/* Decryption */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-6"
            >
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Lock className="text-orange-400" />
                Decryption (Private Key)
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-blue-200 text-sm mb-2">Ciphertext</label>
                  <textarea
                    value={ciphertext}
                    readOnly
                    placeholder="Encrypted message will appear here..."
                    className="w-full bg-slate-800 text-orange-300 border border-blue-500/30 rounded-lg p-3 focus:outline-none font-mono text-sm"
                    rows={3}
                  />
                </div>

                <button
                  onClick={decrypt}
                  disabled={!keys || !ciphertext || isDecrypting}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-4 py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-blue-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isDecrypting ? (
                    <>
                      <RefreshCw className="animate-spin" size={20} />
                      Decrypting...
                    </>
                  ) : (
                    <>
                      <Unlock size={20} />
                      Decrypt Message
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>

          {/* Decrypted Output */}
          <AnimatePresence>
            {decryptedText && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-gradient-to-r from-green-900/50 to-blue-900/50 border border-green-500/30 rounded-lg p-6"
              >
                <div className="flex items-center gap-3 mb-3">
                  <ArrowRight className="text-green-400" size={24} />
                  <h3 className="text-xl font-semibold text-white">Decrypted Result</h3>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4">
                  <p className="text-green-300 font-semibold text-lg">{decryptedText}</p>
                </div>
                {decryptedText === plaintext && (
                  <p className="text-green-400 text-sm mt-3 flex items-center gap-2">
                    <span className="text-xl">✓</span>
                    Success! Decrypted text matches the original plaintext.
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Instructions */}
          <div className="bg-slate-700/30 border-l-4 border-orange-500 rounded-lg p-4">
            <h4 className="text-white font-semibold mb-2">How to use:</h4>
            <ol className="text-blue-200 text-sm space-y-1 list-decimal list-inside">
              <li>Click "Generate Keys" to create random RSA key pair</li>
              <li>Enter a message and encrypt using the public key</li>
              <li>Decrypt using the private key</li>
              <li>Check if the decrypted message matches the original</li>
            </ol>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default Simulation;
