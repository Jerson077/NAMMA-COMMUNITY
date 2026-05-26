import { ChennaiArea } from '../types';

// Data for popular areas in Chennai
export const chennaiAreas: ChennaiArea[] = [
  { id: '1', name: 'Anna Nagar', latitude: 13.0868, longitude: 80.2074 },
  { id: '2', name: 'T. Nagar', latitude: 13.0418, longitude: 80.2341 },
  { id: '3', name: 'Adyar', latitude: 13.0012, longitude: 80.2565 },
  { id: '4', name: 'Mylapore', latitude: 13.0368, longitude: 80.2676 },
  { id: '5', name: 'Velachery', latitude: 12.9815, longitude: 80.2176 },
  { id: '6', name: 'Porur', latitude: 13.0418, longitude: 80.1570 },
  { id: '7', name: 'Tambaram', latitude: 12.9244, longitude: 80.1278 },
  { id: '8', name: 'Guindy', latitude: 13.0067, longitude: 80.2206 },
  { id: '9', name: 'Besant Nagar', latitude: 12.9984, longitude: 80.2619 },
  { id: '10', name: 'Chromepet', latitude: 12.9516, longitude: 80.1462 },
  { id: '11', name: 'Kodambakkam', latitude: 13.0543, longitude: 80.2210 },
  { id: '12', name: 'Nungambakkam', latitude: 13.0637, longitude: 80.2382 },
  { id: '13', name: 'Egmore', latitude: 13.0742, longitude: 80.2565 },
  { id: '14', name: 'Ashok Nagar', latitude: 13.0375, longitude: 80.2123 },
  { id: '15', name: 'Royapettah', latitude: 13.0542, longitude: 80.2639 },
  { id: '16', name: 'Perambur', latitude: 13.1128, longitude: 80.2452 },
  { id: '17', name: 'OMR', latitude: 12.9623, longitude: 80.2349 },
  { id: '18', name: 'ECR', latitude: 12.9702, longitude: 80.2607 },
  { id: '19', name: 'Pallavaram', latitude: 12.9675, longitude: 80.1491 },
  { id: '20', name: 'Saidapet', latitude: 13.0213, longitude: 80.2231 }
];

// Function to get area by ID
export const getAreaById = (id: string): ChennaiArea | undefined => {
  return chennaiAreas.find(area => area.id === id);
};

// Function to get areas that match a search term
export const searchAreas = (term: string): ChennaiArea[] => {
  if (!term) return chennaiAreas;
  const lowerTerm = term.toLowerCase();
  return chennaiAreas.filter(area => 
    area.name.toLowerCase().includes(lowerTerm)
  );
};

// Function to get nearby areas based on latitude and longitude
export const getNearbyAreas = (lat: number, lng: number, radius: number = 5): ChennaiArea[] => {
  // Simple distance calculation (not accounting for Earth's curvature)
  // For more accuracy, you would use the Haversine formula
  return chennaiAreas.filter(area => {
    const latDiff = area.latitude - lat;
    const lngDiff = area.longitude - lng;
    // Rough approximation: 0.01 degrees is about 1.11 km
    const distance = Math.sqrt(latDiff * latDiff + lngDiff * lngDiff) * 111;
    return distance <= radius;
  });
};