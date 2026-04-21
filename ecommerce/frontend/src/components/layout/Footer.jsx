export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-400 text-sm py-8 mt-12">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-lg font-bold text-white">ShopMern</p>
        <p>© {new Date().getFullYear()} ShopMern. All rights reserved.</p>
      </div>
    </footer>
  );
}