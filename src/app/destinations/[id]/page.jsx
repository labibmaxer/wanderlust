import React from 'react';
import Image from 'next/image';
import { EditModal } from '@/app/components/EditModal';
import Link from 'next/link';
// import DeleteAlert from '@/app/components/DeleteAlert';
import { DeleteAlert } from '@/app/components/DeleteAlert';
import BookingCard from '@/app/components/BookingCard';
// import Button from '@/app/components/Button';
// import Button from '@heroui/react '
const  DestinationDetailsPage = async ({params}) => {
    const {id} = await  params;
    const res = await fetch(`http://localhost:5000/destinations/${id}`, {
  cache: "no-store",
});

if (!res.ok) {
  return <div className="p-8">Destination not found ({res.status})</div>;
}

const destination = await res.json();;
    // const destination = await res.json();
//  console.log(destination);
const { destinationName, country, category, description, imageUrl, price, duration, departureDate } = destination;
 
    return (
       <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Bar */}
      {/* <Button>Edit</Button>
      butt */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
       {/* <EditModal destination={destination} /> */}
        <Link
          href="/destinations"
          className="inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-neutral-950"
        >
          <span aria-hidden="true">←</span>
          <span>Back to Destinations</span>
        </Link>
        {/* <DeleteAlert destinationId={id} /> */}
          {/* <Button>Edit</Button> */}
        <div className="flex items-center gap-2.5">
  <EditModal destination={destination} />
 <DeleteAlert   />
  {/* <button
    type="button"
    className="inline-flex items-center gap-1.5 rounded border border-rose-200 bg-white px-3.5 py-1.5 text-sm font-medium text-rose-600 hover:bg-rose-50"
  >
    <span>✕</span>
    <span>Cancel</span>
  </button> */}
</div>
      </div>

      {/* Hero Image */}
      <div className="relative mb-8 h-72 w-full overflow-hidden rounded-md bg-neutral-100 sm:h-96 lg:h-107.5">
        <Image
         src={imageUrl}
    alt={destinationName}
    fill
    sizes="(max-width: 1024px) 100vw, 1152px"
    className="object-cover"
        />
        {category && (
          <span className="absolute left-4 top-4 rounded bg-sky-100/95 px-3 py-1 text-xs font-medium text-neutral-900">
            {category}
          </span>
        )}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Column: Details */}
        <section className="space-y-8 lg:col-span-8">
          <div className="space-y-2">
            <p className="flex items-center gap-1.5 text-xs text-neutral-500">
              <span aria-hidden="true">⌖</span>
              <span>{country}</span>
            </p>

            <h1 className="text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
              {destinationName}
            </h1>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-sm text-neutral-600">
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">★</span>
                <strong className="font-semibold text-neutral-900"></strong>
                <span className="text-neutral-500"></span>
              </span>

              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden="true">🗓</span>
                <span>{duration}</span>
              </span>
            </div>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-xl font-medium text-neutral-900">Overview</h2>
            <p className="leading-relaxed text-neutral-600">{description}</p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-medium text-neutral-900">Highlights</h2>
            <p className="leading-relaxed text-neutral-600">{description}</p>

           
          </div>
        </section>

        {/* Right Column: Booking Card Layout */}
        <BookingCard destination={destination} ></BookingCard>
      </div>
    </main>
    );
};

export default DestinationDetailsPage;