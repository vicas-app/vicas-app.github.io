import React from 'react';
import { Link } from 'react-router-dom';
import { ProductivityIcon, CreativeIcon, FinanceIcon, CodeIcon, DataIcon, CloudIcon, getIcon } from '../components/icons';
import Atom from '../components/Atom';
import { useEditMode } from '../contexts/EditModeContext';
import Editable from '../components/Editable';
import { useData } from '../contexts/DataContext';

const ThreeDAnimation = () => {
    const iconSize = "w-16 h-16 text-primary/70";
    const faceSize = "w-48 h-48";
    const icons = [
        <ProductivityIcon className={iconSize} />,
        <CreativeIcon className={iconSize} />,
        <FinanceIcon className={iconSize} />,
        <CodeIcon className={iconSize} />,
        <DataIcon className={iconSize} />,
        <CloudIcon className={iconSize} />,
    ];
    const faces = ['front', 'back', 'right', 'left', 'top', 'bottom'];

    return (
        <div className="scene w-full h-full flex items-center justify-center">
            <div className={`cube w-48 h-48 animate-slow-spin`}>
                {faces.map((face, i) => (
                    <div key={face} className={`cube__face cube__face--${face} ${faceSize}`}>
                        {icons[i]}
                    </div>
                ))}
            </div>
        </div>
    );
};


