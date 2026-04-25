import { motion } from 'framer-motion';
import { Bike, PackageCheck, Map as MapIcon, ChevronRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Bike size={32} className="text-white" />,
      title: "Serviços Moto Frete",
      description: "Entregas rápidas de documentos e pequenos volumes de um ponto a outro da cidade incluindo serviços bancários, cartórios, despachos e retiradas em aeroportos.",
      color: "bg-primary"
    },
    {
      icon: <PackageCheck size={32} className="text-white" />,
      title: "Delivery Corporativo",
      description: "Se sua empresa tem grande volume de encomendas leves, implantamos um serviço com o melhor custo-benefício. Ideal para Farmácias, Pizzarias, Auto Peças, etc.",
      color: "bg-accent"
    },
    {
      icon: <MapIcon size={32} className="text-white" />,
      title: "Fora da Capital",
      description: "Realizamos coletas e entregas em regiões fora da capital com planejamento e segurança. Agende conosco e consulte nossa tabela de preços estendida.",
      color: "bg-secondary"
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 tracking-tight"
          >
            Nossos <span className="text-primary">Serviços</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-20 h-1.5 bg-accent rounded-full mx-auto mb-6"
          ></motion.div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            Soluções completas de entrega para o seu negócio. Escolha a opção que melhor se adapta à sua necessidade de logística express.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col h-full"
            >
              <div className={`h-2 ${service.color}`}></div>
              <div className="p-8 flex-1 flex flex-col">
                <div className={`${service.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-md transform group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-8 flex-1">{service.description}</p>
                
                <a href="#contact" className={`inline-flex items-center gap-2 font-semibold hover:gap-3 transition-all ${
                  index === 0 ? 'text-primary' : index === 1 ? 'text-accent' : 'text-secondary'
                }`}>
                  Solicitar serviço
                  <ChevronRight size={18} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
