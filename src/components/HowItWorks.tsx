export default function HowItWorks() {
  const steps = [
    {
      icon: '🔐',
      title: 'Kod ol',
      description: 'Maktab rahbaridan kiritish kodini oling',
    },
    {
      icon: '📝',
      title: 'Ish qo\'shish',
      description: 'Ekologik ishingizni suratlari bilan qo\'shing',
    },
    {
      icon: '📊',
      title: 'Reytingga ko\'tar',
      description: 'Admin tasdiqlagandan keyin reytingda ko\'tarilasiz',
    },
  ];

  return (
    <section id="how" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="section-title text-center">Qanday Ishlaydi</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {steps.map((step, index) => (
            <div key={index} className="card">
              <div className="text-5xl mb-4">{step.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                {index + 1}. {step.title}
              </h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-green-50 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-3">Reyting Mantiqi</h3>
          <p className="text-gray-700 mb-4">
            Faqat tasdiqlangan ishlar ballga hisoblanadi
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { name: 'Daraxt', points: '10 ⭐' },
              { name: 'Makulatura', points: '8 ⭐' },
              { name: 'Obodonlashtirish', points: '7 ⭐' },
              { name: 'Tozalash', points: '6 ⭐' },
              { name: 'Dars/Tadbir', points: '5 ⭐' },
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-lg p-3">
                <p className="text-sm text-gray-600">{item.name}</p>
                <p className="text-lg font-bold text-green-600">{item.points}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
