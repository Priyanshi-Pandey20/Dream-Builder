import Footer from "@/components/layout/Footer"
export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="p-4 bg-white shadow">Services Header</header>
      <main>{children}</main>
      <Footer/>
    </div>
  );
}
