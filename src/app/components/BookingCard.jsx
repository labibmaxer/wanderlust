'use client'
import Link from 'next/link';
import React, { useState } from 'react';
import DestinationCard from './DestinationCard';
import { DateField, Label } from '@heroui/react';

const BookingCard = ({destination}) => {
  
const {  price } = destination;
const {departureDate, setdepartureDate}= useState(null)
    const _id = destination?._id;
    return (
        // <div>
                 <aside className="lg:col-span-4">
          <div className="rounded-md border border-neutral-200 bg-white p-6 shadow-xs">
            <p className="text-xs text-neutral-500">Starting from</p>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-3xl font-semibold text-sky-600">
                ${price}
              </span>
              <span className="text-xs text-neutral-500">per person</span>
            </div>

            <div className="mt-5">
             <DateField onChange={setdepartureDate} className="w-[256px]" name="date">
  <Label>Departure Date</Label>
  <DateField.Group>
    <DateField.Input>
      {(segment) => <DateField.Segment segment={segment} />}
    </DateField.Input>
  </DateField.Group>
</DateField>
            </div>

            <button
              type="button"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded bg-sky-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-sky-700"
            >
              <span>Book Now</span>
              <span aria-hidden="true">→</span>
            </button>

            <ul className="mt-5 space-y-2 text-xs text-neutral-600">
              <li className="flex items-center gap-2">
                <span className="text-emerald-600">✓</span>
                <span>Free cancellation up to 7 days</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-600">✓</span>
                <span>Travel insurance included</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-600">✓</span>
                <span>24/7 customer support</span>
              </li>
            </ul>
          </div>
        </aside>
        // </div>
    );
};

export default BookingCard;