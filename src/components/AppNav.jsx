import React from 'react'
import styles from './AppNav.module.css'
import { NavLink } from 'react-router-dom'
export default function AppNav() {
  return (
     <nav className={styles.nav}>
        
        <ul >
         
          <li> <NavLink to="cities">City</NavLink> </li>
          <li> <NavLink to="countries">Country</NavLink> </li>
         
        </ul>
       </nav>
  )
}

// import React from "react";
// import { NavLink } from "react-router-dom";

// export default function AppNav() {
//   const baseClasses =
//     "px-4 py-2 md:rounded-full rounded-xl text-sm font-bold uppercase transition-all duration-300";

//   return (
//     <nav className="mt-12 mb-8 flex justify-center">
//       <ul className="flex gap-2 flex-col md:flex-row items-center  bg-gray-900/80 backdrop-blur-md px-4 py-4 md:rounded-full rounded-xl">
//         <li>
//           <NavLink
//             to="cities"
//             className={({ isActive }) =>
//               `   ${baseClasses} ${
//                 isActive
//                   ? "bg-emerald-500 text-black shadow-md"
//                   : "text-gray-300 hover:bg-gray-800 hover:text-white"
//               }`
//             }
//           >
//             Cities
//           </NavLink>
//         </li>

//         <li>
//           <NavLink
//             to="countries"
//             className={({ isActive }) =>
//               `${baseClasses} ${
//                 isActive
//                   ? "bg-emerald-500 text-black shadow-md"
//                   : "text-gray-300 hover:bg-gray-800 hover:text-white"
//               }`
//             }
//           >
//             Countries
//           </NavLink>
//         </li>
//       </ul>
//     </nav>
//   );
// }

