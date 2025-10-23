import { motion } from 'framer-motion';
import { Link as LinkIcon, ExternalLink, BookOpen, Video, Globe, FileText } from 'lucide-react';

interface ReferenceItem {
  title: string;
  description: string;
  author?: string;
  url?: string;
}

interface ReferenceSection {
  category: string;
  icon: React.ElementType;
  items: ReferenceItem[];
}

function References() {
  const references: ReferenceSection[] = [
    {
      category: 'Books',
      icon: BookOpen,
      items: [
        {
          title: 'Cryptography and Network Security: Principles and Practice',
          author: 'William Stallings',
          description: 'Comprehensive coverage of cryptographic algorithms including RSA'
        },
        {
          title: 'Applied Cryptography: Protocols, Algorithms, and Source Code in C',
          author: 'Bruce Schneier',
          description: 'Classic reference for understanding cryptographic implementations'
        },
        {
          title: 'Introduction to Modern Cryptography',
          author: 'Jonathan Katz and Yehuda Lindell',
          description: 'Modern approach to cryptography with rigorous mathematical foundations'
        }
      ]
    },
    {
      category: 'Research Papers',
      icon: FileText,
      items: [
        {
          title: 'A Method for Obtaining Digital Signatures and Public-Key Cryptosystems',
          author: 'R. Rivest, A. Shamir, and L. Adleman (1978)',
          description: 'Original RSA paper introducing the algorithm'
        },
        {
          title: 'Twenty Years of Attacks on the RSA Cryptosystem',
          author: 'Dan Boneh',
          description: 'Analysis of RSA vulnerabilities and attack vectors'
        }
      ]
    },
    {
      category: 'Online Resources',
      icon: Globe,
      items: [
        {
          title: 'RSA Algorithm - Khan Academy',
          url: 'https://www.khanacademy.org/computing/computer-science/cryptography',
          description: 'Interactive tutorials on RSA and cryptography'
        },
        {
          title: 'Cryptography - Coursera',
          url: 'https://www.coursera.org/learn/crypto',
          description: 'Stanford University course on cryptography'
        },
        {
          title: 'NIST Cryptographic Standards',
          url: 'https://csrc.nist.gov/',
          description: 'Official cryptographic standards and guidelines'
        }
      ]
    },
    {
      category: 'Video Tutorials',
      icon: Video,
      items: [
        {
          title: 'RSA Encryption - Computerphile',
          description: 'Clear explanation of RSA algorithm with examples'
        },
        {
          title: 'How RSA Works - Art of the Problem',
          description: 'Visual walkthrough of RSA mathematics'
        },
        {
          title: 'Public Key Cryptography - Khan Academy',
          description: 'Introduction to asymmetric encryption concepts'
        }
      ]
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
            <LinkIcon className="text-white" size={28} />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">References</h1>
        </div>

        <p className="text-blue-100 mb-6 leading-relaxed">
          Explore these curated resources to deepen your understanding of RSA encryption and cryptography.
        </p>

        <div className="space-y-6">
          {references.map((section, sectionIndex) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={sectionIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: sectionIndex * 0.1 }}
                className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-5"
              >
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <Icon className="text-orange-400" size={24} />
                  {section.category}
                </h2>

                <div className="space-y-3">
                  {section.items.map((item, itemIndex) => (
                    <motion.div
                      key={itemIndex}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: (sectionIndex * 0.1) + (itemIndex * 0.05) }}
                      className="bg-slate-700/50 rounded-lg p-4 hover:bg-slate-700/70 transition-all"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <h3 className="text-white font-semibold mb-1 flex items-center gap-2">
                            {item.title}
                            {item.url && (
                              <ExternalLink size={16} className="text-orange-400" />
                            )}
                          </h3>
                          {item.author && (
                            <p className="text-blue-300 text-sm mb-2 italic">{item.author}</p>
                          )}
                          <p className="text-blue-200 text-sm">{item.description}</p>
                          {item.url && (
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-block mt-2 text-orange-400 hover:text-orange-300 text-sm font-medium transition-colors"
                            >
                              Visit Resource →
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 bg-gradient-to-r from-orange-500/10 to-blue-500/10 border border-orange-500/30 rounded-lg p-5">
          <h3 className="text-lg font-semibold text-white mb-2">Additional Reading</h3>
          <ul className="text-blue-100 text-sm space-y-2 list-disc list-inside">
            <li>RSA Laboratories Technical Notes and FAQs</li>
            <li>IEEE papers on modern cryptographic techniques</li>
            <li>ACM Digital Library - Security and Cryptography section</li>
            <li>IACR (International Association for Cryptologic Research) publications</li>
          </ul>
        </div>

        <div className="mt-6 bg-slate-700/50 border-l-4 border-blue-500 rounded-lg p-5">
          <p className="text-blue-100 text-sm leading-relaxed">
            <span className="font-semibold text-white">Note:</span> When conducting research on cryptography,
            always verify the credibility of sources and stay updated with the latest security advisories
            and best practices from organizations like NIST, IEEE, and IACR.
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default References;
