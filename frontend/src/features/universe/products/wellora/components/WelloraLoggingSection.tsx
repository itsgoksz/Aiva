import { Coffee, MessageSquareText, ReceiptText, Repeat, ScanBarcode, Search } from 'lucide-react';

const WAYS = [
  { icon: MessageSquareText, title: 'Type or speak', text: '“2 chicken keema paratha for dinner” is a complete entry. If something is unclear, Wellora asks.' },
  { icon: Search, title: 'Search', text: 'Over 4,100 dishes, snacks, drinks and restaurant items in the app, plus packaged foods online.' },
  { icon: ScanBarcode, title: 'Scan a barcode', text: 'Pack not listed? Photograph the nutrition label and check the values before you save.' },
  { icon: ReceiptText, title: 'Use an order screenshot', text: 'Pick a Swiggy or Zomato order and log the dishes in it.' },
  { icon: Coffee, title: 'Build your drink', text: 'Set the sugar by the teaspoon and choose the milk, including Nandini, Aavin and Akshayakalpa.' },
  { icon: Repeat, title: 'Repeat a usual meal', text: 'Log a meal you keep having again in one tap.' },
];

export default function WelloraLoggingSection() {
  return (
    <section className="py-24 relative bg-transparent">
      <div className="container relative z-10 px-4 sm:px-6 lg:px-8 mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-white">Whichever way is quickest</h2>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {WAYS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl p-5 sm:p-6 bg-[#0A150E] border border-white/[0.07]">
              <Icon size={20} className="text-emerald-400" />
              <h3 className="mt-4 text-base font-semibold text-white">{title}</h3>
              <p className="mt-1.5 text-sm text-neutral-400 leading-relaxed">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
