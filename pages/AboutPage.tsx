import React from 'react';
import { TeamMember } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { useEditMode } from '../contexts/EditModeContext';
import Editable from '../components/Editable';
import { AddIcon, DeleteIcon } from '../components/icons';
import { motion } from 'framer-motion';
import { useData } from '../contexts/DataContext';


const FloatingShapes = () => (
    <div className="floating-shapes-container">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
        <div className="floating-shape shape-4"></div>
    </div>
);


const AboutPage: React.FC = () => {
    const { isAuthenticated } = useAuth();
    const { isEditMode } = useEditMode();
    const { siteData, updateData } = useData();
    const content = siteData.about;
    const team = siteData.team;

    const handleTextChange = (field: keyof typeof content, value: string) => {
        // FIX: Explicitly convert field to string to avoid potential runtime errors with symbols in template literals.
        updateData(`about/${String(field)}`, value);
    };

    const handleTeamChange = (index: number, field: keyof TeamMember, value: string) => {
        const newTeam = [...team];
        (newTeam[index] as any)[field] = value;
        updateData('team', newTeam);
    };

    const handleAddMember = () => {
        const newMember: TeamMember = { name: 'New Member', role: 'New Role', bio: 'Enter bio here.', imageUrl: 'https://picsum.photos/seed/new/400/400' };
        updateData('team', [...team, newMember]);
    };

    const handleDeleteMember = (index: number) => {
        if (window.confirm('Are you sure you want to delete this team member?')) {
            const newTeam = team.filter((_: any, i: number) => i !== index);
            updateData('team', newTeam);
        }
    };

    const commonInputClass = "bg-primary/10 dark:bg-dark_surface text-textPrimary dark:text-dark_textPrimary border border-primary rounded-md p-1 w-full focus:outline-none focus:ring-2 focus:ring-primary";

  return (
    <div>
      {/* Mission/Vision Section */}
      <section className="bg-transparent py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-textPrimary dark:text-dark_textPrimary">Our Vision & Mission</h1>
          <div className="mt-4 text-lg md:text-xl text-textSecondary dark:text-dark_textSecondary max-w-3xl mx-auto">
            <Editable name="Vision Statement">
              <strong>Vision:</strong>
              {isEditMode ? 
                <textarea value={content.vision} onChange={e => handleTextChange('vision', e.target.value)} className={commonInputClass} rows={4} /> :
                ` ${content.vision}`
              }
            </Editable>
          </div>
           <div className="mt-4 text-lg md:text-xl text-textSecondary dark:text-dark_textSecondary max-w-3xl mx-auto">
            <Editable name="Mission Statement">
              <strong>Mission:</strong>
               {isEditMode ?
                <textarea value={content.mission} onChange={e => handleTextChange('mission', e.target.value)} className={commonInputClass} rows={3} /> :
                ` ${content.mission}`
              }
            </Editable>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-gray-100/50 dark:bg-dark_surface/30 relative">
        <FloatingShapes />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-textPrimary dark:text-dark_textPrimary mb-4">About V.I.C.A.S</h2>
              <Editable name="About Story Paragraph 1">
                {isEditMode ? 
                  <textarea value={content.story1} onChange={e => handleTextChange('story1', e.target.value)} className={`${commonInputClass} leading-relaxed mb-4`} rows={5} /> :
                  <p className="text-textSecondary dark:text-dark_textSecondary leading-relaxed mb-4">{content.story1}</p>
                }
              </Editable>
              <Editable name="About Story Paragraph 2">
                {isEditMode ? 
                  <textarea value={content.story2} onChange={e => handleTextChange('story2', e.target.value)} className={`${commonInputClass} leading-relaxed`} rows={5} /> :
                  <p className="text-textSecondary dark:text-dark_textSecondary leading-relaxed">{content.story2}</p>
                }
              </Editable>
            </div>
            <div>
              <img src="https://picsum.photos/seed/about/800/600" alt="Team working" className="rounded-xl shadow-2xl"/>
            </div>
          </div>
        </div>
      </section>
      
       <section className="py-20 bg-transparent">
        <div className="container mx-auto px-6">
           <h2 className="text-3xl font-bold text-textPrimary dark:text-dark_textPrimary text-center mb-12">Our Commitments</h2>
           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
              <div className="bg-surface dark:bg-dark_surface/30 p-6 rounded-lg">
                  <h3 className="text-xl font-bold mb-2 text-primary">Performance</h3>
                  <p className="text-textSecondary dark:text-dark_textSecondary">We ensure the highest standards through rigorous testing (TDD/BDD), CI/CD pipelines, and SLA-driven support for all our clients.</p>
              </div>
              <div className="bg-surface dark:bg-dark_surface/30 p-6 rounded-lg">
                  <h3 className="text-xl font-bold mb-2 text-primary">Innovation</h3>
                  <p className="text-textSecondary dark:text-dark_textSecondary">Our dedicated R&D labs explore AI, IoT, and quantum computing to deliver future-proof solutions using microservices and cloud-native platforms.</p>
              </div>
              <div className="bg-surface dark:bg-dark_surface/30 p-6 rounded-lg">
                  <h3 className="text-xl font-bold mb-2 text-primary">Responsibility</h3>
                  <p className="text-textSecondary dark:text-dark_textSecondary">We build ethical tech, complying with GDPR, NDPR, and global infosec standards, while promoting digital literacy through mentorship programs.</p>
              </div>
              <div className="bg-surface dark:bg-dark_surface/30 p-6 rounded-lg">
                  <h3 className="text-xl font-bold mb-2 text-primary">Results</h3>
                  <p className="text-textSecondary dark:text-dark_textSecondary">Our work is ROI-driven, focusing on metrics like reduced downtime and automation gains, delivered on-time and on-budget via agile delivery.</p>
              </div>
           </div>
        </div>
       </section>
       
      {/* Meet the Team Section */}
      <section className="py-20 bg-gray-100/50 dark:bg-dark_surface/30">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-textPrimary dark:text-dark_textPrimary text-center mb-12">Meet the Leadership Team</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="relative text-center bg-surface dark:bg-dark_surface p-6 rounded-xl shadow-lg border border-transparent transition-all duration-300 hover:border-primary/50 hover:shadow-primary/10 hover:[transform:perspective(1000px)_rotateX(2deg)_rotateY(-2deg)_scale(1.05)]">
                {isEditMode && (
                    <button onClick={() => handleDeleteMember(index)} className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors">
                        <DeleteIcon className="w-5 h-5" />
                    </button>
                )}
                <img src={member.imageUrl} alt={member.name} className="w-40 h-40 rounded-full mx-auto mb-4 object-cover shadow-lg" />
                <Editable name="Member Name">
                  {isEditMode ? 
                    <input value={member.name} onChange={e => handleTeamChange(index, 'name', e.target.value)} className={`${commonInputClass} text-center text-xl font-bold`} /> :
                    <h3 className="text-xl font-bold text-textPrimary dark:text-dark_textPrimary">{member.name}</h3>
                  }
                </Editable>
                <Editable name="Member Role">
                  {isEditMode ? 
                    <input value={member.role} onChange={e => handleTeamChange(index, 'role', e.target.value)} className={`${commonInputClass} text-center text-primary dark:text-green-400 font-semibold mb-2`} /> :
                    <p className="text-primary dark:text-green-400 font-semibold mb-2">{member.role}</p>
                  }
                </Editable>
                <Editable name="Member Bio">
                  {isEditMode ? 
                    <textarea value={member.bio} onChange={e => handleTeamChange(index, 'bio', e.target.value)} className={`${commonInputClass} text-center text-sm`} rows={4} /> :
                    <p className="text-textSecondary dark:text-dark_textSecondary text-sm">{member.bio}</p>
                  }
                </Editable>
              </div>
            ))}
          </div>
          {isAuthenticated && isEditMode && (
              <div className="flex justify-center mt-12">
                <motion.button
                    onClick={handleAddMember}
                    className="flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-lg hover:bg-primary-dark transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <AddIcon className="w-6 h-6" /> Add Team Member
                </motion.button>
              </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;