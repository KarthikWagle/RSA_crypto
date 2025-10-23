import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Target,
  BookOpen,
  CheckCircle,
  ListOrdered,
  Cpu,
  FileText,
  Link as LinkIcon,
  MessageSquare,
  Menu,
  X,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { path: '/', label: 'Aim', icon: Target },
  { path: '/theory', label: 'Theory', icon: BookOpen },
  { path: '/objective', label: 'Objective', icon: CheckCircle },
  { path: '/procedure', label: 'Procedure', icon: ListOrdered },
  { path: '/simulation', label: 'Simulation', icon: Cpu },
  { path: '/references', label: 'References', icon: LinkIcon },
  { path: '/feedback', label: 'Feedback', icon: MessageSquare },
];

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      <button
        onClick={toggleSidebar}
        className="lg:hidden fixed top-4 left-4 z-50 bg-blue-600 text-white p-3 rounded-lg shadow-lg hover:bg-blue-700 transition-colors"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <AnimatePresence>
        {(isOpen || window.innerWidth >= 1024) && (
          <>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="lg:hidden fixed inset-0 bg-black/50 z-30"
                onClick={toggleSidebar}
              />
            )}

            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed lg:fixed top-0 left-0 h-screen w-64 bg-slate-800/95 backdrop-blur-sm border-r border-blue-500/30 shadow-2xl z-40"
            >
              <div className="p-6 border-b border-blue-500/30">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg">
                    <Lock className="text-white" size={24} />
                  </div>
                  <h1 className="text-lg font-bold text-white">Virtual Lab</h1>
                </div>
                <p className="text-xs text-blue-300 leading-relaxed">
                  Asymmetric Key Distribution using RSA
                </p>
              </div>

              <nav className="p-4 space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                          isActive
                            ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/50'
                            : 'text-blue-200 hover:bg-blue-900/50 hover:text-white'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <Icon size={20} />
                          <span className="font-medium">{item.label}</span>
                          {isActive && (
                            <motion.div
                              layoutId="activeIndicator"
                              className="ml-auto w-2 h-2 bg-white rounded-full"
                            />
                          )}
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </nav>

              <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-blue-500/30">
                <div className="text-xs text-blue-300 text-center">
                  <p className="font-semibold">Virtual Cryptography Lab</p>
                  <p className="mt-1 opacity-75">Interactive Learning Platform</p>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Sidebar;