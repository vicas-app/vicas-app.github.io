import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { EditIcon, AddIcon, DeleteIcon } from '../components/icons';
import { useEditMode } from '../contexts/EditModeContext';
import { motion } from 'framer-motion';
import Modal from '../components/Modal';
import { BlogPost } from '../types';
import { useData } from '../contexts/DataContext';

const BlogPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const { isEditMode } = useEditMode();
  const { siteData, updateData } = useData();
  const posts = siteData.blog;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPost, setCurrentPost] = useState<Partial<BlogPost> | null>(null);

  const handleEdit = (post: BlogPost) => {
    setCurrentPost({ ...post });
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setCurrentPost({
      title: '',
      excerpt: '',
      author: 'V.I.C.A.S Staff',
      date: new Date().toISOString().split('T')[0],
      imageUrl: `https://picsum.photos/seed/${Math.random()}/800/600`,
      category: '',
      url: ''
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      updateData('blog', posts.filter(p => p.id !== id));
    }
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!currentPost) return;

    if ('id' in currentPost && currentPost.id) {
      updateData('blog', posts.map(p => p.id === currentPost.id ? currentPost as BlogPost : p));
    } else {
      const newPost = {
        ...currentPost,
        id: Date.now(),
      } as BlogPost;
      updateData('blog', [newPost, ...posts]);
    }
    setIsModalOpen(false);
    setCurrentPost(null);
  };
  
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!currentPost) return;
    setCurrentPost({
      ...currentPost,
      [e.target.name]: e.target.value,
    });
  };

  const FormField: React.FC<{ name: string, label: string, value: string, Component?: 'input' | 'textarea', type?: string }> = ({ name, label, value, Component = 'input', type = 'text' }) => (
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
          <h1 className="text-4xl md:text-5xl font-extrabold text-textPrimary dark:text-dark_textPrimary">From Our Blog</h1>
          <p className="mt-4 text-lg text-textSecondary dark:text-dark_textSecondary max-w-3xl mx-auto">
            Stay updated with the latest industry trends, product updates, and expert insights from the InnovateTech team.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => {
            const cardContent = (
              <>
                <div className="overflow-hidden">
                  <img src={post.imageUrl} alt={post.title} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <p className="text-sm text-primary font-semibold mb-2">{post.category}</p>
                  <h2 className="text-xl font-bold text-textPrimary dark:text-dark_textPrimary mb-3 flex-grow group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-textSecondary dark:text-dark_textSecondary mb-4">{post.excerpt}</p>
                  <div className="text-sm text-textSecondary dark:text-dark_textSecondary mt-auto pt-4 border-t border-border dark:border-dark_border">
                    <span>By {post.author}</span> &bull; <span>{post.date}</span>
                  </div>
                </div>
              </>
            );

            return (
              <div key={post.id} className="relative bg-surface dark:bg-dark_surface rounded-xl shadow-lg overflow-hidden flex flex-col group transition-all duration-300 border border-transparent hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 hover:[transform:perspective(1000px)_rotateX(2deg)_rotateY(-2deg)_scale(1.05)]">
                {isAuthenticated && isEditMode && (
                  <div className="absolute top-2 right-2 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button onClick={() => handleEdit(post)} className="w-9 h-9 bg-primary/80 backdrop-blur-sm text-white rounded-full flex items-center justify-center hover:bg-primary" aria-label={`Edit ${post.title}`}><EditIcon className="w-5 h-5" /></button>
                    <button onClick={() => handleDelete(post.id)} className="w-9 h-9 bg-red-500/80 backdrop-blur-sm text-white rounded-full flex items-center justify-center hover:bg-red-600" aria-label={`Delete ${post.title}`}><DeleteIcon className="w-5 h-5" /></button>
                  </div>
                )}
                
                {isEditMode ? cardContent : <a href={post.url} className="contents">{cardContent}</a>}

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
            aria-label="Add new blog post"
          >
            <AddIcon className="w-8 h-8" />
          </motion.button>
        )}
      </div>
      
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={currentPost?.id ? 'Edit Blog Post' : 'Add New Blog Post'}>
        {currentPost && (
          <form onSubmit={handleSave} className="space-y-4">
            <FormField name="title" label="Title" value={currentPost.title || ''} />
            <FormField name="category" label="Category" value={currentPost.category || ''} />
            <FormField name="url" label="Post URL" value={currentPost.url || ''} type="url" />
            <FormField name="author" label="Author" value={currentPost.author || ''} />
            <FormField name="excerpt" label="Excerpt" value={currentPost.excerpt || ''} Component="textarea" />
            <FormField name="imageUrl" label="Image URL" value={currentPost.imageUrl || ''} />
            <div className="flex justify-end pt-4">
              <button type="submit" className="bg-primary text-white font-semibold px-6 py-2 rounded-lg hover:bg-primary-dark transition-colors">
                Save Post
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};

export default BlogPage;