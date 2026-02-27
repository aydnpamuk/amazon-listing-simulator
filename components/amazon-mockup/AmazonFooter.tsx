import React from 'react';

const AmazonFooter: React.FC = () => {
  return (
    <footer className="w-full mt-auto">
      {/* Back to top */}
      <div className="bg-[#37475A] text-white text-center py-3 text-sm cursor-pointer hover:bg-[#485769] transition-colors">
        Back to top
      </div>

      {/* Links grid */}
      <div className="bg-[#232F3E] text-white py-10">
        <div className="max-w-[1000px] mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-base mb-3">Get to Know Us</h3>
            <ul className="space-y-2 text-sm text-[#DDD]">
              <li className="hover:underline cursor-pointer">Careers</li>
              <li className="hover:underline cursor-pointer">Blog</li>
              <li className="hover:underline cursor-pointer">About Amazon</li>
              <li className="hover:underline cursor-pointer">Investor Relations</li>
              <li className="hover:underline cursor-pointer">Amazon Devices</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-base mb-3">Make Money with Us</h3>
            <ul className="space-y-2 text-sm text-[#DDD]">
              <li className="hover:underline cursor-pointer">Sell products on Amazon</li>
              <li className="hover:underline cursor-pointer">Sell on Amazon Business</li>
              <li className="hover:underline cursor-pointer">Sell apps on Amazon</li>
              <li className="hover:underline cursor-pointer">Become an Affiliate</li>
              <li className="hover:underline cursor-pointer">Advertise Your Products</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-base mb-3">Amazon Payment Products</h3>
            <ul className="space-y-2 text-sm text-[#DDD]">
              <li className="hover:underline cursor-pointer">Amazon Business Card</li>
              <li className="hover:underline cursor-pointer">Shop with Points</li>
              <li className="hover:underline cursor-pointer">Reload Your Balance</li>
              <li className="hover:underline cursor-pointer">Amazon Currency Converter</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-base mb-3">Let Us Help You</h3>
            <ul className="space-y-2 text-sm text-[#DDD]">
              <li className="hover:underline cursor-pointer">Amazon and COVID-19</li>
              <li className="hover:underline cursor-pointer">Your Account</li>
              <li className="hover:underline cursor-pointer">Your Orders</li>
              <li className="hover:underline cursor-pointer">Shipping Rates & Policies</li>
              <li className="hover:underline cursor-pointer">Returns & Replacements</li>
              <li className="hover:underline cursor-pointer">Help</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-[#131A22] text-[#999] text-center py-4 text-xs">
        <div className="font-bold text-white text-lg mb-2 tracking-tighter">amazon</div>
        <p>&copy; 1996-2025, Amazon.com, Inc. or its affiliates</p>
      </div>
    </footer>
  );
};

export default AmazonFooter;
