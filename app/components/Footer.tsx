export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          {/* Copyright */}
          <div className="text-gray-400 text-sm">
            © 2026 OnchainFun. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}

