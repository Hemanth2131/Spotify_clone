import Navbar from "@/components/navbar"
import Library from "@/components/library"

export default function Page() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Library />
      </main>
    </div>
  )
}
