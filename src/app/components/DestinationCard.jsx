 import React from 'react';
import Image from 'next/image';
import Link from "next/link";
import BookingCard from './BookingCard';

const DestinationCard = ({ destination }) => {
  const {
  destinationName,
  country,
  category,
  description,
  imageUrl,
  price,
  duration,
  _id,
} = destination;
     return (
     <article className="w-full max-w-sm bg-white overflow-hidden">
      {/* Image + Rating Badge */}
      <div className="relative h-56 w-full overflow-hidden">
       <Image
  src={imageUrl}
  alt={destinationName}
  fill
  sizes="(max-width: 768px) 100vw, 33vw"
  className="object-cover"
/>
        <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-sky-100/90 backdrop-blur-xs px-3.5 py-1.5 text-sm font-medium text-neutral-900 shadow-xs">
          <span>{category}</span>
          <svg
            className="h-4 w-4 fill-current text-neutral-900"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M12 2.25l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.15l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z" />
          </svg>
        </div>
      </div>

      {/* Card Body */}
      <div className="pt-3.5 space-y-2">
        {/* Location */}
        <div className="flex items-center gap-1.5 text-sm text-neutral-600">
          <svg
            className="h-4 w-4 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M12 21s-6-5.35-6-11a6 6 0 1 1 12 0c0 5.65-6 11-6 11z" />
            <circle cx="12" cy="10" r="2.2" />
          </svg>
          <span>{country}</span>
        </div>

        {/* Title + Price */}
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-2xl font-normal text-neutral-950 leading-tight">
            {destinationName}
          </h3>
          <div className="shrink-0 text-right">
            <span className="text-2xl font-normal text-neutral-950">
              ${price}
            </span>
            <span className="text-xs text-neutral-500">/Person</span>
          </div>
        </div>

        {/* Duration */}
        <div className="flex items-center gap-2 text-sm text-neutral-600">
          <svg
            className="h-4 w-4 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M16 3v4M8 3v4M3 10h18" />
          </svg>
          <span>{duration}</span>
        </div>

        {/* CTA Link */}
        <div className="pt-3">
       <div>
                <Link
            href={_id ? `/destinations/${_id}` : "/destinations"}
            className="inline-flex items-center gap-2 text-sm font-medium tracking-wide text-cyan-500 uppercase underline underline-offset-4 hover:text-cyan-600"
          >
            <span>BOOK NOW</span>
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M7 17L17 7M17 7H8M17 7v9" />
            </svg>
          </Link>
        </div>
        </div>
      </div>
    </article>
  );
}


export default DestinationCard;