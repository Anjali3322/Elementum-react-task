function Footer() {
  return (
    <footer className="bg-[#D7EEDD] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div>
            <h3 className="font-semibold text-lg mb-6">Company</h3>

            <ul className="space-y-4 text-sm">
              <li>Home</li>
              <li>Studio</li>
              <li>Service</li>
              <li>Blog</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-6">Terms & Policies</h3>

            <ul className="space-y-4 text-sm">
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
              <li>Explore</li>
              <li>Accessibility</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-6">Follow Us</h3>

            <ul className="space-y-4 text-sm">
              <li>Instagram</li>
              <li>LinkedIn</li>
              <li>YouTube</li>
              <li>Twitter</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-6">Contact</h3>

            <ul className="space-y-4 text-sm">
              <li>
                1498V Fulton St,
                <br />
                2D Chicago, IL 63867
              </li>

              <li>1231 45679000</li>

              <li>info@elementum.com</li>
            </ul>
          </div>
        </div>

        <div className="text-center mt-20 text-xs text-gray-600">
          ©2025 Elementum. All rights reserved
        </div>
      </div>
    </footer>
  );
}

export default Footer;
