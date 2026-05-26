import React from 'react';
import { Notification } from '../../types';
import { ShoppingBasket, Bell, AlertCircle, Clock, CheckCircle } from 'lucide-react';
import { format, formatDistanceToNow } from 'date-fns';

interface NotificationItemProps {
  notification: Notification;
  onMarkAsRead: (id: string) => void;
}

const NotificationItem: React.FC<NotificationItemProps> = ({ notification, onMarkAsRead }) => {
  const getIcon = () => {
    switch (notification.type) {
      case 'new_item':
        return <ShoppingBasket className="h-6 w-6 text-green-500" />;
      case 'item_reserved':
        return <CheckCircle className="h-6 w-6 text-blue-500" />;
      case 'fridge_status':
        return <AlertCircle className="h-6 w-6 text-yellow-500" />;
      case 'expiry_warning':
        return <Clock className="h-6 w-6 text-red-500" />;
      case 'request_fulfilled':
        return <CheckCircle className="h-6 w-6 text-green-500" />;
      default:
        return <Bell className="h-6 w-6 text-gray-500" />;
    }
  };

  const handleClick = () => {
    if (!notification.is_read) {
      onMarkAsRead(notification.id);
    }
  };

  return (
    <div 
      className={`p-4 border-b ${notification.is_read ? 'bg-white' : 'bg-blue-50'} hover:bg-gray-50 transition duration-150 cursor-pointer`}
      onClick={handleClick}
    >
      <div className="flex items-start">
        <div className="flex-shrink-0 mr-3">
          {getIcon()}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-medium text-gray-900">{notification.title}</h4>
          <p className="mt-1 text-sm text-gray-600">{notification.message}</p>
          <div className="mt-2 text-xs text-gray-500">
            {formatDistanceToNow(new Date(notification.created_at), { addSuffix: true })}
          </div>
        </div>
        {!notification.is_read && (
          <div className="ml-2 flex-shrink-0">
            <span className="inline-block h-2 w-2 rounded-full bg-blue-500"></span>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationItem;