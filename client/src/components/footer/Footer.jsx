import React from "react";

const Footer = () => {
  return (
    <footer className="bg-base-200 text-base-content border-t border-base-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="footer grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand Identity */}
          <aside className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-content font-black">
                E
              </div>
              <span className="text-xl font-bold tracking-tight">EchoChat</span>
            </div>
            <p className="text-sm opacity-70 leading-relaxed">
              Redefining real-time communication for modern teams. Secure, fast,
              and encrypted.
            </p>
          </aside>

          {/* Links: Product */}
          <nav>
            <h6 className="footer-title text-primary opacity-100 uppercase tracking-widest">
              Product
            </h6>
            <a className="link link-hover">Features</a>
            <a className="link link-hover">Integrations</a>
            <a className="link link-hover">Enterprise</a>
            <a className="link link-hover">Solutions</a>
          </nav>

          {/* Links: Support */}
          <nav>
            <h6 className="footer-title text-primary opacity-100 uppercase tracking-widest">
              Support
            </h6>
            <a className="link link-hover">Help Center</a>
            <a className="link link-hover">API Docs</a>
            <a className="link link-hover">Status</a>
            <a className="link link-hover">Contact</a>
          </nav>

          {/* Newsletter / CTA */}
          <div className="col-span-2 md:col-span-1">
            <h6 className="footer-title text-primary opacity-100 uppercase tracking-widest">
              Stay Connected
            </h6>
            <fieldset className="form-control w-full">
              <label className="label">
                <span className="label-text">Join our weekly newsletter</span>
              </label>
              <div className="join w-full">
                <input
                  type="text"
                  placeholder="user@echochat.com"
                  className="input input-bordered join-item w-full focus:outline-primary transition-all"
                />
                <button className="btn btn-primary join-item">Join</button>
              </div>
            </fieldset>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-base-300 flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-60">
          <p>© 2026 EchoChat Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a className="hover:text-primary transition-colors cursor-pointer">
              Terms
            </a>
            <a className="hover:text-primary transition-colors cursor-pointer">
              Privacy
            </a>
            <a className="hover:text-primary transition-colors cursor-pointer">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
