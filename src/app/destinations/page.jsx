import React from 'react';
// import DestinationCard from './Destinations';
import DestinationCard from '@/app/components/DestinationCard';
const DestinationsPage = async () => {
    const res = await fetch('http://localhost:5000/destinations');
    const destinations = await res.json();
    return (
        <div className="p-5 container mx-auto">
            <h1>All Destinations</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 " >
                {destinations.map((destination, index) => (
                    <DestinationCard key={destination._id ?? destination.id ?? index} destination={destination} />
                ))}
            </div>
        </div>
    );
};

export default DestinationsPage;