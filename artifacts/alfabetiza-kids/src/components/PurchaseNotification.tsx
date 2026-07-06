import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

const clientes = [
  'Ana Paula', 'Fernanda', 'Juliana', 'Camila', 'Mariana',
  'Larissa', 'Patrícia', 'Bruna', 'Gabriela', 'Letícia',
  'Rafaela', 'Isabela', 'Vanessa', 'Aline', 'Priscila',
  'Natália', 'Sabrina', 'Renata', 'Viviane', 'Luciana',
  'Daniela', 'Cristina', 'Tatiane', 'Andréa', 'Simone',
];

const planos = ['Oferta Básica', 'Oferta Premium'];

function getRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomSeconds() {
  return Math.floor(Math.random() * 25) + 30;
}

interface Notificacao {
  id: number;
  nome: string;
  plano: string;
  segundos: number;
}

export default function PurchaseNotification() {
  const [notificacao, setNotificacao] = useState<Notificacao | null>(null);
  const [contador, setContador] = useState(0);

  useEffect(() => {
    const mostrar = () => {
      const nova: Notificacao = {
        id: Date.now(),
        nome: getRandom(clientes),
        plano: getRandom(planos),
        segundos: getRandomSeconds(),
      };
      setNotificacao(nova);

      setTimeout(() => {
        setNotificacao(null);
      }, 5000);
    };

    const delay = Math.random() * 3000 + 2000;
    const timeout = setTimeout(() => {
      mostrar();
      const interval = setInterval(mostrar, Math.random() * 8000 + 7000);
      setContador(interval as unknown as number);
    }, delay);

    return () => {
      clearTimeout(timeout);
      clearInterval(contador);
    };
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-50 max-w-[300px]">
      <AnimatePresence>
        {notificacao && (
          <motion.div
            key={notificacao.id}
            initial={{ opacity: 0, x: -60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -60, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="bg-white rounded-2xl shadow-2xl border border-gray-100 flex items-center gap-3 px-4 py-3"
          >
            <div className="bg-[#00A651]/10 rounded-xl p-2.5 shrink-0">
              <ShoppingBag className="w-5 h-5 text-[#00A651]" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-400 font-medium leading-none mb-1">
                Compra recente
              </p>
              <p className="text-sm font-bold text-[#002B7F] leading-tight truncate">
                {notificacao.nome}
              </p>
              <p className="text-xs text-[#002B7F]/70 font-medium leading-tight">
                adquiriu a{' '}
                <span className="text-[#0077E6] font-bold">{notificacao.plano}</span>
              </p>
              <p className="text-[11px] text-gray-400 mt-1 leading-none">
                há {notificacao.segundos} segundos
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
