import { Rocket } from 'lucide-react';

const PricingSection = () => {
  const plans = [
    {
      title: "Standard",
      price: "19",
      icon: (
        <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/20">
          <span className="text-black font-bold">S</span>
        </div>
      ),
      features: ["Mobile App Design", "Responsive Design", "Database Development", "Web Design", "24/7 Support"],
      buttonText: "Get Standard",
      isPopular: false
    },
    {
      title: "Professional",
      price: "29",
      icon: <Rocket className="w-12 h-12 text-emerald-500 mx-auto mb-6" />,
      features: ["Mobile App Design", "Responsive Design", "Database Development", "Web Design", "24/7 Support"],
      buttonText: "Get Pro",
      isPopular: true
    },
    {
      title: "Business",
      price: "39",
      icon: (
        <div className="w-12 h-12 border-4 border-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 relative">
          <div className="w-4 h-4 bg-emerald-500 rounded-full"></div>
        </div>
      ),
      features: ["Mobile App Design", "Responsive Design", "Database Development", "Web Design", "24/7 Support"],
      buttonText: "Get Business",
      isPopular: false
    }
  ];

  return (
    <section className="bg-[#0b0b0b] text-white py-24 px-6">
      <div className="mx-auto ">
        {/* Header */}
        <div className="mb-16 ">
          <p className="text-gray-500 uppercase tracking-widest text-xs font-bold mb-3">
            Get started
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Choose a Plan
          </h2>
        </div>

        {/* Pricing Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="bg-[#111111] p-12 text-center transition-all duration-300 transform hover:-translate-y-2  hover:border-gray-800 "
            >
              {/* Icon Section */}
              <div className="mb-8">
                {plan.icon}
              </div>

              {/* Title & Price */}
              <div className="mb-10">
                <h3 className="text-2xl font-bold mb-2">
                  {plan.title}
                </h3>
                <p className="text-3xl font-bold">
                  ${plan.price}
                  <span className="text-lg text-gray-500 font-normal">/month</span>
                </p>
              </div>

              {/* Features List */}
              <ul className="space-y-4 mb-12">
                {plan.features.map((feature, i) => (
                  <li key={i} className="text-gray-400 text-sm tracking-wide">
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Action Button */}
              <button className="w-full py-3 px-6 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-full transition-all duration-300 text-sm">
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
