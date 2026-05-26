import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, ShoppingBasket, Users } from 'lucide-react';
import Layout from '../components/layout/Layout';
import FridgeCard from '../components/fridges/FridgeCard';
import FoodItemCard from '../components/food/FoodItemCard';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useFridges } from '../hooks/useFridges';
import { useFoodItems } from '../hooks/useFoodItems';
import { searchAreas } from '../lib/chennaiAreas';
import { FoodItem } from '../types';

const HomePage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState(searchAreas(''));
  const { fridges, loading: loadingFridges } = useFridges();
  const { foodItems, loading: loadingItems } = useFoodItems();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchResults(searchAreas(searchTerm));
  };

  const handleItemReserve = (item: FoodItem) => {
    // For demo, we'd normally update the backend here
    alert(`Reserved: ${item.name}`);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
                <span className="block">Reduce food waste</span>
                <span className="block text-green-500">Feed the community</span>
              </h1>
              <p className="mt-6 text-xl text-gray-500 max-w-3xl">
                Community Fridge Tracker connects surplus food with those in need across Chennai. 
                Find a fridge near you, donate excess food, or pick up free food today.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link to="/fridges">
                  <Button variant="primary" size="lg">
                    Find a Fridge
                  </Button>
                </Link>
                <Link to="/donate">
                  <Button variant="outline" size="lg">
                    Donate Food
                  </Button>
                </Link>
              </div>
            </div>
            <div className="mt-12 lg:mt-0">
              <div className="aspect-w-5 aspect-h-3 rounded-lg overflow-hidden shadow-xl">
                <img 
                  src="https://images.pexels.com/photos/6994962/pexels-photo-6994962.jpeg" 
                  alt="Community fridge" 
                  className="w-full h-full object-cover transform transition duration-500 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Search Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 relative z-10">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Find a Community Fridge Near You</h2>
            <form onSubmit={handleSearch} className="mb-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    fullWidth
                    placeholder="Search by area (e.g., Anna Nagar, Adyar)"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    icon={<Search className="h-5 w-5 text-gray-400" />}
                  />
                </div>
                <Button type="submit" variant="primary">
                  Search
                </Button>
              </div>
            </form>
            
            {searchResults.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {searchResults.slice(0, 8).map((area) => (
                  <Link
                    key={area.id}
                    to={`/fridges?area=${encodeURIComponent(area.name)}`}
                    className="bg-gray-50 hover:bg-gray-100 rounded p-2 text-sm text-center transition-colors"
                  >
                    {area.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
      
      {/* How It Works Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              How It Works
            </h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
              Our platform makes it easy to share food and reduce waste
            </p>
          </div>
          
          <div className="mt-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-green-100 rounded-full p-3 w-16 h-16 mx-auto flex items-center justify-center">
                  <MapPin className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="mt-4 text-xl font-medium text-gray-900">Find a Fridge</h3>
                <p className="mt-2 text-base text-gray-500">
                  Locate community fridges near you on our interactive map or browse by area.
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-100 rounded-full p-3 w-16 h-16 mx-auto flex items-center justify-center">
                  <ShoppingBasket className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="mt-4 text-xl font-medium text-gray-900">Donate Food</h3>
                <p className="mt-2 text-base text-gray-500">
                  List the surplus food you want to donate or drop it directly at a community fridge.
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-100 rounded-full p-3 w-16 h-16 mx-auto flex items-center justify-center">
                  <Users className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="mt-4 text-xl font-medium text-gray-900">Help the Community</h3>
                <p className="mt-2 text-base text-gray-500">
                  Take what you need or volunteer to manage a fridge in your neighborhood.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Nearby Fridges Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Popular Community Fridges
            </h2>
            <Link to="/fridges">
              <Button variant="outline" size="sm">
                View All
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {loadingFridges ? (
              <p>Loading fridges...</p>
            ) : (
              fridges.slice(0, 3).map((fridge) => (
                <FridgeCard key={fridge.id} fridge={fridge} />
              ))
            )}
          </div>
        </div>
      </section>
      
      {/* Recently Added Food Items */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Recently Added Food Items
            </h2>
            <Link to="/items">
              <Button variant="outline" size="sm">
                View All
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {loadingItems ? (
              <p>Loading items...</p>
            ) : (
              foodItems.slice(0, 4).map((item) => (
                <FoodItemCard 
                  key={item.id} 
                  item={item} 
                  onReserve={handleItemReserve}
                  onViewDetails={() => {}}
                />
              ))
            )}
          </div>
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="bg-green-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Ready to fight food waste?
          </h2>
          <p className="mt-4 text-xl text-green-100 max-w-2xl mx-auto">
            Join our community today and help us reduce food waste while supporting those in need across Chennai.
          </p>
          <div className="mt-8 flex justify-center">
            <Link to="/register">
              <Button size="lg" variant="primary" className="bg-white text-green-600 hover:bg-green-50">
                Sign Up Now
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default HomePage;