import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Phone, Clock, AlertCircle, Plus, RefreshCw } from 'lucide-react';
import Layout from '../components/layout/Layout';
import Button from '../components/ui/Button';
import FoodItemCard from '../components/food/FoodItemCard';
import RequestCard from '../components/requests/RequestCard';
import Badge from '../components/ui/Badge';
import Tabs from '../components/ui/Tabs';
import { useFridge } from '../hooks/useFridges';
import { useFoodItems } from '../hooks/useFoodItems';
import { useFridgeRequests } from '../hooks/useFridgeRequests';
import FoodCategoryFilter from '../components/food/FoodCategoryFilter';
import { FoodCategory, FoodItem } from '../types';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Textarea from '../components/ui/Textarea';
import { addFridgeRequest } from '../hooks/useFridgeRequests';
import { updateFoodItemStatus } from '../hooks/useFoodItems';

const FridgeDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { fridge, loading: loadingFridge, error: fridgeError } = useFridge(id || '');
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory | ''>('');
  const { foodItems, loading: loadingItems } = useFoodItems(id, selectedCategory as FoodCategory);
  const { requests } = useFridgeRequests(id);
  
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [isItemDetailModalOpen, setIsItemDetailModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<FoodItem | null>(null);
  
  const [requestForm, setRequestForm] = useState({
    itemName: '',
    category: 'other' as FoodCategory,
    quantity: 1,
    quantityUnit: 'kg',
    expiryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 7 days from now
    notes: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCategoryChange = (category: FoodCategory | '') => {
    setSelectedCategory(category);
  };

  const handleReserveItem = async (item: FoodItem) => {
    if (item && item.id) {
      try {
        // In a real app, we'd update the backend
        const result = await updateFoodItemStatus(item.id, 'reserved');
        if (result.success) {
          // After success, show confirmation to user
          alert(`Successfully reserved: ${item.name}`);
          // Refresh the page or update the item's status in the UI
          window.location.reload();
        }
      } catch (error) {
        console.error("Failed to reserve item:", error);
        alert("Failed to reserve item. Please try again.");
      }
    }
  };

  const handleViewItemDetails = (item: FoodItem) => {
    setSelectedItem(item);
    setIsItemDetailModalOpen(true);
  };

  const handleRequestInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setRequestForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmitRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fridge) return;
    
    setIsSubmitting(true);
    
    try {
      const result = await addFridgeRequest({
        fridge_id: fridge.id,
        item_name: requestForm.itemName,
        category: requestForm.category,
        quantity_needed: requestForm.quantity,
        quantity_unit: requestForm.quantityUnit,
        status: 'active',
        created_by: 'current-user', // In a real app, this would be the current user's ID
        expiry_date: requestForm.expiryDate
      });
      
      if (result.success) {
        setIsRequestModalOpen(false);
        // Reset form
        setRequestForm({
          itemName: '',
          category: 'other',
          quantity: 1,
          quantityUnit: 'kg',
          expiryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          notes: ''
        });
        
        // Show confirmation to user
        alert('Your request has been submitted successfully!');
        
        // Refresh the page to show the new request
        window.location.reload();
      }
    } catch (error) {
      console.error("Failed to submit request:", error);
      alert("Failed to submit request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loadingFridge) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-center py-12">Loading fridge details...</p>
        </div>
      </Layout>
    );
  }

  if (fridgeError || !fridge) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <h2 className="text-xl font-bold text-red-700 mb-2">Fridge Not Found</h2>
            <p className="text-red-600 mb-4">The community fridge you're looking for doesn't exist or has been removed.</p>
            <Link to="/fridges">
              <Button variant="primary">View All Fridges</Button>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const getStatusColor = (status: string): 'success' | 'warning' | 'danger' => {
    switch (status) {
      case 'operational':
        return 'success';
      case 'maintenance':
        return 'warning';
      case 'offline':
        return 'danger';
      default:
        return 'success';
    }
  };

  const statusText = {
    operational: 'Operational',
    maintenance: 'Under Maintenance',
    offline: 'Offline'
  };

  const capacityPercentage = Math.round((fridge.current_fill / fridge.capacity) * 100);

  return (
    <Layout>
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Fridge Header */}
          <div className="bg-white rounded-lg overflow-hidden">
            <div className="relative h-64 sm:h-80">
              <img 
                src={fridge.image_url || 'https://images.pexels.com/photos/5137664/pexels-photo-5137664.jpeg'} 
                alt={fridge.name} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                <div className="p-6 text-white">
                  <h1 className="text-3xl font-bold">{fridge.name}</h1>
                  <p className="mt-2 flex items-center">
                    <MapPin size={16} className="mr-1" />
                    {fridge.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 border-b border-gray-200">
              <div className="flex flex-wrap justify-between gap-4">
                <div>
                  <Badge variant={getStatusColor(fridge.status)} size="lg">
                    {statusText[fridge.status as keyof typeof statusText]}
                  </Badge>
                  
                  {fridge.status !== 'operational' && (
                    <div className="mt-2 flex items-center text-yellow-600">
                      <AlertCircle size={16} className="mr-1" />
                      <p className="text-sm">
                        {fridge.status === 'maintenance' 
                          ? 'This fridge is currently being serviced' 
                          : 'This fridge is temporarily unavailable'}
                      </p>
                    </div>
                  )}
                </div>
                
                <div className="flex space-x-4">
                  <Link to="/donate">
                    <Button variant="primary" icon={<Plus size={16} />}>
                      Donate Food
                    </Button>
                  </Link>
                  <Button 
                    variant="outline" 
                    icon={<RefreshCw size={16} />}
                    onClick={() => window.location.reload()}
                  >
                    Refresh
                  </Button>
                </div>
              </div>
              
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Contact Information</h3>
                  {fridge.contact_phone && (
                    <p className="mt-1 flex items-center text-gray-900">
                      <Phone size={16} className="mr-1" />
                      {fridge.contact_phone}
                    </p>
                  )}
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Opening Hours</h3>
                  <p className="mt-1 flex items-center text-gray-900">
                    <Clock size={16} className="mr-1" />
                    {fridge.opening_hours || '24 hours'}
                  </p>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Capacity</h3>
                  <div className="mt-1">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-gray-600">{fridge.current_fill}/{fridge.capacity} items ({capacityPercentage}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div 
                        className={`h-2.5 rounded-full ${
                          capacityPercentage < 70 
                            ? 'bg-green-500' 
                            : capacityPercentage < 90 
                            ? 'bg-yellow-500' 
                            : 'bg-red-500'
                        }`} 
                        style={{ width: `${capacityPercentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Tabs Section */}
          <div className="mt-8">
            <Tabs
              tabs={[
                {
                  id: 'available',
                  label: `Available Items (${foodItems.filter(item => item.status === 'available').length})`,
                  content: (
                    <div>
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                        <FoodCategoryFilter
                          selectedCategory={selectedCategory}
                          onChange={handleCategoryChange}
                        />
                      </div>
                      
                      {loadingItems ? (
                        <p className="text-center py-12">Loading items...</p>
                      ) : foodItems.filter(item => item.status === 'available').length === 0 ? (
                        <div className="text-center py-12 bg-gray-50 rounded-lg">
                          <h3 className="text-xl font-medium text-gray-900 mb-2">No available items</h3>
                          <p className="text-gray-500 mb-6">
                            There are currently no available food items in this fridge.
                          </p>
                          <div className="flex justify-center space-x-4">
                            <Link to="/donate">
                              <Button variant="primary">Donate Food</Button>
                            </Link>
                            <Button 
                              variant="outline" 
                              onClick={() => setIsRequestModalOpen(true)}
                            >
                              Request an Item
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                          {foodItems
                            .filter(item => item.status === 'available')
                            .map((item) => (
                              <FoodItemCard 
                                key={item.id} 
                                item={item} 
                                onReserve={handleReserveItem}
                                onViewDetails={handleViewItemDetails}
                              />
                            ))}
                        </div>
                      )}
                    </div>
                  ),
                },
                {
                  id: 'requests',
                  label: `Requests (${requests.filter(req => req.status === 'active').length})`,
                  content: (
                    <div>
                      <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold">Active Requests</h2>
                        <Button 
                          variant="primary"
                          onClick={() => setIsRequestModalOpen(true)}
                        >
                          Make a Request
                        </Button>
                      </div>
                      
                      {requests.filter(req => req.status === 'active').length === 0 ? (
                        <div className="text-center py-12 bg-gray-50 rounded-lg">
                          <h3 className="text-xl font-medium text-gray-900 mb-2">No active requests</h3>
                          <p className="text-gray-500 mb-6">
                            There are currently no active requests for this fridge.
                          </p>
                          <Button 
                            variant="primary"
                            onClick={() => setIsRequestModalOpen(true)}
                          >
                            Make a Request
                          </Button>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                          {requests
                            .filter(req => req.status === 'active')
                            .map((request) => (
                              <RequestCard 
                                key={request.id} 
                                request={request} 
                                onFulfill={() => {}}
                              />
                            ))}
                        </div>
                      )}
                    </div>
                  ),
                },
                {
                  id: 'about',
                  label: 'About',
                  content: (
                    <div className="max-w-3xl">
                      <h2 className="text-xl font-bold mb-4">About This Fridge</h2>
                      
                      {fridge.description && (
                        <div className="mb-6">
                          <p className="text-gray-700">{fridge.description}</p>
                        </div>
                      )}
                      
                      <div className="bg-gray-50 p-6 rounded-lg mb-6">
                        <h3 className="text-lg font-semibold mb-4">Guidelines</h3>
                        <ul className="list-disc pl-5 space-y-2 text-gray-700">
                          <li>All food must be unexpired and in good condition</li>
                          <li>Package food properly and label with contents and date</li>
                          <li>No raw meat, seafood or opened home-cooked meals</li>
                          <li>Take only what you need so others can benefit too</li>
                          <li>Keep the fridge clean and organized</li>
                          <li>Report any issues with the fridge to the contact number</li>
                        </ul>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-semibold mb-4">Location</h3>
                        <div className="h-64 bg-gray-100 rounded-lg overflow-hidden">
                          {/* In a real app, we'd embed a map here */}
                          <div className="h-full w-full flex items-center justify-center">
                            <p className="text-gray-500">Map showing location of {fridge.name}</p>
                          </div>
                        </div>
                        <p className="mt-2 text-gray-700">
                          <MapPin size={16} className="inline mr-1" />
                          {fridge.address}
                        </p>
                      </div>
                    </div>
                  ),
                },
              ]}
            />
          </div>
        </div>
      </div>
      
      {/* Request Item Modal */}
      <Modal
        isOpen={isRequestModalOpen}
        onClose={() => setIsRequestModalOpen(false)}
        title="Request an Item"
        size="md"
        footer={
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setIsRequestModalOpen(false)}>
              Cancel
            </Button>
            <Button 
              variant="primary" 
              onClick={handleSubmitRequest}
              isLoading={isSubmitting}
            >
              Submit Request
            </Button>
          </div>
        }
      >
        <form onSubmit={handleSubmitRequest}>
          <div className="space-y-4">
            <Input
              label="Item Name"
              name="itemName"
              value={requestForm.itemName}
              onChange={handleRequestInputChange}
              required
              fullWidth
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
              value={requestForm.category}
              onChange={(value) => setRequestForm(prev => ({ ...prev, category: value as FoodCategory }))}
              fullWidth
            />
            
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Quantity"
                name="quantity"
                type="number"
                min="1"
                value={requestForm.quantity.toString()}
                onChange={handleRequestInputChange}
                required
                fullWidth
              />
              
              <Select
                label="Unit"
                name="quantityUnit"
                options={[
                  { value: 'kg', label: 'Kilograms (kg)' },
                  { value: 'g', label: 'Grams (g)' },
                  { value: 'pcs', label: 'Pieces' },
                  { value: 'packets', label: 'Packets' },
                  { value: 'litres', label: 'Litres' },
                  { value: 'ml', label: 'Millilitres (ml)' },
                  { value: 'boxes', label: 'Boxes' }
                ]}
                value={requestForm.quantityUnit}
                onChange={(value) => setRequestForm(prev => ({ ...prev, quantityUnit: value }))}
                fullWidth
              />
            </div>
            
            <Input
              label="Needed By (Date)"
              name="expiryDate"
              type="date"
              value={requestForm.expiryDate}
              onChange={handleRequestInputChange}
              required
              fullWidth
            />
            
            <Textarea
              label="Additional Notes (Optional)"
              name="notes"
              value={requestForm.notes}
              onChange={handleRequestInputChange}
              rows={3}
              fullWidth
            />
          </div>
        </form>
      </Modal>
      
      {/* Item Detail Modal */}
      {selectedItem && (
        <Modal
          isOpen={isItemDetailModalOpen}
          onClose={() => setIsItemDetailModalOpen(false)}
          title={selectedItem.name}
          size="md"
          footer={
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsItemDetailModalOpen(false)}>
                Close
              </Button>
              {selectedItem.status === 'available' && (
                <Button 
                  variant="primary" 
                  onClick={() => {
                    handleReserveItem(selectedItem);
                    setIsItemDetailModalOpen(false);
                  }}
                >
                  Reserve Item
                </Button>
              )}
            </div>
          }
        >
          <div className="space-y-4">
            <img 
              src={selectedItem.image_url || 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg'} 
              alt={selectedItem.name} 
              className="w-full h-48 object-cover rounded-lg"
            />
            
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-bold">{selectedItem.name}</h3>
              <Badge variant="primary">
                {selectedItem.category.split('_').map(word => 
                  word.charAt(0).toUpperCase() + word.slice(1)
                ).join(' ')}
              </Badge>
            </div>
            
            <p className="text-gray-700">{selectedItem.description}</p>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="text-sm font-medium text-gray-500">Quantity</h4>
                <p className="text-gray-900">{selectedItem.quantity} {selectedItem.quantity_unit}</p>
              </div>
              
              <div>
                <h4 className="text-sm font-medium text-gray-500">Expiry Date</h4>
                <p className="text-gray-900">{new Date(selectedItem.expiry_date).toLocaleDateString()}</p>
              </div>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-gray-500">Donated By</h4>
              <p className="text-gray-900">{selectedItem.donor_name || 'Anonymous'}</p>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-gray-500">Status</h4>
              <Badge 
                variant={
                  selectedItem.status === 'available' ? 'success' :
                  selectedItem.status === 'reserved' ? 'primary' :
                  selectedItem.status === 'taken' ? 'default' :
                  'danger'
                }
              >
                {selectedItem.status.charAt(0).toUpperCase() + selectedItem.status.slice(1)}
              </Badge>
            </div>
          </div>
        </Modal>
      )}
    </Layout>
  );
};

export default FridgeDetailPage;