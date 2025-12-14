export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-bold mb-4">About</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <a href="#" className="hover:opacity-100 opacity-70 transition">
                  College Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 opacity-70 transition">
                  Principal
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 opacity-70 transition">
                  History
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 opacity-70 transition">
                  Management
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Academics</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <a href="#" className="hover:opacity-100 opacity-70 transition">
                  Programs
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 opacity-70 transition">
                  Courses
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 opacity-70 transition">
                  Faculty
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 opacity-70 transition">
                  Facilities
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <a href="#" className="hover:opacity-100 opacity-70 transition">
                  Library
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 opacity-70 transition">
                  E-Resources
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 opacity-70 transition">
                  NAAC
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 opacity-70 transition">
                  IQAC
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>Rahatgaon Road, Timarni</li>
              <li>Harda (M.P.)</li>
              <li>Phone: 07573-230269</li>
              <li>
                <a href="mailto:hgctimarni@mp.nic.in" className="hover:opacity-100 opacity-70 transition">
                  hgctimarni@mp.nic.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/70">
          <p>© 2025 Govt. Degree College, Timarni. All rights reserved.</p>
          <p className="mt-2">Website developed for educational purposes</p>
        </div>
      </div>
    </footer>
  )
}
