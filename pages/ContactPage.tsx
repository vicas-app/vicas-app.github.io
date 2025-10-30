import React, { useState } from 'react';
import { TwitterIcon, LinkedInIcon } from '../components/icons';
import { useEditMode } from '../contexts/EditModeContext';
import Editable from '../components/Editable';
import { useData } from '../contexts/DataContext';
import { database } from '../firebase';
import { ref, push } from 'firebase/database';

const MailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
);
const PhoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
);
const LocationIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
);

const InfoIcon: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center">
        {children}
    </div>
);

const ContactPage: React.FC = () => {
    const { isEditMode } = useEditMode();
    const { siteData, updateData } = useData();
    const info = siteData.contact;

    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);


    const handleInfoChange = (field: keyof typeof info, value: string) => {
        // FIX: Explicitly convert field to string to avoid potential runtime errors with symbols in template literals.
        updateData(`contact/${String(field)}`, value);
    };

    const commonInputClass = "bg-primary/10 dark:bg-dark_surface border border-primary rounded-md p-1 w-full focus:outline-none focus:ring-2 focus:ring-primary text-textPrimary dark:text-dark_textPrimary";

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    try {
        const submissionsRef = ref(database, 'contactSubmissions');
        await push(submissionsRef, {
            ...formData,
            submittedAt: new Date().toISOString(),
        });
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
    } catch (error) {
        console.error("Error submitting contact form:", error);
        setSubmitStatus('error');
    } finally {
        setIsSubmitting(false);
    }
  };
    
  return (
    <div className="bg-transparent py-20 animate-fadeIn">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-textPrimary dark:text-dark_textPrimary">Get in Touch</h1>
          <p className="mt-4 text-lg text-textSecondary dark:text-dark_textSecondary max-w-3xl mx-auto">
            Have a question, a project idea, or just want to say hello? We’d love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className="bg-surface dark:bg-dark_surface/50 border border-border dark:border-dark_border p-8 rounded-xl shadow-xl">
            <h3 className="text-2xl font-bold text-textPrimary dark:text-dark_textPrimary mb-6">Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              {submitStatus === 'success' && (
                    <div className="bg-green-500/10 border border-green-500/20 text-green-700 dark:text-green-400 px-4 py-3 rounded-lg text-sm" role="alert">
                        Thank you for your message! We will get back to you shortly.
                    </div>
                )}
                {submitStatus === 'error' && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-700 dark:text-red-400 px-4 py-3 rounded-lg text-sm" role="alert">
                        Sorry, there was an error sending your message. Please try again.
                    </div>
                )}
              <div>
                <label htmlFor="name" className="sr-only">Name</label>
                <input type="text" name="name" id="name" required value={formData.name} onChange={handleFormChange} disabled={isSubmitting} className="w-full px-4 py-3 bg-background dark:bg-dark_background border border-border dark:border-dark_border rounded-lg focus:ring-primary focus:border-primary placeholder-textSecondary disabled:opacity-50 text-textPrimary dark:text-dark_textPrimary" placeholder="Your Name" />
              </div>
              <div>
                <label htmlFor="email" className="sr-only">Email</label>
                <input type="email" name="email" id="email" required value={formData.email} onChange={handleFormChange} disabled={isSubmitting} className="w-full px-4 py-3 bg-background dark:bg-dark_background border border-border dark:border-dark_border rounded-lg focus:ring-primary focus:border-primary placeholder-textSecondary disabled:opacity-50 text-textPrimary dark:text-dark_textPrimary" placeholder="Your Email" />
              </div>
              <div>
                <label htmlFor="message" className="sr-only">Message</label>
                <textarea name="message" id="message" rows={5} required value={formData.message} onChange={handleFormChange} disabled={isSubmitting} className="w-full px-4 py-3 bg-background dark:bg-dark_background border border-border dark:border-dark_border rounded-lg focus:ring-primary focus:border-primary placeholder-textSecondary disabled:opacity-50 text-textPrimary dark:text-dark_textPrimary" placeholder="Your Message"></textarea>
              </div>
              <div>
                <button type="submit" disabled={isSubmitting} className="w-full bg-gradient-to-r from-primary to-primary-dark text-white font-semibold py-3 rounded-lg hover:shadow-lg hover:shadow-primary/20 hover:scale-105 transform transition-all duration-300 disabled:opacity-50">
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-textPrimary dark:text-dark_textPrimary">Contact Information</h3>
            <div className="space-y-6">
                <Editable name="Email Address">
                    <div className="flex items-start gap-4">
                        <InfoIcon><MailIcon /></InfoIcon>
                        <div>
                            <p className="font-semibold text-textPrimary dark:text-dark_textPrimary">General Inquiries</p>
                            {isEditMode ? 
                                <input value={info.email} onChange={e => handleInfoChange('email', e.target.value)} className={commonInputClass} /> :
                                <a href={`mailto:${info.email}`} className="text-textSecondary dark:text-dark_textSecondary hover:text-primary">{info.email}</a>
                            }
                        </div>
                    </div>
                </Editable>
                 <Editable name="Press Email">
                    <div className="flex items-start gap-4">
                        <InfoIcon><MailIcon /></InfoIcon>
                        <div>
                            <p className="font-semibold text-textPrimary dark:text-dark_textPrimary">Press Inquiries</p>
                            {isEditMode ? 
                                <input value={info.pressEmail} onChange={e => handleInfoChange('pressEmail', e.target.value)} className={commonInputClass} /> :
                                <a href={`mailto:${info.pressEmail}`} className="text-textSecondary dark:text-dark_textSecondary hover:text-primary">{info.pressEmail}</a>
                            }
                        </div>
                    </div>
                </Editable>
                <Editable name="Phone Number">
                    <div className="flex items-start gap-4">
                        <InfoIcon><PhoneIcon /></InfoIcon>
                        <div>
                            <p className="font-semibold text-textPrimary dark:text-dark_textPrimary">Phone</p>
                            {isEditMode ? 
                                <input value={info.phone} onChange={e => handleInfoChange('phone', e.target.value)} className={commonInputClass} /> :
                                <a href={`tel:${info.phone}`} className="text-textSecondary dark:text-dark_textSecondary hover:text-primary">{info.phone}</a>
                            }
                        </div>
                    </div>
                </Editable>
                <Editable name="Address">
                    <div className="flex items-start gap-4">
                        <InfoIcon><LocationIcon /></InfoIcon>
                        <div>
                            <p className="font-semibold text-textPrimary dark:text-dark_textPrimary">Our Office</p>
                            {isEditMode ?
                                <>
                                <input value={info.addressLine1} onChange={e => handleInfoChange('addressLine1', e.target.value)} className={commonInputClass} />
                                <input value={info.addressLine2} onChange={e => handleInfoChange('addressLine2', e.target.value)} className={`${commonInputClass} mt-1`} />
                                </> :
                                <p className="text-textSecondary dark:text-dark_textSecondary">{info.addressLine1}<br/>{info.addressLine2}</p>
                            }
                        </div>
                    </div>
                </Editable>
            </div>
            <div>
              <h4 className="text-lg font-bold text-textPrimary dark:text-dark_textPrimary mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-textSecondary dark:text-dark_textSecondary hover:text-textPrimary dark:hover:text-dark_textPrimary transition-all duration-300 hover:scale-110 hover:-translate-y-1 inline-block"><TwitterIcon className="w-6 h-6" /></a>
                <a href="#" className="text-textSecondary dark:text-dark_textSecondary hover:text-textPrimary dark:hover:text-dark_textPrimary transition-all duration-300 hover:scale-110 hover:-translate-y-1 inline-block"><LinkedInIcon className="w-6 h-6" /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;