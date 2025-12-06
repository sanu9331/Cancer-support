export default function Footer() {
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300 border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-white font-semibold mb-4">About Us</h3>
            <p className="text-sm leading-relaxed">
              Dedicated to raising cancer awareness and providing support to patients and families.
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="text-sm space-y-2">
              <li>
                <a href="#" className="hover:text-teal-400 transition-colors">
                  Resources
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400 transition-colors">
                  Support Groups
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400 transition-colors">
                  News
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="text-sm space-y-2">
              <li>Email: support@canceraware.com</li>
              <li>Phone: 1-800-XXX-XXXX</li>
              <li>Follow us on social media</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          <p>&copy; 2025 Cancer Awareness & Support. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
