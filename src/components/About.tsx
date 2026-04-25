import { motion } from 'framer-motion';
import { ShieldCheck, Clock, Zap } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: <ShieldCheck size={24} className="text-primary" />,
      title: "Confiança",
      description: "Equipe especializada para suprir a necessidade e garantir o êxito da sua empresa."
    },
    {
      icon: <Clock size={24} className="text-primary" />,
      title: "Atendimento 24 horas",
      description: "Funcionamos de Segunda a Segunda-feira, com agendamento por hora marcada."
    },
    {
      icon: <Zap size={24} className="text-primary" />,
      title: "Agilidade",
      description: "Agilizamos os mais diversos serviços, tornando-nos uma empresa de destaque no segmento."
    }
  ];

  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 tracking-tight">
              Especialistas em <span className="text-primary">Entregas e Coletas</span>
            </h2>
            <div className="w-20 h-1.5 bg-primary rounded-full mb-8"></div>
            
            <p className="text-lg text-slate-600 mb-6 leading-relaxed text-justify">
              A Coopstar Express é uma empresa especializada em serviços de entregas e coletas, atuando há mais de nove anos no mercado. Nossa missão é <strong>agilizar as demandas de nossos clientes</strong> prestando um serviço que se destaca pela qualidade e segurança.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed text-justify mb-8">
              Contamos com uma estrutura sólida para atender em São Paulo (Capital) e Grande São Paulo. Com uma equipe altamente qualificada, garantimos que todas as suas necessidades de transporte express sejam solucionadas. 
            </p>

            <a href="#services" className="text-primary font-medium hover:text-primary-hover transition-colors inline-flex items-center gap-1">
              Saiba mais sobre nossos serviços <Zap size={18} />
            </a>
          </motion.div>

          <div className="grid gap-6">
            {features.map((feature, index) => (
              <motion.div 
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:shadow-md hover:border-primary/20 transition-all group flex gap-5"
              >
                <div className="bg-white w-14 h-14 rounded-full flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-600">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}
