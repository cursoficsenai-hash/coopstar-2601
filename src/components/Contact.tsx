import { motion } from 'framer-motion';
import { Phone, Mail, MapPinned, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-5 gap-16">
          
          <div className="lg:col-span-2">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 tracking-tight">
                Fale <span className="text-primary">Conosco</span>
              </h2>
              <div className="w-20 h-1.5 bg-accent rounded-full mb-8"></div>
              
              <p className="text-slate-600 mb-10 leading-relaxed">
                Nossa equipe está pronta para atender a sua solicitação. Entre em contato para coletas imediatas ou orçamentos para grandes fluxos.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Telefones</h4>
                    <a href="tel:1150523563" className="block text-lg font-semibold text-slate-900 hover:text-primary transition-colors">(11) 5052-3563</a>
                    <a href="tel:1150514442" className="block text-lg font-semibold text-slate-900 hover:text-primary transition-colors">(11) 5051-4442</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">E-mail corporativo</h4>
                    <a href="mailto:coopstar_express@hotmail.com" className="text-lg font-semibold text-slate-900 hover:text-primary transition-colors">
                      coopstar_express@hotmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                    <MapPinned size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Matriz</h4>
                    <p className="text-lg font-semibold text-slate-900">
                      Av. Jurucê, 898 - Moema <br />
                      São Paulo - SP
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden flex flex-col md:flex-row h-full">
              
              <div className="p-8 md:w-1/2 flex flex-col justify-center">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Envie sua mensagem</h3>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label htmlFor="name" className="sr-only">Nome completo</label>
                    <input 
                      type="text" 
                      id="name" 
                      placeholder="Nome completo" 
                      className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium text-slate-800"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="sr-only">E-mail</label>
                    <input 
                      type="email" 
                      id="email" 
                      placeholder="E-mail" 
                      className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium text-slate-800"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="sr-only">Mensagem</label>
                    <textarea 
                      id="message" 
                      rows={4} 
                      placeholder="Como podemos ajudar?" 
                      className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium text-slate-800 resize-none"
                    ></textarea>
                  </div>
                  <button className="w-full bg-accent hover:bg-accent-hover text-white font-bold py-4 rounded-lg flex justify-center items-center gap-2 transition-colors shadow-lg shadow-accent/20">
                    Enviar Mensagem
                    <Send size={18} />
                  </button>
                </form>
              </div>

              {/* Seamless Google Maps Embed */}
              <div className="hidden md:block md:w-1/2 bg-slate-200 relative min-h-[300px]">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.0963174246835!2d-46.66611592399222!3d-23.600877078772396!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5a0ba345f8b9%3A0x7d63a8a3a3d53a99!2sAv.%20Juruc%C3%AA%2C%20898%20-%20Moema%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2004080-012!5e0!3m2!1spt-BR!2sbr!4v1713500000000!5m2!1spt-BR!2sbr" 
                  className="absolute inset-0 w-full h-full border-0"
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização Coopstar Express"
                ></iframe>
              </div>
              
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
