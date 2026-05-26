import React, { useState } from 'react';

interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: TabItem[];
  defaultTab?: string;
  onChange?: (id: string) => void;
  variant?: 'underline' | 'pills' | 'boxed';
  className?: string;
}

const Tabs: React.FC<TabsProps> = ({
  tabs,
  defaultTab,
  onChange,
  variant = 'underline',
  className = '',
}) => {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  const handleTabClick = (id: string) => {
    setActiveTab(id);
    if (onChange) onChange(id);
  };

  const variantClasses = {
    underline: {
      tabList: 'border-b border-gray-200',
      tab: (isActive: boolean) => `py-2 px-4 text-sm font-medium border-b-2 ${
        isActive
          ? 'border-green-500 text-green-600'
          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
      }`,
    },
    pills: {
      tabList: 'space-x-1',
      tab: (isActive: boolean) => `py-2 px-4 text-sm font-medium rounded-md ${
        isActive
          ? 'bg-green-100 text-green-700'
          : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
      }`,
    },
    boxed: {
      tabList: 'border-b border-gray-200',
      tab: (isActive: boolean) => `py-2 px-4 text-sm font-medium rounded-t-md ${
        isActive
          ? 'bg-white border border-gray-200 border-b-white text-green-600'
          : 'bg-gray-50 border-transparent text-gray-500 hover:text-gray-700'
      }`,
    },
  };

  return (
    <div className={className}>
      <div className={`flex ${variantClasses[variant].tabList}`}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={variantClasses[variant].tab(activeTab === tab.id)}
            onClick={() => handleTabClick(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="mt-4">
        {tabs.find(tab => tab.id === activeTab)?.content}
      </div>
    </div>
  );
};

export default Tabs;