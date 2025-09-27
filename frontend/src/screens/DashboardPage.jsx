import React, { useEffect, useState } from 'react';
import config from '../constants.js';

const DashboardPage = ({ user, onLogout, manifest }) => {
  const [restaurants, setRestaurants] = useState([]);
  const [newRestaurant, setNewRestaurant] = useState({ name: '', description: '', address: '', cuisine: 'American' });
  const [isLoading, setIsLoading] = useState(true);

  const fetchRestaurants = async () => {
    setIsLoading(true);
    try {
      const response = await manifest.from('Restaurant').find({ include: ['owner'] });
      setRestaurants(response.data);
    } catch (error) {
      console.error('Failed to fetch restaurants:', error);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const handleCreateRestaurant = async (e) => {
    e.preventDefault();
    try {
      const created = await manifest.from('Restaurant').create(newRestaurant);
      setRestaurants([created, ...restaurants]);
      setNewRestaurant({ name: '', description: '', address: '', cuisine: 'American' });
    } catch (error) {
      console.error('Failed to create restaurant:', error);
      alert('Error: Could not create restaurant. Check console for details.');
    }
  };
  
  const handleDeleteRestaurant = async (restaurantId) => {
    if (window.confirm('Are you sure you want to delete this restaurant?')) {
        try {
            await manifest.from('Restaurant').delete(restaurantId);
            setRestaurants(restaurants.filter(r => r.id !== restaurantId));
        } catch (error) {
            console.error('Failed to delete restaurant:', error);
            alert('You can only delete restaurants you own.');
        }
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">FoodieFinder Dashboard</h1>
            <p className="text-sm text-gray-500">Welcome, {user.name} ({user.email})</p>
          </div>
          <div>
            <a href={`${config.BACKEND_URL}/admin`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 mr-3">
              Admin Panel
            </a>
            <button onClick={onLogout} className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Add a New Restaurant</h2>
              <form onSubmit={handleCreateRestaurant} className="space-y-4">
                <input type="text" placeholder="Restaurant Name" value={newRestaurant.name} onChange={(e) => setNewRestaurant({...newRestaurant, name: e.target.value})} className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500" required />
                <textarea placeholder="Description" value={newRestaurant.description} onChange={(e) => setNewRestaurant({...newRestaurant, description: e.target.value})} className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500" rows="3" />
                <input type="text" placeholder="Address" value={newRestaurant.address} onChange={(e) => setNewRestaurant({...newRestaurant, address: e.target.value})} className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500" required />
                <select value={newRestaurant.cuisine} onChange={(e) => setNewRestaurant({...newRestaurant, cuisine: e.target.value})} className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500">
                  {['Italian', 'Mexican', 'Japanese', 'Indian', 'American', 'Cafe'].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <button type="submit" className="w-full bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition duration-150">Add Restaurant</button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2">
             <h2 className="text-xl font-semibold mb-4 text-gray-800">All Restaurants</h2>
            {isLoading ? <p>Loading restaurants...</p> : (
              <div className="space-y-4">
                {restaurants.length > 0 ? restaurants.map(restaurant => (
                  <div key={restaurant.id} className="bg-white p-4 rounded-lg shadow flex justify-between items-start">
                    <div>
                       <h3 className="font-semibold text-lg text-gray-900">{restaurant.name}</h3>
                       <p className="text-sm text-gray-600">{restaurant.cuisine} - {restaurant.address}</p>
                       <p className="text-sm text-gray-500 mt-1">Owner: {restaurant.owner?.name || 'N/A'}</p>
                    </div>
                    {user.id === restaurant.owner?.id && (
                        <button onClick={() => handleDeleteRestaurant(restaurant.id)} className='text-red-500 hover:text-red-700 text-sm font-medium'>Delete</button>
                    )}
                  </div>
                )) : <p className="text-gray-500">No restaurants found. Add one to get started!</p>}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
