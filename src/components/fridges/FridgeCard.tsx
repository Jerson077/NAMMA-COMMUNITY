import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, AlertCircle } from 'lucide-react';
import { Fridge } from '../../types';
import { Card, CardImage, CardBody, CardTitle, CardFooter } from '../ui/Card';
import Badge from '../ui/Badge';

interface FridgeCardProps {
  fridge: Fridge;
}

const FridgeCard: React.FC<FridgeCardProps> = ({ fridge }) => {
  const getStatusColor = (status: Fridge['status']): 'success' | 'warning' | 'danger' => {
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
    <Card hover className="h-full flex flex-col">
      <Link to={`/fridges/${fridge.id}`}>
        <CardImage 
          src={fridge.image_url || 'https://images.pexels.com/photos/5137664/pexels-photo-5137664.jpeg'} 
          alt={fridge.name}
          className="h-48"
        />
        <CardBody>
          <div className="flex justify-between items-start">
            <CardTitle>{fridge.name}</CardTitle>
            <Badge variant={getStatusColor(fridge.status)}>{statusText[fridge.status]}</Badge>
          </div>
          <div className="mt-3 flex items-center text-gray-600">
            <MapPin size={16} className="mr-1" />
            <p className="text-sm">{fridge.address}</p>
          </div>
          <div className="mt-2 flex items-center text-gray-600">
            <Clock size={16} className="mr-1" />
            <p className="text-sm">{fridge.opening_hours || '24 hours'}</p>
          </div>
          <div className="mt-4">
            <div className="flex justify-between mb-1">
              <span className="text-sm text-gray-600">Capacity</span>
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
        </CardBody>
      </Link>
      <CardFooter className="border-t border-gray-100">
        {fridge.status !== 'operational' && (
          <div className="flex items-center text-yellow-600">
            <AlertCircle size={16} className="mr-1" />
            <p className="text-sm">
              {fridge.status === 'maintenance' 
                ? 'This fridge is currently being serviced' 
                : 'This fridge is temporarily unavailable'}
            </p>
          </div>
        )}
        {fridge.status === 'operational' && (
          <div className="flex items-center text-green-600">
            <p className="text-sm">
              {fridge.current_fill < fridge.capacity * 0.3 
                ? 'This fridge needs more donations!' 
                : 'This fridge is well-stocked'}
            </p>
          </div>
        )}
      </CardFooter>
    </Card>
  );
};

export default FridgeCard;