// export default function FooterPagesLayout({
//   children,
// }: {
//   children: React.ReactNode
// }) {
//   return (
//     <div className="min-h-screen bg-[#030712]">
//       {children}
//     </div>
//   )
// }




import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'

export default function FooterPagesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <main className="min-h-screen bg-[#030712] flex flex-col">
      <Navbar />

      <div className="flex-1">
        {children}
      </div>

      <Footer />
    </main>
  )
}