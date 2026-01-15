// export default function Footer() {
//   return (
//     <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
//       <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        
//         {/* Left */}
//         <p className="text-sm">
//           © {new Date().getFullYear()} <span className="font-semibold text-white">ProjectFlow</span>. All rights reserved.
//         </p>

//         {/* Center */}
//         <div className="flex gap-6 text-sm">
//           <span className="hover:text-white cursor-pointer">Privacy</span>
//           <span className="hover:text-white cursor-pointer">Terms</span>
//           <span className="hover:text-white cursor-pointer">Support</span>
//         </div>

//         {/* Right */}
//         <p className="text-xs text-slate-400">
//           Built with ❤️ using React & PHP
//         </p>
//       </div>
//     </footer>
//   );
// }
export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
        
        {/* Left */}
        <p className="text-xs sm:text-sm text-center sm:text-left">
          © {new Date().getFullYear()} <span className="font-semibold text-white">ProjectFlow</span>. All rights reserved.
        </p>

        {/* Center */}
        <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm">
          <span className="hover:text-white cursor-pointer">Privacy</span>
          <span className="hover:text-white cursor-pointer">Terms</span>
          <span className="hover:text-white cursor-pointer">Support</span>
        </div>

        {/* Right */}
        <p className="text-xs text-slate-400 text-center sm:text-left">
          Built with ❤️ using React & PHP
        </p>
      </div>
    </footer>
  );
}