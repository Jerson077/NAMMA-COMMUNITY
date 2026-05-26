import React from 'react';
import { Clock, ShoppingBasket } from 'lucide-react';
import { FridgeRequest } from '../../types';
import { Card, CardBody, CardTitle, CardFooter } from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { format, differenceInDays } from 'date-fns';

interface RequestCardProps {
  request: FridgeRequest;
  onFulfill?: (request: FridgeRequest) => void;
}

const RequestCard: React.FC<RequestCardProps> = ({ request, onFulfill }) => {
  const getCategoryColor = (category: FridgeRequest['category']): 'default' | 'primary' | 'success' | 'warning' | 'info' => {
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

  const getStatusBadge = (status: FridgeRequest['status']) => {
    switch (status) {
      case 'active':
        return <Badge variant="primary">Active</Badge>;
      case 'fulfilled':
        return <Badge variant="success">Fulfilled</Badge>;
      case 'expired':
        return <Badge variant="danger">Expired</Badge>;
      default:
        return null;
    }
  };

  const expiryDate = new Date(request.expiry_date);
  const daysUntilExpiry = differenceInDays(expiryDate, new Date());

  return (
    <Card className="h-full flex flex-col">
      <CardBody className="flex-1">
        <div className="flex justify-between items-start">
          <CardTitle>{request.item_name}</CardTitle>
          <Badge variant={getCategoryColor(request.category)}>
            {formatCategory(request.category)}
          </Badge>
        </div>
        
        <div className="mt-3 flex items-center">
          <ShoppingBasket size={16} className="text-gray-500 mr-1" />
          <span className="text-sm font-medium">
            Needed: {request.quantity_needed} {request.quantity_unit}
          </span>
        </div>
        
        <div className="mt-2 flex items-center">
          <Clock size={16} className="text-gray-500 mr-1" />
          <span className="text-sm text-gray-600">
            Needed by: {format(new Date(request.expiry_date), 'MMM dd, yyyy')}
            {daysUntilExpiry > 0 && (
              <span className="ml-1 text-xs">
                ({daysUntilExpiry} day{daysUntilExpiry !== 1 ? 's' : ''} left)
              </span>
            )}
          </span>
        </div>
        
        <div className="mt-3 flex justify-between items-center">
          <span className="text-xs text-gray-500">
            Requested on {format(new Date(request.created_at), 'MMM dd, yyyy')}
          </span>
          {getStatusBadge(request.status)}
        </div>
      </CardBody>
      
      <CardFooter className="border-t border-gray-100">
        {onFulfill && request.status === 'active' && (
          <Button 
            variant="primary" 
            size="sm" 
            fullWidth
            onClick={() => onFulfill(request)}
          >
            I Can Donate This
          </Button>
        )}
        
        {request.status === 'fulfilled' && (
          <p className="text-sm text-green-600">This request has been fulfilled. Thank you!</p>
        )}
        
        {request.status === 'expired' && (
          <p className="text-sm text-gray-500">This request has expired.</p>
        )}
      </CardFooter>
    </Card>
  );
};

export default RequestCard;