// import Image from 'next/image'

// export default function HeroSection() {
//   return (
//     <section className="relative w-full h-[75vh] sm:h-[80vh] md:h-screen overflow-hidden">
      
//       {/* Background Image */}
//       <Image
//         src="/img5.jpeg"
//         alt="Students learning with expert tutor"
//         fill
//         priority
//         className="object-cover brightness-110 contrast-105"
//       />

//       {/* Dark Overlay */}
//       <div className="absolute inset-0 bg-black/10"></div>

//       {/* Content */}
//       <div className="absolute inset-0 z-10 flex items-end">
//         <div className="w-full px-4 sm:px-6 md:px-1 pb-1 sm:pb-1 md:pb-1">
          
//           <div className="inline-block bg-white text-primary-700 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full shadow-lg">
//             <span className="text-xs sm:text-sm md:text-base font-bold">
//               1:1 Live Online Tuition across India & abroad
//             </span>
//           </div>

//         </div>
//       </div>
//     </section>
//   )
// }

import Image from 'next/image'

export default function HeroSection() {
  return (
    <section className="relative w-full aspect-[16/9] sm:aspect-[4/3] md:aspect-[16/9]">
      
      {/* Background Image */}
      <Image
        src="/img5.jpeg"
        alt="Students learning with expert tutor"
        fill
        priority
        className="object-contain md:object-cover brightness-175"
      />

      {/* Soft Overlay */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Content */}
      <div className="absolute inset-0 z-10 flex items-end">
        <div className="w-full px-4 sm:px-1 pb-1">
          <div className="inline-block bg-white/95 text-primary-700 px-4 py-2 rounded-full shadow-lg backdrop-blur">
            <span className="text-xs sm:text-sm md:text-base font-bold">
              1:1 Live Online Tuition across India & abroad
            </span>
          </div>
        </div>
      </div>

    </section>
  )
}
