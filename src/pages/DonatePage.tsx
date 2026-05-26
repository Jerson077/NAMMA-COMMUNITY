import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, Camera, Trash2 } from 'lucide-react';
import Layout from '../components/layout/Layout';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Textarea from '../components/ui/Textarea';
import { useFridges } from '../hooks/useFridges';
import { FoodCategory } from '../types';
import { addFoodItem } from '../hooks/useFoodItems';
import { useAuth } from '../context/AuthContext';
import { v4 as uuidv4 } from 'uuid';

const DonatePage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { fridges, loading: loadingFridges } = useFridges();
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'other' as FoodCategory,
    quantity: 1,
    quantityUnit: 'pcs',
    expiryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 3 days from now
    fridgeId: '',
    imageUrl: ''
  });
  
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const imageUrl = reader.result as string;
        setPreviewImage(imageUrl);
        setFormData(prev => ({
          ...prev,
          imageUrl: imageUrl
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setPreviewImage(null);
    setFormData(prev => ({
      ...prev,
      imageUrl: ''
    }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Item name is required';
    }
    
    if (!formData.fridgeId) {
      newErrors.fridgeId = 'Please select a fridge';
    }
    
    if (!formData.quantity || formData.quantity <= 0) {
      newErrors.quantity = 'Please enter a valid quantity';
    }
    
    if (!formData.expiryDate) {
      newErrors.expiryDate = 'Expiry date is required';
    } else {
      const expiryDate = new Date(formData.expiryDate);
      const now = new Date();
      
      if (expiryDate <= now) {
        newErrors.expiryDate = 'Expiry date must be in the future';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    if (!user) {
      alert('Please log in to donate food');
      navigate('/login');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const selectedFridge = fridges.find(f => f.id === formData.fridgeId);
      
      if (!selectedFridge) {
        throw new Error('Selected fridge not found');
      }

      const foodItem = {
        id: uuidv4(), // Generate a new UUID for the food item
        name: formData.name,
        description: formData.description,
        category: formData.category,
        quantity: formData.quantity,
        quantity_unit: formData.quantityUnit,
        expiry_date: formData.expiryDate,
        fridge_id: selectedFridge.id,
        donor_id: user.id,
        donor_name: user.name || 'Anonymous',
        status: 'available' as const,
        image_url: formData.imageUrl || 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg',
        created_at: new Date().toISOString()
      };
      
      const result = await addFoodItem(foodItem);
      
      if (result.success) {
        alert('Thank you for your donation!');
        navigate(`/fridges/${formData.fridgeId}`);
      } else {
        throw new Error(result.error || 'Failed to submit donation');
      }
    } catch (error) {
      console.error('Failed to submit donation:', error);
      alert(error instanceof Error ? error.message : 'Failed to submit donation. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Donate Food
            </h1>
            <p className="mt-4 text-lg text-gray-500">
              Share your surplus food with the community. Fill out the form below to list an item for donation.
            </p>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-6 sm:p-8 shadow-sm">
            <form onSubmit={handleSubmit}>
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Item Details</h2>
                  
                  <div className="space-y-4">
                    <Input
                      label="Item Name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      error={errors.name}
                      required
                      fullWidth
                    />
                    
                    <Textarea
                      label="Description (Optional)"
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      fullWidth
                      rows={3}
                      placeholder="Describe the item, its condition, etc."
                    />
                    
                    <Select
                      label="Category"
                      name="category"
                      options={[
                        { value: 'fruits', label: 'Fruits' },
                        { value: 'vegetables', label: 'Vegetables' },
                        { value: 'dairy', label: 'Dairy' },
                        { value: 'bakery', label: 'Bakery' },
                        { value: 'ready_meals', label: 'Ready Meals' },
                        { value: 'beverages', label: 'Beverages' },
                        { value: 'pantry', label: 'Pantry' },
                        { value: 'other', label: 'Other' }
                      ]}
                      value={formData.category}
                      onChange={(value) => setFormData(prev => ({ ...prev, category: value as FoodCategory }))}
                      fullWidth
                    />
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input
                        label="Quantity"
                        name="quantity"
                        type="number"
                        min="1"
                        value={formData.quantity.toString()}
                        onChange={handleInputChange}
                        error={errors.quantity}
                        required
                        fullWidth
                      />
                      
                      <Select
                        label="Unit"
                        name="quantityUnit"
                        options={[
                          { value: 'pcs', label: 'Pieces' },
                          { value: 'kg', label: 'Kilograms (kg)' },
                          { value: 'g', label: 'Grams (g)' },
                          { value: 'packets', label: 'Packets' },
                          { value: 'litres', label: 'Litres' },
                          { value: 'ml', label: 'Millilitres (ml)' },
                          { value: 'boxes', label: 'Boxes' }
                        ]}
                        value={formData.quantityUnit}
                        onChange={(value) => setFormData(prev => ({ ...prev, quantityUnit: value }))}
                        fullWidth
                      />
                    </div>
                    
                    <Input
                      label="Expiry Date"
                      name="expiryDate"
                      type="date"
                      value={formData.expiryDate}
                      onChange={handleInputChange}
                      error={errors.expiryDate}
                      required
                      fullWidth
                    />
                  </div>
                </div>
                
                <div className="pt-4 border-t border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Image</h2>
                  
                  {previewImage ? (
                    <div className="mt-2 relative">
                      <img 
                        src={previewImage} 
                        alt="Preview" 
                        className="w-full h-48 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={removeImage}
                        className="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ) : (
                    <div className="mt-2">
                      <label className="block">
                        <div className="flex justify-center items-center w-full h-32 px-4 transition bg-white border-2 border-gray-300 border-dashed rounded-md appearance-none cursor-pointer hover:border-gray-400 focus:outline-none">
                          <div className="flex flex-col items-center justify-center">
                            <div className="flex flex-col items-center justify-center">
                              <Upload className="w-8 h-8 text-gray-400" />
                              <p className="pt-1 text-sm tracking-wider text-gray-400 group-hover:text-gray-600">
                                Upload an image
                              </p>
                            </div>
                            <p className="text-xs text-gray-500 mt-2">PNG, JPG, GIF up to 10MB</p>
                          </div>
                          <input 
                            type="file" 
                            accept="image/*" 
                            className="hidden" 
                            onChange={handleImageUpload}
                          />
                        </div>
                      </label>
                      <div className="mt-2">
                        <button
                          type="button"
                          className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-gray-700 bg-white rounded-md border border-gray-300 hover:bg-gray-50"
                          onClick={() => document.querySelector('input[type="file"]')?.click()}
                        >
                          <Camera size={14} className="mr-2" />
                          Take a photo
                        </button>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="pt-4 border-t border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Select a Fridge</h2>
                  
                  {loadingFridges ? (
                    <p>Loading fridges...</p>
                  ) : (
                    <Select
                      label="Community Fridge"
                      name="fridgeId"
                      options={[
                        { value: '', label: 'Select a fridge' },
                        ...fridges
                          .filter(fridge => fridge.status === 'operational')
                          .map(fridge => ({ 
                            value: fridge.id, 
                            label: `${fridge.name} - ${fridge.address}` 
                          }))
                      ]}
                      value={formData.fridgeId}
                      onChange={(value) => setFormData(prev => ({ ...prev, fridgeId: value }))}
                      error={errors.fridgeId}
                      required
                      fullWidth
                    />
                  )}
                  
                  {formData.fridgeId && (
                    <div className="mt-4">
                      <div className="bg-green-50 rounded-lg p-4">
                        <h3 className="text-sm font-medium text-green-800">Selected Fridge Details</h3>
                        {(() => {
                          const selectedFridge = fridges.find(f => f.id === formData.fridgeId);
                          if (selectedFridge) {
                            return (
                              <div className="mt-2 text-sm text-green-700">
                                <p><strong>Location:</strong> {selectedFridge.address}</p>
                                <p><strong>Current Capacity:</strong> {selectedFridge.current_fill}/{selectedFridge.capacity} items</p>
                                <p><strong>Opening Hours:</strong> {selectedFridge.opening_hours || '24 hours'}</p>
                              </div>
                            );
                          }
                          return null;
                        })()}
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex justify-end pt-6 border-t border-gray-200">
                  <div className="flex space-x-3">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => navigate(-1)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      variant="primary"
                      isLoading={isSubmitting}
                    >
                      Donate Item
                    </Button>
                  </div>
                </div>
              </div>
            </form>
          </div>
          
          <div className="mt-8 bg-green-50 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Donation Guidelines</h2>
            <ul className="list-disc pl-5 space-y-1 text-gray-700">
              <li>All food must be unexpired and in good condition</li>
              <li>Package food properly and label with contents and date</li>
              <li>No raw meat, seafood or opened home-cooked meals</li>
              <li>Please be accurate about expiry dates and quantities</li>
              <li>By donating, you confirm the food is safe for consumption</li>
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default DonatePage;