import React, { useState } from 'react';
import { X, CreditCard, Lock, Loader2, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CheckoutModal = ({ isOpen, onClose, onConfirm, courseTitle, amount }) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handlePay = async () => {
    setLoading(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    setLoading(false);
    setSuccess(true);
    
    // Final delay before closing and confirming
    setTimeout(() => {
      onConfirm();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-parchment-200"
          >
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-display text-xl font-bold text-ink-900">Secure Checkout</h3>
                <button onClick={onClose} className="p-2 hover:bg-parchment-100 rounded-full transition-colors">
                  <X className="w-5 h-5 text-ink-400" />
                </button>
              </div>

              {!success ? (
                <>
                  <div className="bg-parchment-50 p-4 rounded-2xl mb-6 border border-parchment-100">
                    <p className="text-xs font-mono text-gold-600 uppercase tracking-widest mb-1">Course</p>
                    <p className="font-display font-bold text-ink-900 line-clamp-1">{courseTitle}</p>
                    <div className="flex justify-between items-end mt-4">
                      <p className="text-xs font-mono text-gold-600 uppercase tracking-widest">Total Amount</p>
                      <p className="text-2xl font-display font-bold text-forest-600">₹{amount.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="space-y-4 mb-8">
                    <div>
                      <label className="block text-[10px] font-bold text-ink-400 uppercase tracking-widest mb-1.5 ml-1">Card Number</label>
                      <div className="relative">
                        <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-300" />
                        <input type="text" placeholder="XXXX XXXX XXXX XXXX" className="w-full bg-parchment-50 border border-parchment-200 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-gold-500 font-mono text-sm" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-ink-400 uppercase tracking-widest mb-1.5 ml-1">Expiry</label>
                        <input type="text" placeholder="MM/YY" className="w-full bg-parchment-50 border border-parchment-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-gold-500 font-mono text-sm" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-ink-400 uppercase tracking-widest mb-1.5 ml-1">CVV</label>
                        <input type="text" placeholder="***" className="w-full bg-parchment-50 border border-parchment-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-gold-500 font-mono text-sm" />
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={handlePay}
                    disabled={loading}
                    className="btn-gold w-full py-4 justify-center text-lg font-bold shadow-gold flex items-center gap-2"
                  >
                    {loading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        <Lock className="w-4 h-4" /> Pay & Enroll
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-center text-ink-300 mt-4 flex items-center justify-center gap-1 uppercase tracking-widest">
                    <Lock className="w-2.5 h-2.5" /> SECURE SSL ENCRYPTED PAYMENT
                  </p>
                </>
              ) : (
                <div className="py-10 text-center">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-20 h-20 bg-forest-100 text-forest-600 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <CheckCircle className="w-10 h-10" />
                  </motion.div>
                  <h4 className="font-display text-2xl font-bold text-ink-900 mb-2">Payment Successful!</h4>
                  <p className="text-ink-500 mb-2 font-body">Welcome to the course.</p>
                  <p className="text-xs text-ink-300 font-mono uppercase tracking-widest">Enrolling you now...</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CheckoutModal;
