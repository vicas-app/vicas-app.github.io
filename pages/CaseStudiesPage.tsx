import React from 'react';
import { useData } from '../contexts/DataContext';

const CaseStudiesPage: React.FC = () => {
  const { siteData } = useData();
  const caseStudies = siteData.caseStudies || [];

  return (
    <div className="bg-transparent py-20 animate-fadeIn">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-textPrimary dark:text-dark_textPrimary">Customer Success Stories</h1>
          <p className="mt-4 text-lg text-textSecondary dark:text-dark_textSecondary max-w-3xl mx-auto">
            See how leading companies are leveraging our apps to boost efficiency, foster collaboration, and drive tangible results.
          </p>
        </div>

        <div className="space-y-16">
          {caseStudies.map((study, index) => (
            <div key={index} className="bg-surface dark:bg-dark_surface/50 p-8 md:p-12 rounded-2xl shadow-lg border border-border dark:border-dark_border hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-300">
              <div className="grid md:grid-cols-3 gap-8">
                {/* Client Info & Results */}
                <div className="md:col-span-1 border-b md:border-b-0 md:border-r border-border dark:border-dark_border pb-8 md:pb-0 md:pr-8">
                  <h3 className="text-sm font-semibold text-textSecondary dark:text-dark_textSecondary uppercase tracking-wider mb-1">Client</h3>
                  <p className="text-2xl font-bold text-textPrimary dark:text-dark_textPrimary mb-4">{study.client}</p>
                  <h3 className="text-sm font-semibold text-textSecondary dark:text-dark_textSecondary uppercase tracking-wider mb-1">Industry</h3>
                  <p className="text-lg text-textPrimary dark:text-dark_textPrimary">{study.industry}</p>
                  
                  <div className="mt-8">
                    <h3 className="text-sm font-semibold text-textSecondary dark:text-dark_textSecondary uppercase tracking-wider mb-4">The Results</h3>
                    <div className="space-y-4">
                      {study.results.map(result => (
                        <div key={result.metric}>
                           <p className="text-3xl font-bold text-primary">{result.value}</p>
                           <p className="text-textSecondary dark:text-dark_textSecondary">{result.metric}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Challenge & Solution */}
                <div className="md:col-span-2">
                  <div>
                    <h4 className="text-xl font-bold text-textPrimary dark:text-dark_textPrimary mb-2">The Challenge</h4>
                    <p className="text-textSecondary dark:text-dark_textSecondary leading-relaxed">{study.challenge}</p>
                  </div>
                  <div className="mt-8">
                    <h4 className="text-xl font-bold text-textPrimary dark:text-dark_textPrimary mb-2">The Solution</h4>
                    <p className="text-textSecondary dark:text-dark_textSecondary leading-relaxed">{study.solution}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CaseStudiesPage;
