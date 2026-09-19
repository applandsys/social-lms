"use client";

import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search, Save, X, Loader2 } from 'lucide-react';

type Category = {
  id: string;
  name: string;
  description: string;
  icon: string;
  createdAt: string;
};

export default function MarketplaceCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    description: '',
    icon: ''
  });

  const filteredCategories = categories.filter(cat => 
    cat.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    (cat.description && cat.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const fetchCategories = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_PATH || 'http://localhost:8000/api'}/categories/marketplace`);
      if (res.ok) {
        const data = await res.json();
        setCategories(data);
      }
    } catch (error) {
      console.error("Failed to fetch categories", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleEdit = (category: Category) => {
    setFormData({
      id: category.id,
      name: category.name,
      description: category.description,
      icon: category.icon
    });
    setIsEditing(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this category?')) {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_PATH || 'http://localhost:8000/api'}/categories/marketplace/${id}`, {
          method: 'DELETE',
          credentials: 'include',
        });
        if (res.ok) {
          setCategories(categories.filter(c => c.id !== id));
        } else {
          alert('Failed to delete category');
        }
      } catch (error) {
        console.error("Error deleting category", error);
      }
    }
  };

  const handleCancelEdit = () => {
    setFormData({ id: '', name: '', description: '', icon: '' });
    setIsEditing(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    try {
      const url = `${process.env.NEXT_PUBLIC_PATH || 'http://localhost:8000/api'}/categories/marketplace${isEditing ? `/${formData.id}` : ''}`;
      const method = isEditing ? 'PUT' : 'POST';
      
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          name: formData.name,
          description: formData.description,
          icon: formData.icon
        }),
      });

      if (res.ok) {
        fetchCategories();
        handleCancelEdit();
      } else {
        alert("Failed to save category");
      }
    } catch (error) {
      console.error("Error saving category", error);
      alert("Error saving category");
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 w-full animate-in fade-in duration-500">
      
      {/* LEFT SIDE - ADD/EDIT FORM (1/3 width) */}
      <div className="w-full md:w-1/3">
        <div className="bg-white dark:bg-gray-950 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 sticky top-6">
          <div className="flex items-center gap-3 mb-6">
            <div className={`p-2 rounded-xl ${isEditing ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/30' : 'bg-purple-100 text-purple-600 dark:bg-purple-900/30'}`}>
              {isEditing ? <Edit2 className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
            </div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              {isEditing ? 'Edit Category' : 'Add Marketplace Category'}
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Category Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="e.g. Digital Products"
                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-gray-900 dark:text-white outline-none"
              />
            </div>

            <div>
              <label htmlFor="icon" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Icon Image (URL or Emoji)
              </label>
              <input
                type="text"
                id="icon"
                value={formData.icon}
                onChange={(e) => setFormData({...formData, icon: e.target.value})}
                placeholder="e.g. 💻 or https://..."
                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-gray-900 dark:text-white outline-none"
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Description
              </label>
              <textarea
                id="description"
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Short description of this category..."
                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-gray-900 dark:text-white outline-none resize-none"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-white font-medium transition-all shadow-sm ${
                  isEditing 
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600' 
                    : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700'
                }`}
              >
                <Save className="w-4 h-4" />
                {isEditing ? 'Update Category' : 'Save Category'}
              </button>
              
              {isEditing && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="p-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-xl transition-all"
                  title="Cancel Edit"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* RIGHT SIDE - LIST VIEW (2/3 width) */}
      <div className="w-full md:w-2/3">
        <div className="bg-white dark:bg-gray-950 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
          
          {/* List Header & Search */}
          <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Marketplace Categories List
              <span className="ml-3 inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 text-xs font-medium">
                {categories.length} Total
              </span>
            </h2>
            
            <div className="relative w-full sm:w-64">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-sm outline-none text-gray-900 dark:text-white"
              />
            </div>
          </div>

          {/* List Content */}
          <div className="p-0">
            {isLoading ? (
              <div className="p-12 text-center flex flex-col items-center">
                <Loader2 className="w-8 h-8 text-purple-500 animate-spin mb-4" />
                <h3 className="text-gray-900 dark:text-white font-medium mb-1">Loading categories...</h3>
              </div>
            ) : filteredCategories.length === 0 ? (
              <div className="p-12 text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-gray-50 dark:bg-gray-900 rounded-full flex items-center justify-center mb-4">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-gray-900 dark:text-white font-medium mb-1">No categories found</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Try adjusting your search query.</p>
              </div>
            ) : (
              <ul className="divide-y divide-gray-100 dark:divide-gray-800">
                {filteredCategories.map((category) => (
                  <li key={category.id} className="p-4 sm:px-6 hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors group">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4 flex-1 min-w-0">
                        <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-2xl flex-shrink-0 overflow-hidden">
                          {category.icon?.startsWith('http') ? (
                            <img src={category.icon} alt={category.name} className="w-full h-full object-cover" />
                          ) : (
                            <span>{category.icon}</span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-base font-semibold text-gray-900 dark:text-white truncate">
                            {category.name}
                          </h4>
                          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                            {category.description || 'No description provided.'}
                          </p>
                          <div className="mt-2 text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                            Created {category.createdAt}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleEdit(category)}
                          className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/40 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(category.id)}
                          className="p-2 text-red-600 bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
