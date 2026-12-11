export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold mb-4">ToshloqEko.uz</h3>
            <p className="text-gray-400">
              Toshliq tumanining maktablarining ekologik faoliyatini reytinglash platformasi
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Havolalar</h4>
            <ul className="text-gray-400 space-y-2">
              <li>
                <a href="#stats" className="hover:text-green-400">
                  Statistika
                </a>
              </li>
              <li>
                <a href="#ranking" className="hover:text-green-400">
                  Reyting
                </a>
              </li>
              <li>
                <a href="#schools" className="hover:text-green-400">
                  Maktablar
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Aloqa</h4>
            <p className="text-gray-400">
              📞 +998 (67) 123-45-67
              <br />
              📧 info@toshloqeco.uz
              <br />
              📍 Toshliq tumani, Sharisabz sh.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>
            © 2026 ToshloqEko.uz | Toshliq tuman Ma'muriyati | Barcha huquqlar himoyalangan
          </p>
        </div>
      </div>
    </footer>
  );
}
