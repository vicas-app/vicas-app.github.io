import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { EditIcon, AddIcon, DeleteIcon } from '../components/icons';
import { useEditMode } from '../contexts/EditModeContext';
import { motion } from 'framer-motion';
import Modal from '../components/Modal';
import { Programme } from '../types';
import { useData } from '../contexts/DataContext';

const LevelBadge: React.FC<{ level: 'Beginner' | 'Intermediate' | 'Advanced' }> = ({ level }) => {
    const levelColors = {
        Beginner: 'bg-green-500/10 text-green-500',
        Intermediate: 'bg-yellow-500/10 text-yellow-500',
        Advanced: 'bg-red-500/10 text-red-500',
    };
    return (
        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${levelColors[level]}`}>
            {level}
        </span>
    );
};

const ProgrammesPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const { isEditMode } = useEditMode();
  const { siteData, updateData } = useData();
  const programmes = siteData.programmes;
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentProgramme, setCurrentProgramme] = useState<Partial<Programme> | null>(null);

  const handleEdit = (programme: Programme) => {
    setCurrentProgramme({ ...programme });
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setCurrentProgramme({
      title: 'New Programme',
      category: 'Technology',
      instructor: '',
      instructorImage: `https://picsum.photos/seed/${Math.random()}/100/100`,
      duration: '4 Weeks',
      level: 'Beginner',
      description: 'A new exciting programme.',
      coverImage: `https://picsum.photos/seed/${Math.random()}/800/600`,
      url: '#'
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this programme?')) {
      updateData('programmes', programmes.filter(p => p.id !== id));
    }
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!currentProgramme) return;

    if ('id' in currentProgramme && currentProgramme.id) {
      updateData('programmes', programmes.map(p => p.id === currentProgramme.id ? currentProgramme as Programme : p));
    } else {
      const newProgramme = {
        ...currentProgramme,
        id: Date.now(),
      } as Programme;
      updateData('programmes', [newProgramme, ...programmes]);
    }
    setIsModalOpen(false);
    setCurrentProgramme(null);
  };
  
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    if (!currentProgramme) return;
    setCurrentProgramme({
      ...currentProgramme,
      [e.target.name]: e.target.value,
    });
  };

  const FormField: React.FC<{ name: keyof Omit<Programme, 'id' | 'level'>, label: string, value: string, Component?: 'input' | 'textarea', type?: string }> = ({ name, label, value, Component = 'input', type = 'text' }) => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-textSecondary dark:text-dark_textSecondary mb-1">{label}</label>
      <Component
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={handleFormChange}
        required
        className="w-full px-4 py-2 bg-background dark:bg-dark_background border border-border dark:border-dark_border rounded-lg focus:ring-primary focus:border-primary text-textPrimary dark:text-dark_textPrimary"
        {...(Component === 'textarea' && { rows: 4 })}
      />
    </div>
  );

  return (
    <div className="py-20 animate-fadeIn bg-transparent">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-textPrimary dark:text-dark_textPrimary">Expand Your Skillset</h1>
          <p className="mt-4 text-lg text-textSecondary dark:text-dark_textSecondary max-w-3xl mx-auto">
            Discover our expert-led programmes designed to equip you with the most in-demand skills in technology, business, and creative arts.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programmes.map((programme) => {
            const cardContent = (
              <>
                <div className="relative overflow-hidden">
                  <img src={programme.coverImage} alt={programme.title} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
                  <span className="absolute top-4 right-4 bg-primary/80 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full">{programme.category}</span>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h2 className="text-xl font-bold text-textPrimary dark:text-dark_textPrimary mb-3 flex-grow group-hover:text-primary transition-colors">
                    {programme.title}
                  </h2>
                  <p className="text-textSecondary dark:text-dark_textSecondary mb-4 text-sm">{programme.description}</p>
                  <div className="flex items-center gap-3 my-4">
                      <img src={programme.instructorImage} alt={programme.instructor} className="w-10 h-10 rounded-full object-cover"/>
                      <div>
                          <p className="text-sm font-semibold text-textPrimary dark:text-dark_textPrimary">{programme.instructor}</p>
                          <p className="text-xs text-textSecondary dark:text-dark_textSecondary">Instructor</p>
                      </div>
                  </div>
                  <div className="mt-auto pt-4 border-t border-border dark:border-dark_border flex justify-between items-center text-sm">
                    <div className="text-textSecondary dark:text-dark_textSecondary">
                      <span className="font-semibold">{programme.duration}</span>
                    </div>
                    <LevelBadge level={programme.level} />
                  </div>
                  {!isEditMode &&
                    <div className="w-full mt-6 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold py-3 rounded-lg text-center">
                        View Programme
                    </div>
                  }
                </div>
              </>
            );

            return (
              <div key={programme.id} className="relative bg-surface dark:bg-dark_surface rounded-xl shadow-lg overflow-hidden flex flex-col group transition-all duration-300 border border-transparent hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 hover:[transform:perspective(1000px)_rotateX(2deg)_rotateY(-2deg)_scale(1.05)]">
                {isAuthenticated && isEditMode && (
                  <div className="absolute top-2 right-2 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button onClick={() => handleEdit(programme)} className="w-9 h-9 bg-primary/80 backdrop-blur-sm text-white rounded-full flex items-center justify-center hover:bg-primary" aria-label={`Edit ${programme.title}`}><EditIcon className="w-5 h-5" /></button>
                    <button onClick={() => handleDelete(programme.id)} className="w-9 h-9 bg-red-500/80 backdrop-blur-sm text-white rounded-full flex items-center justify-center hover:bg-red-600" aria-label={`Delete ${programme.title}`}><DeleteIcon className="w-5 h-5" /></button>
                  </div>
                )}
                {isEditMode ? cardContent : <a href={programme.url} className="contents">{cardContent}</a>}
              </div>
            )
          })}
        </div>

        {isAuthenticated && isEditMode && (
          <motion.button
            onClick={handleAdd}
            className="fixed bottom-24 right-6 w-16 h-16 bg-primary rounded-full text-white flex items-center justify-center shadow-lg z-40"
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Add new programme"
          >
            <AddIcon className="w-8 h-8" />
          </motion.button>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={currentProgramme?.id ? 'Edit Programme' : 'Add New Programme'}>
        {currentProgramme && (
          <form onSubmit={handleSave} className="space-y-4">
            <FormField name="title" label="Title" value={currentProgramme.title || ''} />
            <div className="grid grid-cols-2 gap-4">
                <FormField name="category" label="Category" value={currentProgramme.category || ''} />
                <FormField name="duration" label="Duration" value={currentProgramme.duration || ''} />
            </div>
            <FormField name="url" label="Programme URL" value={currentProgramme.url || ''} type="url" />
            <div className="grid grid-cols-2 gap-4">
                <FormField name="instructor" label="Instructor" value={currentProgramme.instructor || ''} />
                <div>
                    <label htmlFor="level" className="block text-sm font-medium text-textSecondary dark:text-dark_textSecondary mb-1">Level</label>
                    <select id="level" name="level" value={currentProgramme.level || 'Beginner'} onChange={handleFormChange} className="w-full px-4 py-2 bg-background dark:bg-dark_background border border-border dark:border-dark_border rounded-lg focus:ring-primary focus:border-primary text-textPrimary dark:text-dark_textPrimary">
                        <option>Beginner</option>
                        <option>Intermediate</option>
                        <option>Advanced</option>
                    </select>
                </div>
            </div>
            <FormField name="description" label="Description" value={currentProgramme.description || ''} Component="textarea" />
             <div className="grid grid-cols-2 gap-4">
                <FormField name="coverImage" label="Cover Image URL" value={currentProgramme.coverImage || ''} />
                <FormField name="instructorImage" label="Instructor Image URL" value={currentProgramme.instructorImage || ''} />
             </div>
            <div className="flex justify-end pt-4">
              <button type="submit" className="bg-primary text-white font-semibold px-6 py-2 rounded-lg hover:bg-primary-dark transition-colors">
                Save Programme
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};

export default ProgrammesPage;