import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
const Navbar = () => {
    return (
        <div className=''> 
        <nav className="flex justify-between bg-white p-4">
           <ul className='flex gap-3'>
             <li><Link href="/">Home</Link></li>
             <li><Link href="/add-destinations">Add Destinations</Link></li>
             <li><Link href="/my-bookings">My bookings</Link></li>
                          <li><Link href="/destinations"> Destinations</Link></li>

           </ul>
           <div>
            <Image src={'/assets/Wanderlast.png'} width={150} height={150}  alt="Logo" />
           </div>
           <ul className='flex gap-3'>
             <li><Link href="/profile">Profile</Link></li>
             <li><Link href="/login">Login</Link></li>
             <li><Link href="/signUp">SignUp</Link></li>
           </ul>
        </nav>
        </div>
    );
};

export default Navbar;