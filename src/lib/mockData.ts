import { Fridge, FoodItem, FridgeRequest, Notification } from '../types';
import { format, addDays } from 'date-fns';
import { chennaiAreas } from './chennaiAreas';
import { v4 as uuidv4 } from 'uuid';

// Generate random fridges based on Chennai areas
export const mockFridges: Fridge[] = chennaiAreas.slice(0, 10).map((area) => ({
  id: uuidv4(), // Use proper UUID instead of f-1 style IDs
  name: `${area.name} Community Fridge`,
  address: `${Math.floor(Math.random() * 100) + 1}, ${['Main Road', 'Cross Street', 'Avenue', 'Temple Street'][Math.floor(Math.random() * 4)]}, ${area.name}, Chennai`,
  latitude: area.latitude + (Math.random() * 0.01 - 0.005),
  longitude: area.longitude + (Math.random() * 0.01 - 0.005),
  status: 'operational',
  capacity: Math.floor(Math.random() * 30) + 20,
  current_fill: Math.floor(Math.random() * 20),
  admin_id: uuidv4(),
  contact_phone: `+91 ${Math.floor(Math.random() * 10000000000).toString().padStart(10, '0')}`,
  description: `A community fridge located in ${area.name} to help reduce food waste and support those in need.`,
  image_url: [
    'https://images.pexels.com/photos/2846217/pexels-photo-2846217.jpeg',
    'https://images.pexels.com/photos/15351642/pexels-photo-15351642.jpeg',
    'https://images.pexels.com/photos/5560110/pexels-photo-5560110.jpeg',
    'https://images.pexels.com/photos/5560867/pexels-photo-5560867.jpeg',
    'https://images.pexels.com/photos/5560947/pexels-photo-5560947.jpeg'
  ][Math.floor(Math.random() * 5)],
  opening_hours: '24 hours',
  created_at: format(new Date(2023, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1), 'yyyy-MM-dd'),
  area: area.name
}));

// Initialize empty food items array - items will be added through donations
export const mockFoodItems: FoodItem[] = [];

// Generate random fridge requests
export const mockFridgeRequests: FridgeRequest[] = mockFridges.slice(0, 5).map((fridge) => ({
  id: uuidv4(),
  fridge_id: fridge.id,
  item_name: 'Food Items',
  category: 'other',
  quantity_needed: Math.floor(Math.random() * 10) + 1,
  quantity_unit: ['kg', 'pcs', 'packets', 'litres', 'boxes'][Math.floor(Math.random() * 5)],
  created_by: uuidv4(),
  status: ['active', 'fulfilled', 'expired'][Math.floor(Math.random() * 3)] as FridgeRequest['status'],
  created_at: format(new Date(), 'yyyy-MM-dd'),
  expiry_date: format(addDays(new Date(), Math.floor(Math.random() * 7) + 3), 'yyyy-MM-dd')
}));

// Generate random notifications
export const mockNotifications: Notification[] = Array(15).fill(null).map((_, index) => {
  const types = ['new_item', 'item_reserved', 'fridge_status', 'expiry_warning', 'request_fulfilled'];
  const type = types[Math.floor(Math.random() * types.length)] as Notification['type'];
  
  let title, message;
  switch(type) {
    case 'new_item':
      title = 'New Item Available';
      message = `A new food item has been added to the ${mockFridges[Math.floor(Math.random() * mockFridges.length)].name}.`;
      break;
    case 'item_reserved':
      title = 'Item Reserved';
      message = 'An item you donated has been reserved by someone.';
      break;
    case 'fridge_status':
      title = 'Fridge Status Update';
      message = `The ${mockFridges[Math.floor(Math.random() * mockFridges.length)].name} is now operational.`;
      break;
    case 'expiry_warning':
      title = 'Expiry Warning';
      message = 'Some items in your nearby fridge will expire soon.';
      break;
    case 'request_fulfilled':
      title = 'Request Fulfilled';
      message = 'A food item you requested has been added to a fridge.';
      break;
  }
  
  return {
    id: uuidv4(),
    user_id: uuidv4(),
    title,
    message,
    is_read: Math.random() > 0.5,
    type,
    related_id: type === 'new_item' || type === 'item_reserved' ? mockFoodItems[Math.floor(Math.random() * mockFoodItems.length)]?.id : undefined,
    created_at: format(new Date(2023, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1), 'yyyy-MM-dd')
  };
});