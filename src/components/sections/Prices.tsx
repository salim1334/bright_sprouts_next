interface PricePlan {
  title: string;
  price: string;
  period: string;
  features: string[];
  featured?: boolean;
}

const pricePlans: PricePlan[] = [
  {
    title: 'Daily',
    price: '$59',
    period: '/ day',
    features: ['No Contracts', '10h /day', 'Drop In', 'Facilities Included'],
  },
  {
    title: 'Weekly',
    price: '$350',
    period: '/ week',
    featured: true,
    features: ['Natural Enviroment Program', '10h /day', 'Bonus Activities', "Parent's Handbook"],
  },
  {
    title: 'Monthly',
    price: '$999',
    period: '/ mo',
    features: ['Extra Savings', '12h /day', 'Bonus Activities', "Parent's Handbook"],
  },
];

const Prices = () => {
  return (
    <section id="prices" className="color-section py-20">
      <svg className="triangleShadow" xmlns="http://www.w3.org/2000/svg" version="1.1" width="100%" height="100" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path className="trianglePath1" d="M0 0 L50 100 L100 0 Z" fill="#d12881" />
      </svg>
      
      <div className="container mt-5">
        <div className="col-lg-8 offset-lg-2">
          <div className="section-heading text-center">
            <h2 className="text-5xl font-extrabold text-white bg-[#d12881] inline-block px-8 py-4 rotate-1 rounded-full">
              Our Prices
            </h2>
          </div>
        </div>
        
        {/* Price tables */}
        <div className="pricing mt-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricePlans.map((plan, idx) => (
              <div 
                key={idx} 
                className={`pricing-item p-4 rounded-lg ${plan.featured ? 'bg-white transform scale-105' : 'bg-white'}`}
              >
                <div className="pricing-deco relative overflow-hidden rounded-t-lg p-4 text-center" style={{ background: 'linear-gradient(to right, #EC9600, #d12881)' }}>
                  <div className="pricing-price text-white text-4xl font-bold">
                    <span className="pricing-currency">$</span>{plan.price.replace('$', '')}
                    <span className="pricing-period text-lg">{plan.period}</span>
                  </div>
                  <h3 className="pricing-title text-white font-bold text-xl mt-2">{plan.title}</h3>
                </div>
                <ul className="pricing-feature-list list-none p-4 text-center">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="py-2 border-b">{feature}</li>
                  ))}
                </ul>
                <div className="text-center p-4">
                  <a href="#contact" className="btn bg-[#d12881] text-white px-6 py-2 rounded-full hover:bg-[#EC9600] transition">
                    Contact us
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Prices;

