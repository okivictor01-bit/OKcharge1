import { RENTAL_PRICE_NAIRA } from '../../lib/pricing';

export default function FaqPage() {
  const faqs = [
    {
      q: 'How do I rent a powerbank?',
      a: `Scan the OKcharge QR code at any partner location, pay ₦${RENTAL_PRICE_NAIRA}, and show your ticket code to the location owner to collect a fully charged powerbank.`,
    },
    {
      q: 'How much does it cost, and how long can I keep it?',
      a: `A rental costs a flat ₦${RENTAL_PRICE_NAIRA} and lets you keep the powerbank for up to 24 hours from the moment the location owner hands it to you.`,
    },
    {
      q: 'What if I return it late?',
      a: 'There is no late fee in the first hour after your 24 hours end. After that, ₦100 is charged for every full hour you are late, up to a maximum of ₦2,000. This is charged automatically to your saved card, or added to your account balance if the charge fails.',
    },
    {
      q: "What happens if I don't return the powerbank at all?",
      a: 'If a powerbank is not returned within 7 days after your 24 hours end, it is treated as lost or stolen and a flat replacement fee of ₦15,000 is charged.',
    },
    {
      q: 'Why do I need to pay by card for my first rental?',
      a: 'Card payment is required for your first rental so we have a valid, chargeable payment method on file in case of late fees or an unreturned powerbank. After that, you can pay by card, bank, bank transfer, or USSD.',
    },
    {
      q: 'My account is suspended. How do I fix it?',
      a: "An account is suspended if a late fee or replacement charge could not be charged automatically. Log in and go to 'Manage my account' to view and pay off any outstanding balance. Your account is restored as soon as it's cleared.",
    },
    {
      q: 'I own a shop or kiosk. How do I become a partner?',
      a: 'Sign up on our Partner page. Once approved, OKcharge sets up your location, provides powerbank QR codes, and you earn 40% of every rental made at your location, with no equipment cost to you.',
    },
  ];

  return (
    <main className="min-h-screen p-6 max-w-2xl mx-auto space-y-6">
      <a href="/" className="text-sm text-blue-600 font-bold">&larr; Back to Home</a>

      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-gray-800">Frequently Asked Questions</h1>
      </div>

      <div className="space-y-4">
        {faqs.map((item, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-xl p-6">
            <p className="font-bold text-gray-800 mb-2">{item.q}</p>
            <p className="text-sm text-gray-600 leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
