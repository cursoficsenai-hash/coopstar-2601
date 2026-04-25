import { motion } from 'framer-motion';
import { PhoneCall, MapPin, CheckCircle } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      icon: <PhoneCall size={32} />,
      title: "1. Contato Inicial",
      description: "Você entra em contato conosco pelos nossos telefones ou pelo formulário do site e solicita a coleta."
    },
    {
      icon: <MapPin size={32} />,
      title: "2. Coleta Rápida",
      description: "Despachamos imediatamente um de nossos profissionais que irá até o local indicado com segurança."
    },
    {
      icon: <CheckCircle size={32} />,
      title: "3. Entrega Garantida",
      description: "A sua mercadoria ou documento é entregue ao destinatário final no menor tempo possível."
    }
  ];

  return (
    <section id="process" className="py-24 bg-primary text-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-black opacity-10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-6 tracking-tight"
          >
            Como Funciona o <span className="text-blue-200">Processo?</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-20 h-1.5 bg-blue-400 rounded-full mx-auto"
          ></motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-12 text-center relative">
          
          {/* Connector Line (visible only on desktop) */}
          <div className="hidden md:block absolute top-[40px] left-[15%] right-[15%] h-0.5 bg-blue-400/30 z-0"></div>

          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative z-10"
            >
              <div className="w-20 h-20 mx-auto bg-primary border-4 border-blue-400 rounded-full flex items-center justify-center mb-6 shadow-lg transform transition-transform hover:scale-110">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{step.title}</h3>
              <p className="text-blue-100/90 leading-relaxed max-w-xs mx-auto text-sm">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
