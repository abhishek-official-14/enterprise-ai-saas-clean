// import Link from 'next/link'
// import { GradientButton } from '@/components/shared/GradientButton'

// const footerLinks = {
//   Product: ['Translation API', 'Speech AI', 'Document Translation', 'Website Localization'],
//   Company: ['About', 'Blog', 'Careers', 'Partners'],
//   Resources: ['Documentation', 'API Reference', 'Status', 'Changelog'],
//   Legal: ['Privacy', 'Terms', 'Security', 'GDPR'],
// }

// export default function Footer() {
//   return (
//     <footer className="border-t border-white/10 py-16">
//       <div className="max-w-7xl mx-auto px-6">
//         <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
//           <div className="col-span-2 md:col-span-1">
//             <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
//               LinguaAI
//             </Link>
//             <p className="text-gray-500 mt-2 text-sm">The language infrastructure for the internet.</p>
//           </div>
//           {Object.entries(footerLinks).map(([title, links]) => (
//             <div key={title}>
//               <h4 className="font-semibold mb-4 text-sm text-gray-300">{title}</h4>
//               <ul className="space-y-2">
//                 {links.map((link) => (
//                   <li key={link}>
//                     <Link href="#" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">
//                       {link}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>
//         <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
//           <p>© 2025 LinguaAI. All rights reserved.</p>
//           <div className="flex space-x-6 mt-4 md:mt-0">
//             <Link href="#" className="hover:text-gray-300">Twitter</Link>
//             <Link href="#" className="hover:text-gray-300">GitHub</Link>
//             <Link href="#" className="hover:text-gray-300">LinkedIn</Link>
//           </div>
//         </div>
//       </div>
//     </footer>
//   )
// }






















'use client'

import Link from 'next/link'

const footerLinks = {
  Product: [
    { name: 'Translation API', href: '/translation-api' },
    { name: 'Speech AI', href: '/speech-ai' },
    { name: 'Document Translation', href: '/document-translation' },
    { name: 'Website Localization', href: '/website-localization' },
  ],
  Company: [
    { name: 'About', href: '/about' },
    { name: 'Blog', href: '/blog' },
    { name: 'Careers', href: '/careers' },
    { name: 'Partners', href: '/partners' },
  ],
  Resources: [
    { name: 'Documentation', href: '/documentation' },
    { name: 'API Reference', href: '/api-reference' },
    { name: 'Status', href: '/status' },
    { name: 'Changelog', href: '/changelog' },
  ],
  Legal: [
    { name: 'Privacy', href: '/privacy' },
    { name: 'Terms', href: '/terms' },
    { name: 'Security', href: '/security' },
    { name: 'GDPR', href: '/gdpr' },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-16 bg-[#030712]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              LinguaAI
            </Link>
            <p className="text-gray-500 mt-2 text-sm leading-relaxed">
              The language infrastructure for the internet.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold mb-4 text-sm text-gray-300">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href}
                      className="text-gray-500 hover:text-gray-300 text-sm transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} LinguaAI. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-gray-300">Twitter</Link>
            <Link href="#" className="hover:text-gray-300">GitHub</Link>
            <Link href="#" className="hover:text-gray-300">LinkedIn</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}