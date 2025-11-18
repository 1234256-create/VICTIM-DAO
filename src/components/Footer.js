import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-black/20 border-t border-white/10 mt-auto font-bold">
      <div className="max-w-7xl mx-auto px-0 sm:px-1 lg:px-2 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand with logo on left and extra padding */}
          <div className="space-y-4 pl-0 md:pl-1">
            <div className="flex items-center">
              <Logo size={96} />
            </div>
            <p className="text-white text-sm font-bold">
              Decentralized Organization for Autonomous governance and community-driven decision making.
            </p>
          </div>

          {/* Platform */}
          <div className="space-y-4">
            <h3 className="text-white font-bold">Platform</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/voting"
                  className="text-white font-bold hover:text-white transition-colors duration-200 text-sm"
                >
                  Voting
                </Link>
              </li>
              <li>
                <Link
                  to="/contribute"
                  className="text-white font-bold hover:text-white transition-colors duration-200 text-sm"
                >
                  Contribute
                </Link>
              </li>
              <li>
                <Link
                  to="/leaderboard"
                  className="text-white font-bold hover:text-white transition-colors duration-200 text-sm"
                >
                  Leaderboard
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard"
                  className="text-white font-bold hover:text-white transition-colors duration-200 text-sm"
                >
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

  {/* Resources */}
  <div className="space-y-4">
    <h3 className="text-white font-bold">Resources</h3>
    <ul className="space-y-2">
      <li>
        <Link
          to="/whitepaper"
          className="text-white font-bold hover:text-white transition-colors duration-200 text-sm"
        >
          Documentation
        </Link>
      </li>
      <li>
        <Link
          to="/whitepaper"
          className="text-white font-bold hover:text-white transition-colors duration-200 text-sm"
        >
          API Reference
        </Link>
      </li>
      <li>
        <Link
          to="/whitepaper"
          className="text-white font-bold hover:text-white transition-colors duration-200 text-sm"
        >
          Whitepaper
        </Link>
      </li>
      <li>
        <Link
          to="/whitepaper"
          className="text-white font-bold hover:text-white transition-colors duration-200 text-sm"
        >
          FAQ
        </Link>
      </li>
    </ul>
  </div>

  {/* Legal */}
  <div className="space-y-4">
    <h3 className="text-white font-bold">Legal</h3>
    <ul className="space-y-2">
      <li>
        <Link
          to="/whitepaper"
          className="text-white font-bold hover:text-white transition-colors duration-200 text-sm"
        >
          Privacy Policy
        </Link>
      </li>
      <li>
        <Link
          to="/whitepaper"
          className="text-white font-bold hover:text-white transition-colors duration-200 text-sm"
        >
          Terms of Service
        </Link>
      </li>
      <li>
        <Link
          to="/whitepaper"
          className="text-white font-bold hover:text-white transition-colors duration-200 text-sm"
        >
          Cookie Policy
        </Link>
      </li>
      <li>
        <Link
          to="/whitepaper"
          className="text-white font-bold hover:text-white transition-colors duration-200 text-sm"
        >
          Disclaimer
        </Link>
      </li>
    </ul>
  </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-white text-sm font-bold">
              © 2024 DOA Platform. All rights reserved.
            </p>
            <p className="text-white text-sm font-bold mt-2 md:mt-0">
              Built with ❤️ for the decentralized future
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;