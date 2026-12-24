'use client';
import React, { useState } from 'react';
import { DateField, Label } from '@heroui/react';
import { authClient } from '@/lib/authClient';

const BookingCard = ({ destination }) => {

 const { data: session, isPending } = authClient.useSession();
const user = session?.user;

  const { price, _id, destinationName, country } = destination;
  const [departureDate, setDepartureDate] = useState(null);

  const handleBooking = async () => {
    if (!user?.id) {
      console.warn('No logged-in user session; cannot book yet.');
      return;
    }

    const bookingData = {
      userId: user.id,
      userName: user.name,
      destinationId: _id,
      destinationName,
      price,
      country,
      departureDate: departureDate ? departureDate.toString() : null,
    };

    const res = await fetch('http://localhost:5000/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookingData),
    });

    const data = await res.json();
    console.log(data);

    if (!res.ok) throw new Error('Booking failed');
  };

  return (
    <aside className="lg:col-span-4">
      <div className="rounded-md border border-neutral-200 bg-white p-6 shadow-xs">
        <p className="text-xs text-neutral-500">Starting from</p>
        <div className="mt-1 flex items-baseline gap-1.5">
          <span className="text-3xl font-semibold text-sky-600">${price}</span>
          <span className="text-xs text-neutral-500">per person</span>
        </div>

        <div className="mt-5">
          <DateField
            value={departureDate}
            onChange={setDepartureDate}
            className="w-[256px]"
            name="date"
          >
            <Label>Departure Date</Label>
            <DateField.Group>
              <DateField.Input>
                {(segment) => <DateField.Segment segment={segment} />}
              </DateField.Input>
            </DateField.Group>
          </DateField>
        </div>

        <button
          onClick={handleBooking}
          disabled={isPending}
          type="button"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded bg-sky-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50"
        >
          <span>{isPending ? 'Checking session...' : 'Book Now'}</span>
          <span aria-hidden="true">→</span>
        </button>

        {/* keep your <ul> features list here */}
      </div>
    </aside>
  );
};

export default BookingCard;