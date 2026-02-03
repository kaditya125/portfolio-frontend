import React, { useState } from 'react';
import { Mail, Send, MessageSquare, ChevronsDown, AlertCircle, CheckCircle, Loader2, ArrowRight, XCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { smoothScrollTo } from '../utils/scroll';

const Contact: React.FC = () => {
  // --- CONTACT CONFIGURATION ---
  const CONTACT_INFO = {
    email: "kaditya125.ak@gmail.com",
    phoneDisplay: "+91 9102202267",
    whatsappNumber: "919102202267", // Country code (91) + Number (9102202267)
    whatsappMessage: "Hi Aditya, I saw your portfolio and would like to discuss a project.",
    emailSubject: "Portfolio Inquiry",
    emailBody: "Hi Aditya,\n\nI visited your portfolio and would like to discuss..."
  };

  // --- EMAILJS CONFIGURATION ---
  // API keys are loaded from .env file, with safety check
  const EMAILJS_CONFIG = {
    SERVICE_ID: import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_ohnkz13",
    TEMPLATE_ID: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_pafhjpr",
    PUBLIC_KEY: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "krDxZKOjg6IXc9DBa",
  };
  

  // --- DIRECT LINKS ---
// Ensure CONTACT_INFO.whatsappNumber is a string of digits only (e.g., "919876543210")
const emailLink = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(CONTACT_INFO.emailSubject || "")}&body=${encodeURIComponent(CONTACT_INFO.emailBody || "")}`;
const whatsappLink = `https://wa.me/${CONTACT_INFO.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(CONTACT_INFO.whatsappMessage || "")}`;
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    project: ''
  });
  
  // Validation State
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    project: ''
  });

  // Touched State
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    project: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // --- VALIDATION LOGIC ---
  const validateField = (name: string, value: string): string => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        if (!/^[a-zA-Z\s]*$/.test(value)) return 'Name can only contain letters and spaces';
        return '';
        
      case 'email':
        if (!value.trim()) return 'Email is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address';
        return '';
        
      case 'project':
        if (!value.trim()) return 'Project details are required';
        if (value.trim().length < 10) return 'Please provide at least 10 characters description';
        return '';
        
      default:
        return '';
    }
  };

  const validateForm = () => {
    const newErrors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      project: validateField('project', formData.project)
    };

    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error !== '');
  };

  // --- HANDLERS ---

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setSubmitStatus('idle'); // Clear error status when user types
    
    if (touched[name as keyof typeof touched]) {
        setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, project: true });

    if (validateForm()) {
      setIsSubmitting(true);
      setSubmitStatus('idle');
      
      try {
        // Validate configuration before attempting to send
        if (!EMAILJS_CONFIG.SERVICE_ID || 
            !EMAILJS_CONFIG.TEMPLATE_ID || 
            !EMAILJS_CONFIG.PUBLIC_KEY ||
            EMAILJS_CONFIG.SERVICE_ID === 'YOUR_SERVICE_ID') {
            throw new Error("EmailJS credentials are not configured.");
        }

        // Send actual email via EmailJS
        await emailjs.send(
          EMAILJS_CONFIG.SERVICE_ID,
          EMAILJS_CONFIG.TEMPLATE_ID,
          {
            to_name: "Aditya Kumar",
            from_name: formData.name,
            from_email: formData.email,
            message: formData.project,
            reply_to: formData.email,
          },
          EMAILJS_CONFIG.PUBLIC_KEY
        );

        setSubmitStatus('success');
        setFormData({ name: '', email: '', project: '' });
        setTouched({ name: false, email: false, project: false });
        
        // Reset status after a delay so user can send another if needed
        setTimeout(() => {
          setSubmitStatus('idle');
        }, 5000);

      } catch (error) {
        console.error("Submission error:", error);
        setSubmitStatus('error');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const getInputClass = (fieldName: keyof typeof errors) => {
    const hasError = errors[fieldName] && touched[fieldName];
    const baseClass = "w-full px-6 border-2 rounded-2xl outline-none transition-all duration-300 bg-transparent";
    
    if (hasError) {
        return `${baseClass} border-red-500 bg-red-50 dark:bg-red-900/10 text-red-900 dark:text-red-100 placeholder-red-300`;
    }
    return `${baseClass} border-gray-200 dark:border-gray-800 focus:border-black dark:focus:border-white text-black dark:text-white placeholder-gray-400 focus:shadow-lg dark:focus:shadow-white/5`;
  };

  return (
    <section id="contact" className="relative py-24 bg-white dark:bg-black min-h-screen flex flex-col justify-center transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          
          <div className="relative inline-block mb-4">
             {/* Spotlight Glow */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-32 bg-white/10 blur-[60px] rounded-full pointer-events-none -z-10 opacity-0 dark:opacity-100 transition-opacity duration-500"></div>
             <h2 className="text-4xl font-bold text-black dark:text-white relative z-10">Contact Me</h2>
          </div>
          
          <div className="w-20 h-1 bg-black dark:bg-white mx-auto transition-colors"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Get in Touch</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Left Column: Direct Contact Info (Updated) */}
          <div className="space-y-6 animate-[fadeInLeft_0.6s_ease-out]">
            <h3 className="text-2xl font-semibold text-center md:text-left text-black dark:text-white">Talk to me</h3>
            
            <div className="grid gap-4">
              {/* Email Card - Direct Mailto */}
              <a 
                href={emailLink}
                className="block bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
                aria-label="Send email"
              >
                <Mail className="w-6 h-6 mx-auto mb-2 text-black dark:text-white group-hover:scale-110 transition-transform" />
                <h4 className="font-medium text-black dark:text-white">Email</h4>
                <span className="text-sm text-gray-500 dark:text-gray-400 block mb-3">{CONTACT_INFO.email}</span>
                <span className="text-sm font-medium flex items-center justify-center gap-1 hover:gap-2 transition-all text-black dark:text-white group-hover:text-gray-600 dark:group-hover:text-gray-300">
                  Write me <ArrowRight className="w-4 h-4" />
                </span>
              </a>
              
              {/* WhatsApp Card - Direct API Link */}
              <a 
                href={whatsappLink}
                target="_blank" 
                rel="noopener noreferrer"
                className="block bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
                aria-label="Chat on WhatsApp"
              >
                <MessageSquare className="w-6 h-6 mx-auto mb-2 text-black dark:text-white group-hover:scale-110 transition-transform" />
                <h4 className="font-medium text-black dark:text-white">Whatsapp</h4>
                <span className="text-sm text-gray-500 dark:text-gray-400 block mb-3">{CONTACT_INFO.phoneDisplay}</span>
                <span className="text-sm font-medium flex items-center justify-center gap-1 hover:gap-2 transition-all text-black dark:text-white group-hover:text-gray-600 dark:group-hover:text-gray-300">
                  Write me <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Form (Connected to EmailJS) */}
          <div className="space-y-6 animate-[fadeInRight_0.6s_ease-out]">
             <h3 className="text-2xl font-semibold text-center md:text-left text-black dark:text-white">Write me your project</h3>
             
             {submitStatus === 'success' ? (
                <div className="h-[460px] flex flex-col items-center justify-center bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800 rounded-3xl p-8 text-center animate-[fadeIn_0.5s_ease-out]">
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center mb-4">
                        <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-300" />
                    </div>
                    <h4 className="text-2xl font-bold text-green-800 dark:text-green-100 mb-2">Message Sent!</h4>
                    <p className="text-green-700 dark:text-green-300 max-w-xs mx-auto">
                        Thank you for reaching out, {formData.name || 'Aditya'}! Your message has been delivered to my inbox. I'll get back to you soon.
                    </p>
                    <button 
                        onClick={() => setSubmitStatus('idle')}
                        className="mt-6 px-6 py-2 bg-green-600 text-white rounded-full text-sm font-medium hover:bg-green-700 transition-colors"
                    >
                        Send another message
                    </button>
                </div>
             ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Error Notification Banner */}
                  {submitStatus === 'error' && (
                    <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl flex items-center gap-3 text-red-800 dark:text-red-200 animate-[fadeIn_0.3s_ease-out]">
                        <XCircle className="w-5 h-5 shrink-0" />
                        <p className="text-sm font-medium">Something went wrong. Please check your connection and try again.</p>
                    </div>
                  )}

                  {/* Name Input */}
                  <div className="relative group">
                    <label className={`absolute -top-3 left-4 bg-white dark:bg-black px-1 text-sm z-10 transition-colors duration-300 ${errors.name && touched.name ? 'text-red-500 font-medium' : 'text-gray-500 dark:text-gray-400 group-focus-within:text-black dark:group-focus-within:text-white'}`}>
                        Name
                    </label>
                    <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Insert your name" 
                        className={`h-14 ${getInputClass('name')}`}
                    />
                    {errors.name && touched.name && (
                        <div className="flex items-center gap-2 mt-2 ml-4 text-xs text-red-500 font-medium animate-[fadeIn_0.3s_ease-out]">
                            <AlertCircle className="w-3 h-3" /> {errors.name}
                        </div>
                    )}
                  </div>
                  
                  {/* Email Input */}
                  <div className="relative group">
                    <label className={`absolute -top-3 left-4 bg-white dark:bg-black px-1 text-sm z-10 transition-colors duration-300 ${errors.email && touched.email ? 'text-red-500 font-medium' : 'text-gray-500 dark:text-gray-400 group-focus-within:text-black dark:group-focus-within:text-white'}`}>
                        Email
                    </label>
                    <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Insert your email" 
                        className={`h-14 ${getInputClass('email')}`}
                    />
                    {errors.email && touched.email && (
                        <div className="flex items-center gap-2 mt-2 ml-4 text-xs text-red-500 font-medium animate-[fadeIn_0.3s_ease-out]">
                            <AlertCircle className="w-3 h-3" /> {errors.email}
                        </div>
                    )}
                  </div>
                  
                  {/* Project Input */}
                  <div className="relative group">
                    <label className={`absolute -top-3 left-4 bg-white dark:bg-black px-1 text-sm z-10 transition-colors duration-300 ${errors.project && touched.project ? 'text-red-500 font-medium' : 'text-gray-500 dark:text-gray-400 group-focus-within:text-black dark:group-focus-within:text-white'}`}>
                        Project
                    </label>
                    <textarea 
                        name="project"
                        value={formData.project}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Write your project details..." 
                        className={`h-40 p-6 resize-none ${getInputClass('project')}`}
                    ></textarea>
                    {errors.project && touched.project && (
                        <div className="flex items-center gap-2 mt-2 ml-4 text-xs text-red-500 font-medium animate-[fadeIn_0.3s_ease-out]">
                            <AlertCircle className="w-3 h-3" /> {errors.project}
                        </div>
                    )}
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className={`flex items-center justify-center gap-2 px-8 py-4 rounded-2xl transition-all shadow-lg w-max relative overflow-hidden ${
                        isSubmitting 
                        ? 'bg-gray-300 dark:bg-gray-800 text-gray-500 cursor-not-allowed pl-12' 
                        : 'bg-black dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200 hover:scale-105 active:scale-95 shadow-black/20 dark:shadow-white/20'
                    }`}
                  >
                    {isSubmitting && (
                        <Loader2 className="w-5 h-5 animate-spin absolute left-4" />
                    )}
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                    {!isSubmitting && <Send className="w-5 h-5" />}
                  </button>
                </form>
             )}
          </div>

        </div>
      </div>
      
       {/* Scroll Down Button (Modified to point to YouTube CTA) */}
      <a 
        href="#youtube-cta" 
        onClick={(e) => smoothScrollTo(e, '#youtube-cta')}
        className="absolute bottom-8 right-8 md:right-12 animate-float cursor-pointer p-2 hover:opacity-80 transition-opacity"
      >
        <ChevronsDown className="w-8 h-8 text-black dark:text-white transition-colors" />
      </a>
    </section>
  );
};

export default Contact;