import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import FridgeCard from '../components/fridges/FridgeCard';
import FridgeMap from '../components/fridges/FridgeMap';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import { useFridges } from '../hooks/useFridges';
import { Search, MapPin, List } from 'lucide-react';
import { searchAreas, chennaiAreas } from '../lib/chennaiAreas';

const FridgesPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [view, setView] = useState<'map' | 'list'>('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedArea, setSelectedArea] = useState('');
  const [filteredAreas, setFilteredAreas] = useState(chennaiAreas);

  // Get the area from URL query params if present
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const areaParam = params.get('area');
    if (areaParam) {
      setSelectedArea(areaParam);
      setSearchTerm(areaParam);
    }
  }, [location.search]);

  // Filter areas based on search term
  useEffect(() => {
    setFilteredAreas(searchAreas(searchTerm));
  }, [searchTerm]);

  const { fridges, loading } = useFridges(selectedArea);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (filteredAreas.length > 0) {
      const firstArea = filteredAreas[0].name;
      setSelectedArea(firstArea);
      navigate(`/fridges?area=${encodeURIComponent(firstArea)}`);
    }
  };

  const handleAreaChange = (value: string) => {
    setSelectedArea(value);
    navigate(`/fridges${value ? `?area=${encodeURIComponent(value)}` : ''}`);
  };

  const handleViewToggle = (newView: 'map' | 'list') => {
    setView(newView);
  };

  return (
    <Layout>
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4 sm:mb-0">
              Community Fridges in Chennai
            </h1>
            <div className="flex space-x-2">
              <Button
                variant={view === 'list' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => handleViewToggle('list')}
                icon={<List size={16} />}
              >
                List
              </Button>
              <Button
                variant={view === 'map' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => handleViewToggle('map')}
                icon={<MapPin size={16} />}
              >
                Map
              </Button>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg mb-8">
            <h2 className="text-lg font-semibold mb-4">Find a Fridge Near You</h2>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <form onSubmit={handleSearch} className="flex gap-2">
                  <div className="flex-1">
                    <Input
                      placeholder="Search by area (e.g., Anna Nagar, Adyar)"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      icon={<Search className="h-5 w-5 text-gray-400" />}
                      fullWidth
                    />
                  </div>
                  <Button type="submit" variant="primary">
                    Search
                  </Button>
                </form>
              </div>
              <div className="w-full sm:w-56">
                <Select
                  options={[
                    { value: '', label: 'All Areas' },
                    ...chennaiAreas.map(area => ({ value: area.name, label: area.name }))
                  ]}
                  value={selectedArea}
                  onChange={handleAreaChange}
                  fullWidth
                />
              </div>
            </div>
            
            {searchTerm && filteredAreas.length > 0 && filteredAreas.length < chennaiAreas.length && (
              <div className="mt-2">
                <p className="text-sm text-gray-500 mb-1">Suggested areas:</p>
                <div className="flex flex-wrap gap-2">
                  {filteredAreas.slice(0, 6).map(area => (
                    <button
                      key={area.id}
                      className="px-3 py-1 bg-white rounded-full text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => {
                        setSelectedArea(area.name);
                        setSearchTerm(area.name);
                        navigate(`/fridges?area=${encodeURIComponent(area.name)}`);
                      }}
                    >
                      {area.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {view === 'map' ? (
            <div className="mb-8">
              <FridgeMap 
                fridges={fridges}
                center={selectedArea && filteredAreas.length > 0 
                  ? [filteredAreas[0].latitude, filteredAreas[0].longitude] 
                  : [13.0827, 80.2707]}
                height="600px"
              />
            </div>
          ) : (
            <div className="mb-8">
              {loading ? (
                <div className="flex justify-center items-center h-64">
                  <p>Loading fridges...</p>
                </div>
              ) : fridges.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-lg">
                  <h3 className="text-xl font-medium text-gray-900 mb-2">No fridges found</h3>
                  <p className="text-gray-500 mb-6">
                    {selectedArea 
                      ? `No community fridges available in ${selectedArea} yet.` 
                      : 'No community fridges found with your current filters.'}
                  </p>
                  {selectedArea && (
                    <Button variant="outline" onClick={() => handleAreaChange('')}>
                      View All Areas
                    </Button>
                  )}
                </div>
              ) : (
                <>
                  <p className="text-sm text-gray-500 mb-4">
                    Showing {fridges.length} {fridges.length === 1 ? 'fridge' : 'fridges'}
                    {selectedArea ? ` in ${selectedArea}` : ''}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {fridges.map((fridge) => (
                      <FridgeCard key={fridge.id} fridge={fridge} />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          <div className="bg-green-50 p-6 rounded-lg">
            <h2 className="text-xl font-bold text-gray-900 mb-2">Want to establish a community fridge?</h2>
            <p className="text-gray-600 mb-4">
              We're always looking to expand our network of community fridges across Chennai. 
              If you or your organization would like to set up and manage a community fridge, we can help!
            </p>
            <Link to="/contact">
              <Button variant="primary">Contact Us</Button>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default FridgesPage;