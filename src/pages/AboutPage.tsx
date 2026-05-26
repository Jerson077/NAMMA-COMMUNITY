import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Button from '../components/ui/Button';
import { MapPin, Users, Heart, ShoppingBasket, RefreshCw } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
              <span className="block">About Community Fridge</span>
              <span className="block text-green-500">Fighting Food Waste in Chennai</span>
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-xl text-gray-500 sm:mt-8">
              Our mission is to reduce food waste and address food insecurity by connecting surplus food with those in need across Chennai through a network of community fridges.
            </p>
          </div>
        </div>
      </section>
      
      {/* Mission Section */}
      <section className="py-16 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900">Our Mission</h2>
              <p className="mt-4 text-lg text-gray-500">
                In a world where nearly one-third of all food produced is wasted, while millions face hunger daily, we believe community fridges offer a simple but powerful solution.
              </p>
              <p className="mt-4 text-lg text-gray-500">
                Community Fridge Tracker creates a bridge between food surplus and food scarcity through a network of public refrigerators where anyone can donate or take food freely.
              </p>
              <p className="mt-4 text-lg text-gray-500">
                By connecting donors, recipients, and fridge administrators through our platform, we aim to:
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex">
                  <ShoppingBasket className="flex-shrink-0 h-6 w-6 text-green-500" />
                  <span className="ml-3 text-lg text-gray-500">Reduce food waste across Chennai</span>
                </li>
                <li className="flex">
                  <Users className="flex-shrink-0 h-6 w-6 text-green-500" />
                  <span className="ml-3 text-lg text-gray-500">Combat food insecurity in vulnerable communities</span>
                </li>
                <li className="flex">
                  <Heart className="flex-shrink-0 h-6 w-6 text-green-500" />
                  <span className="ml-3 text-lg text-gray-500">Foster a culture of sharing and community support</span>
                </li>
                <li className="flex">
                  <RefreshCw className="flex-shrink-0 h-6 w-6 text-green-500" />
                  <span className="ml-3 text-lg text-gray-500">Promote sustainable food systems</span>
                </li>
              </ul>
            </div>
            <div className="mt-10 lg:mt-0">
              <div className="aspect-w-5 aspect-h-3 rounded-lg overflow-hidden shadow-xl">
                <img 
                  src="https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg" 
                  alt="People sharing food" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* How It Works Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              How Community Fridges Work
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
              Our platform makes it easy to share food and reduce waste
            </p>
          </div>
          
          <div className="mt-16">
            <div className="lg:grid lg:grid-cols-3 lg:gap-8">
              <div>
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white">
                  <span className="text-xl font-bold">1</span>
                </div>
                <div className="mt-5">
                  <h3 className="text-lg font-medium text-gray-900">Donate Food</h3>
                  <p className="mt-2 text-base text-gray-500">
                    Individuals, restaurants, and grocery stores can donate surplus food that would otherwise go to waste. Our app makes it easy to list what you're donating and find the nearest community fridge.
                  </p>
                </div>
              </div>
              
              <div className="mt-10 lg:mt-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white">
                  <span className="text-xl font-bold">2</span>
                </div>
                <div className="mt-5">
                  <h3 className="text-lg font-medium text-gray-900">Find a Fridge</h3>
                  <p className="mt-2 text-base text-gray-500">
                    Anyone who needs food can use our app to locate the nearest community fridge, view available items, and even reserve specific items before pickup to ensure they're available.
                  </p>
                </div>
              </div>
              
              <div className="mt-10 lg:mt-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white">
                  <span className="text-xl font-bold">3</span>
                </div>
                <div className="mt-5">
                  <h3 className="text-lg font-medium text-gray-900">Manage the Fridge</h3>
                  <p className="mt-2 text-base text-gray-500">
                    Volunteer fridge administrators maintain the fridges, ensure food safety standards, post needed items, and update the fridge status through our admin features.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Impact Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Our Impact</h2>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
              Together, we're making a difference in Chennai
            </p>
          </div>
          
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6 text-center">
                <div className="text-5xl font-extrabold text-green-500">10+</div>
                <div className="mt-1 text-xl font-medium text-gray-900">Community Fridges</div>
                <p className="mt-2 text-gray-500">Across Chennai</p>
              </div>
            </div>
            
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6 text-center">
                <div className="text-5xl font-extrabold text-green-500">500+</div>
                <div className="mt-1 text-xl font-medium text-gray-900">Food Items Shared</div>
                <p className="mt-2 text-gray-500">Monthly</p>
              </div>
            </div>
            
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6 text-center">
                <div className="text-5xl font-extrabold text-green-500">200+</div>
                <div className="mt-1 text-xl font-medium text-gray-900">Active Users</div>
                <p className="mt-2 text-gray-500">And growing</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Our Team</h2>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
              Passionate individuals committed to fighting food waste
            </p>
          </div>
          
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto h-32 w-32 rounded-full overflow-hidden">
                <img 
                  src="https://images.pexels.com/photos/5384445/pexels-photo-5384445.jpeg" 
                  alt="Team member" 
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="mt-6 text-lg font-medium text-gray-900">Jerson</h3>
              <p className="text-sm text-gray-500">Founder & Executive Director</p>
              <div className="mt-2 text-gray-500 text-sm">
                <p>Food sustainability expert with 10+ years of experience</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="mx-auto h-32 w-32 rounded-full overflow-hidden">
                <img 
                  src="https://images.pexels.com/photos/4498876/pexels-photo-4498876.jpeg" 
                  alt="Team member" 
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="mt-6 text-lg font-medium text-gray-900">Harshan</h3>
              <p className="text-sm text-gray-500">Operations Manager</p>
              <div className="mt-2 text-gray-500 text-sm">
                <p>Community organizer coordinating fridge installations & maintenance</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="mx-auto h-32 w-32 rounded-full overflow-hidden">
                <img 
                  src="https://images.pexels.com/photos/7275385/pexels-photo-7275385.jpeg" 
                  alt="Team member" 
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="mt-6 text-lg font-medium text-gray-900">Lakshmi Venkat</h3>
              <p className="text-sm text-gray-500">Community Outreach</p>
              <div className="mt-2 text-gray-500 text-sm">
                <p>Building partnerships with local businesses and community organizations</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 bg-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Join our movement
          </h2>
          <p className="mt-4 text-xl text-green-100 max-w-2xl mx-auto">
            Whether you want to donate food, volunteer, or establish a community fridge in your neighborhood, we'd love to have you join us.
          </p>
          <div className="mt-8 flex justify-center">
            <div className="inline-flex rounded-md shadow">
              <Link to="/register">
                <Button variant="primary" size="lg" className="bg-white text-green-600 hover:bg-green-50">
                  Sign Up
                </Button>
              </Link>
            </div>
            <div className="ml-3 inline-flex">
              <Link to="/contact">
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-green-700">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;