const HomePage: React.FC = () => {
    const { isEditMode } = useEditMode();
    const { siteData, updateData } = useData();
    const content = siteData.home;
    const products = siteData.products;

    const handleTextChange = (field: keyof typeof content, value: string) => {
        // FIX: Explicitly convert field to string to avoid potential runtime errors with symbols in template literals.
        updateData(`home/${String(field)}`, value);
    };
    
    const EditableText: React.FC<{field: keyof typeof content, tag?: 'h1' | 'p', className?: string, textarea?: boolean}> = ({ field, tag: Tag = 'p', className, textarea }) => {
        if (!isEditMode) return <Tag className={className}>{content[field]}</Tag>;
        
        const commonProps = {
            value: content[field],
            onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => handleTextChange(field, e.target.value),
            className: `${className?.replace(/text-textSecondary|dark:text-dark_textSecondary/g, '')} bg-primary/10 dark:bg-dark_surface text-textPrimary dark:text-dark_textPrimary border border-primary rounded-md p-1 w-full focus:outline-none focus:ring-2 focus:ring-primary`,
        };

        return textarea ? <textarea {...commonProps} rows={4} /> : <input type="text" {...commonProps} />;
    };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-6 py-20 lg:py-32">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="text-center lg:text-left relative z-10">
                    <Editable name="Hero Title">
                        <EditableText field="heroTitle" tag="h1" className="text-4xl md:text-6xl font-extrabold text-textPrimary dark:text-dark_textPrimary leading-tight" />
                    </Editable>
                    <Editable name="Hero Subtitle">
                       <EditableText field="heroSubtitle" tag="p" textarea className="mt-4 text-lg md:text-xl text-textSecondary dark:text-dark_textSecondary max-w-xl mx-auto lg:mx-0" />
                    </Editable>
                    <div className="mt-8 flex justify-center lg:justify-start gap-4 animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
                        <Link to="/products" className="bg-gradient-to-r from-primary to-primary-dark text-white font-semibold px-8 py-3 rounded-lg hover:shadow-lg hover:shadow-primary/20 hover:scale-105 transform transition-all duration-300">
                        Explore Our Solutions
                        </Link>
                        <Link to="/contact" className="bg-surface dark:bg-dark_surface text-textPrimary dark:text-dark_textPrimary font-semibold px-8 py-3 rounded-lg hover:bg-surface/80 dark:hover:bg-dark_surface/80 transition-all duration-300 shadow">
                        Contact Sales
                        </Link>
                    </div>
                </div>
                <div className="relative h-96 hidden lg:flex items-center justify-center">
                     <Atom className="absolute opacity-30 scale-150" />
                     <ThreeDAnimation />
                </div>
            </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 bg-transparent">
        <div className="container mx-auto px-6">
          <h3 className="text-center text-sm font-semibold text-textSecondary dark:text-dark_textSecondary tracking-wider uppercase">
            Powering innovation across key african sectors
          </h3>
          <div className="mt-6 flex justify-center items-center gap-8 md:gap-12 flex-wrap">
            <p className="text-2xl font-semibold text-gray-500 dark:text-gray-400">Fintech</p>
            <p className="text-2xl font-semibold text-gray-500 dark:text-gray-400">Healthtech</p>
            <p className="text-2xl font-semibold text-gray-500 dark:text-gray-400">Logistics</p>
            <p className="text-2xl font-semibold text-gray-500 dark:text-gray-400">E-Governance</p>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-extrabold text-textPrimary dark:text-dark_textPrimary">Our Core Values</h2>
              <p className="mt-4 text-lg text-textSecondary dark:text-dark_textSecondary max-w-2xl mx-auto">
                  The principles that guide our work and define our culture.
              </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 text-center">
            <div className="group flex flex-col items-center p-6 bg-surface dark:bg-dark_surface/50 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 dark:hover:bg-dark_surface hover:-translate-y-2">
              <div className="bg-primary/10 p-4 rounded-full mb-4">
                <CreativeIcon className="w-8 h-8 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-textPrimary dark:text-dark_textPrimary">Innovation</h3>
              <p className="text-textSecondary dark:text-dark_textSecondary text-sm">Pioneering AI, blockchain, and cloud-native apps to solve real-world challenges.</p>
            </div>
            <div className="group flex flex-col items-center p-6 bg-surface dark:bg-dark_surface/50 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 dark:hover:bg-dark_surface hover:-translate-y-2">
              <div className="bg-primary/10 p-4 rounded-full mb-4">
                <svg className="w-8 h-8 text-primary transition-transform duration-300 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-textPrimary dark:text-dark_textPrimary">Excellence</h3>
              <p className="text-textSecondary dark:text-dark_textSecondary text-sm">Delivering clean code, scalable architectures, and DevOps precision in every project.</p>
            </div>
            <div className="group flex flex-col items-center p-6 bg-surface dark:bg-dark_surface/50 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 dark:hover:bg-dark_surface hover:-translate-y-2">
              <div className="bg-primary/10 p-4 rounded-full mb-4">
                <svg className="w-8 h-8 text-primary transition-transform duration-300 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-textPrimary dark:text-dark_textPrimary">Client-Centricity</h3>
              <p className="text-textSecondary dark:text-dark_textSecondary text-sm">Building tailored solutions through iterative feedback loops and dedicated support.</p>
            </div>
            <div className="group flex flex-col items-center p-6 bg-surface dark:bg-dark_surface/50 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 dark:hover:bg-dark_surface hover:-translate-y-2">
              <div className="bg-primary/10 p-4 rounded-full mb-4">
                <svg className="w-8 h-8 text-primary transition-transform duration-300 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-textPrimary dark:text-dark_textPrimary">Integrity</h3>
              <p className="text-textSecondary dark:text-dark_textSecondary text-sm">Ensuring transparency, data privacy, and intellectual property protection.</p>
            </div>
            <div className="group flex flex-col items-center p-6 bg-surface dark:bg-dark_surface/50 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 dark:hover:bg-dark_surface hover:-translate-y-2">
               <div className="bg-primary/10 p-4 rounded-full mb-4">
                <ProductivityIcon className="w-8 h-8 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-textPrimary dark:text-dark_textPrimary">Collaboration</h3>
              <p className="text-textSecondary dark:text-dark_textSecondary text-sm">Fostering partnerships and contributing to the open-source tech ecosystem.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-20 bg-gray-100/50 dark:bg-dark_surface/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-textPrimary dark:text-dark_textPrimary">Discover Our Core Solution</h2>
            <p className="mt-4 text-lg text-textSecondary dark:text-dark_textSecondary max-w-2xl mx-auto">
              A bespoke software solution to transform your business and drive growth.
            </p>
          </div>
          <div className="flex justify-center">
            {products && products.length > 0 && (
                <div className="max-w-2xl w-full bg-surface dark:bg-dark_surface border border-border dark:border-dark_border rounded-xl p-8 text-center transition-all duration-300 group hover:!border-primary/50 hover:shadow-2xl hover:shadow-primary/10 hover:[transform:perspective(1000px)_rotateX(2deg)_rotateY(-2deg)_scale(1.05)]">
                    <div className="flex justify-center mb-4">{getIcon(products[0].icon, { className: 'w-12 h-12 text-primary' })}</div>
                    <h3 className="text-2xl font-bold mb-2 text-textPrimary dark:text-dark_textPrimary">{products[0].name}</h3>
                    <p className="text-textSecondary dark:text-dark_textSecondary mb-4">{products[0].tagline}</p>
                    <Link to="/products" className="text-primary font-semibold hover:underline">
                        Learn More &rarr;
                    </Link>
                </div>
            )}
          </div>
        </div>
      </section>
      
      {/* Testimonial */}
      <section className="py-20 bg-transparent">
         <div className="container mx-auto px-6 text-center">
            <img src="https://picsum.photos/id/1025/100/100" alt="Testimonial author" className="w-24 h-24 rounded-full mx-auto mb-6 border-4 border-surface dark:border-dark_surface shadow-xl" />
            <blockquote className="max-w-3xl mx-auto">
              <Editable name="Testimonial Quote">
                <EditableText field="testimonialQuote" tag="p" textarea className="text-xl md:text-2xl font-medium text-textPrimary dark:text-dark_textPrimary" />
              </Editable>
              <footer className="mt-6">
                <Editable name="Testimonial Author">
                    <EditableText field="testimonialAuthor" tag="p" className="font-bold text-textPrimary dark:text-dark_textPrimary not-italic" />
                </Editable>
                <Editable name="Testimonial Role">
                     <EditableText field="testimonialRole" tag="p" className="text-textSecondary dark:text-dark_textSecondary" />
                </Editable>
              </footer>
            </blockquote>
         </div>
      </section>
    </div>
  );
};

export default HomePage;