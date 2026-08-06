import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle, AlertCircle } from 'lucide-react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';
import ReCAPTCHA from 'react-google-recaptcha';

const Contact = () => {
  const [searchParams] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    phone: '',
    motif: '',
    message: ''
  });

  useEffect(() => {
    const motifParam = searchParams.get('motif');
if (motifParam) {
  setFormData(prev => ({ ...prev, motif: decodeURIComponent(motifParam) }));
}
  }, [searchParams]);

  const handleCaptchaChange = (token: string | null) => {
    setCaptchaVerified(!!token);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!captchaVerified) {
      setError('Veuillez confirmer que vous n\'êtes pas un robot.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await addDoc(collection(db, 'contacts'), {
        ...formData,
        createdAt: new Date().toISOString(),
      });

      setSubmitted(true);
      recaptchaRef.current?.reset();
      setCaptchaVerified(false);

      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          firstname: '',
          lastname: '',
          email: '',
          phone: '',
          motif: '',
          message: ''
        });
      }, 5000);
    } catch (err: any) {
      console.error('Error submitting form:', err);
      setError("Une erreur est survenue lors de l'envoi du message. Veuillez réessayer.");
      recaptchaRef.current?.reset();
      setCaptchaVerified(false);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-dark-gray py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Left Side */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex-grow min-h-[250px] rounded-xl overflow-hidden border border-gold/20 shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2605.543210123456!2d-0.103!3d49.286!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48040123456789ab%3A0xabcdef123456789!2s10%20Rue%20des%20Cit%C3%A9s%20Jardins%2C%2014160%20Dives-sur-Mer%2C%20France!5e0!3m2!1sfr!2sfr!4v1234567890123"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location"
              ></iframe>
            </div>

            <div className="bg-black p-6 rounded-xl border border-gold/20 shadow-lg">
              <h3 className="text-gold text-xl font-bold mb-4">Infos pratiques</h3>
              <div className="space-y-1 mb-6">
                <p className="text-white font-semibold">ALAGHA Électricité</p>
                <p className="text-white/70 text-sm">10 Rue des Cités Jardins</p>
                <p className="text-white/70 text-sm">14160 Dives-sur-Mer</p>
              </div>
              <div className="flex flex-col gap-3">
                <a href="https://wa.me/+33629162635" target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-white py-3 rounded-[4px] font-bold transition-colors duration-300 text-sm">
                  <i className="fab fa-whatsapp text-xl"></i>
                  Contactez nous via WhatsApp
                </a>
                <a href="tel:+33629162635"
                  className="flex items-center justify-center gap-3 border border-gold text-gold hover:bg-gold hover:text-black py-3 rounded-[4px] font-bold transition-all duration-300 text-sm">
                  <i className="fas fa-phone-alt text-lg"></i>
                  Appelez-nous : 06 29 16 26 35
                </a>
                <a href="mailto:alagha.elec@gmail.com"
                  className="flex items-center justify-center gap-3 border border-gold text-gold hover:bg-gold hover:text-black py-3 rounded-[4px] font-bold transition-all duration-300 text-sm">
                  <i className="fas fa-envelope text-lg"></i>
                  Envoyez un e-mail
                </a>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="lg:col-span-7 bg-black p-8 rounded-xl border border-gold/20 shadow-lg relative overflow-hidden">
            <AnimatePresence>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="absolute inset-0 z-20 bg-black flex flex-col items-center justify-center text-center p-8"
                >
                  <CheckCircle className="text-gold h-20 w-20 mb-6" />
                  <h2 className="text-3xl font-bold text-white mb-4">Message Envoyé !</h2>
                  <p className="text-white/60 max-w-md">
                    Merci pour votre message. Notre équipe ALAGHA Électricité vous répondra dans les plus brefs délais.
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <h2 className="text-white text-2xl font-bold mb-2">Contactez nous par mail :</h2>
            <div className="w-full h-1 bg-gold mb-6"></div>
            <p className="text-white/60 text-xs mb-8 leading-relaxed">
              Une question, besoin d'un devis, une intervention. Vous pouvez nous écrire avec ce formulaire, notre équipe vous répondra le plus rapidement possible
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-[4px] text-sm flex items-center gap-2 mb-4">
                  <AlertCircle size={16} />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-white/80 text-xs ml-1">Prénom *</label>
                  <input required name="firstname" value={formData.firstname} onChange={handleChange} type="text"
                    className="w-full bg-dark-gray border border-gold/20 rounded-[4px] p-3 text-white focus:border-gold outline-none transition-colors text-sm"
                    placeholder="Votre prénom" />
                </div>
                <div className="space-y-1">
                  <label className="text-white/80 text-xs ml-1">Nom *</label>
                  <input required name="lastname" value={formData.lastname} onChange={handleChange} type="text"
                    className="w-full bg-dark-gray border border-gold/20 rounded-[4px] p-3 text-white focus:border-gold outline-none transition-colors text-sm"
                    placeholder="Votre nom" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-white/80 text-xs ml-1">E-mail *</label>
                  <input required name="email" value={formData.email} onChange={handleChange} type="email"
                    className="w-full bg-dark-gray border border-gold/20 rounded-[4px] p-3 text-white focus:border-gold outline-none transition-colors text-sm"
                    placeholder="votre@email.com" />
                </div>
                <div className="space-y-1">
                  <label className="text-white/80 text-xs ml-1">Téléphone *</label>
                  <input required name="phone" value={formData.phone} onChange={handleChange} type="tel"
                    className="w-full bg-dark-gray border border-gold/20 rounded-[4px] p-3 text-white focus:border-gold outline-none transition-colors text-sm"
                    placeholder="06 00 00 00 00" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-white/80 text-xs ml-1">Motif *</label>
                <select required name="motif" value={formData.motif} onChange={handleChange}
                  className="w-full bg-dark-gray border border-gold/20 rounded-[4px] p-3 text-white focus:border-gold outline-none transition-colors appearance-none text-sm">
                  <option value="" disabled>Choisissez un motif</option>
                  <option value="offre 1 - Borne de recharge VE 7.6 Kw 32A">offre 1 - Borne de recharge VE 7.6 Kw 32A</option>
                  <option value="offre 2 - Kit de vidéosurveillance NVR 2 CAM">offre 2 - Kit de vidéosurveillance NVR 2 CAM</option>
                  <option value="offre 3 - Diagnostic électrique">offre 3 - Diagnostic électrique</option>
                  <option value="Dépannage Rapide 24h/7j">Dépannage Rapide 24h/7j</option>
                  <option value="Installation Électrique">Installation Électrique</option>
                  <option value="Rénovation Électrique & Mise en Conformité">Rénovation Électrique & Mise en Conformité</option>
                  <option value="Éclairage extérieur sur mesure">Éclairage extérieur sur mesure</option>
                  <option value="Système de Vidéosurveillance">Système de Vidéosurveillance</option>
                  <option value="Système d'Alarme et Anti-Intrusion">Système d'Alarme et Anti-Intrusion</option>
                  <option value="Système de Sécurité Incendie">Système de Sécurité Incendie</option>
                  <option value="Interphone & visiophone">Interphone & visiophone</option>
                  <option value="Borne de recharge pour véhicules électriques (VE)">Borne de recharge pour véhicules électriques (VE)</option>
                  <option value="Panneaux Photovoltaïques">Panneaux Photovoltaïques</option>
                  <option value="Portail Motorisé">Portail Motorisé</option>
                  <option value="Contrôle d'Accès">Contrôle d'Accès</option>
                  <option value="autre">Autre</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-white/80 text-xs ml-1">Commentaire ou message</label>
                <textarea rows={4} name="message" value={formData.message} onChange={handleChange}
                  className="w-full bg-dark-gray border border-gold/20 rounded-[4px] p-3 text-white focus:border-gold outline-none transition-colors resize-none text-sm"
                  placeholder="Comment pouvons-nous vous aider ?"></textarea>
              </div>

              {/* reCAPTCHA */}
              <div className="flex justify-center py-2">
                <ReCAPTCHA
                  ref={recaptchaRef}
                  sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
                  onChange={handleCaptchaChange}
                  theme="dark"
                />
              </div>

              <motion.button
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                type="submit"
                disabled={loading || !captchaVerified}
                className={`w-full py-3 rounded-[4px] font-bold text-base transition-all duration-300 mt-2 ${
                  loading || !captchaVerified ? 'opacity-50 cursor-not-allowed' : ''
                }`}
                style={{ backgroundColor: '#000', color: '#D4AF37', border: '1px solid #D4AF37' }}
                onMouseEnter={(e) => { if (!loading && captchaVerified) { e.currentTarget.style.backgroundColor = '#D4AF37'; e.currentTarget.style.color = '#000'; }}}
                onMouseLeave={(e) => { if (!loading && captchaVerified) { e.currentTarget.style.backgroundColor = '#000'; e.currentTarget.style.color = '#D4AF37'; }}}
              >
                {loading ? 'Envoi en cours...' : 'Envoyer'}
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;