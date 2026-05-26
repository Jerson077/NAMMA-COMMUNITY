import React from 'react';
import { Clock, ShoppingBasket } from 'lucide-react';
import { FoodItem } from '../../types';
import { Card, CardImage, CardBody, CardTitle, CardFooter } from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { formatDistanceToNow } from 'date-fns';

interface FoodItemCardProps {
  item: FoodItem;
  onReserve?: (item: FoodItem) => void;
  onViewDetails?: (item: FoodItem) => void;
}

const FoodItemCard: React.FC<FoodItemCardProps> = ({ 
  item, 
  onReserve,
  onViewDetails
}) => {
  const getCategoryColor = (category: FoodItem['category']): 'default' | 'primary' | 'success' | 'warning' | 'info' => {
    switch (category) {
      case 'fruits':
      case 'vegetables':
        return 'success';
      case 'dairy':
        return 'info';
      case 'bakery':
        return 'warning';
      case 'ready_meals':
        return 'primary';
      default:
        return 'default';
    }
  };

  const formatCategory = (category: string): string => {
    return category.split('_').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  const expiryDate = new Date(item.expiry_date);
  const daysUntilExpiry = Math.ceil((expiryDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
  
  const isExpiringSoon = daysUntilExpiry <= 2 && daysUntilExpiry > 0;
  const isExpired = daysUntilExpiry <= 0;

  return (
    <Card hover className="h-full flex flex-col">
      <CardImage 
        src={item.image_url || 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg'} 
        alt={item.name}
        className="h-40 object-cover"
      />
      <CardBody className="flex-1">
        <div className="flex justify-between items-start">
          <CardTitle>{item.name}</CardTitle>
          <Badge variant={getCategoryColor(item.category)}>
            {formatCategory(item.category)}
          </Badge>
        </div>
        
        <p className="text-sm text-gray-600 mt-2">{item.description}</p>
        
        <div className="mt-3 flex items-center">
          <ShoppingBasket size={16} className="text-gray-500 mr-1" />
          <span className="text-sm font-medium">{item.quantity} {item.quantity_unit}</span>
        </div>
        
        <div className="mt-2 flex items-center">
          <Clock size={16} className={`mr-1 ${
            isExpired ? 'text-red-500' : 
            isExpiringSoon ? 'text-yellow-500' : 
            'text-gray-500'
          }`} />
          <span className={`text-sm ${
            isExpired ? 'text-red-500 font-medium' : 
            isExpiringSoon ? 'text-yellow-600 font-medium' : 
            'text-gray-600'
          }`}>
            {isExpired 
              ? 'Expired' 
              : isExpiringSoon 
              ? `Expires in ${daysUntilExpiry} day${daysUntilExpiry !== 1 ? 's' : ''}` 
              : `Expires in ${daysUntilExpiry} days`
            }
          </span>
        </div>
        
        <div className="mt-3 text-xs text-gray-500">
          Donated {formatDistanceToNow(new Date(item.created_at), { addSuffix: true })} by {item.donor_name || 'Anonymous'}
        </div>
      </CardBody>
      
      <CardFooter className="border-t border-gray-100 flex gap-2">
        {onViewDetails && (
          <Button 
            variant="outline" 
            size="sm" 
            fullWidth
            onClick={() => onViewDetails(item)}
          >
            Details
          </Button>
        )}
        
        {onReserve && item.status === 'available' && !isExpired && (
          <Button 
            variant="primary" 
            size="sm" 
            fullWidth
            onClick={() => onReserve(item)}
          >
            Reserve
          </Button>
        )}
        
        {item.status === 'reserved' && (
          <Badge variant="primary" className="ml-auto">Reserved</Badge>
        )}
        
        {item.status === 'taken' && (
          <Badge variant="default" className="ml-auto">Taken</Badge>
        )}
      </CardFooter>
    </Card>
  );
};

export default FoodItemCard;