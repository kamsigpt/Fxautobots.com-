import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown, ChevronRight, MessageCircle, Book, Zap, Shield, HelpCircle, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const HelpCenter = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      category: 'Getting Started',
      icon: Zap,
      questions: [
        {
          q: 'How do forex trading bots work?',
          a: 'Forex trading bots are automated software programs that analyze market conditions and execute trades on your behalf based on pre-programmed strategies. They work 24/7, monitoring price movements, technical indicators, and market trends. When specific conditions are met (like a trend confirmation or breakout), the bot automatically opens or closes trades according to its strategy. This removes emotional decision-making and ensures consistent execution of your trading plan.'
        },
        {
          q: 'Do I need trading experience to use these bots?',
          a: 'No prior experience is required! Our bots are designed for all skill levels. Beginners can start with our Free Trial EA which uses conservative settings and limited trade frequency. The bot handles all technical analysis and trade execution automatically. However, we recommend understanding basic forex concepts (like pips, spreads, and leverage) and starting with our 7-day trial to get comfortable with automated trading.'
        },
        {
          q: 'Which bot should I choose?',
          a: 'Choose based on your trading style and market conditions:\n\n• **Trending markets**: TrendPulse EA or AdaptiveTrader EA\n• **Range-bound markets**: MeanRevert EA or RangeBox EA\n• **Low time commitment**: SessionSniper EA (one trade/day)\n• **Gold trading**: GoldHunter EA\n• **Beginners**: Start with our Free Trial EA\n• **Swing traders**: SwingGuard EA\n\nYou can also run multiple bots on different currency pairs for diversification.'
        },
        {
          q: 'How much money do I need to start?',
          a: 'Minimum requirements vary by bot and broker:\n\n• **Micro accounts**: Start with as little as $100-$200\n• **Recommended**: $500-$1,000 for proper risk management\n• **Optimal**: $2,000+ for multiple bots and diversification\n\nOur Trial EA works with micro lots, making it perfect for small accounts. Always risk only what you can afford to lose, and never exceed 2-5% risk per trade.'
        },
        {
          q: 'Can I lose money with trading bots?',
          a: 'Yes. All forex trading involves substantial risk, including automated trading. While our bots use tested strategies with positive historical performance, no system guarantees profits. Past performance does not indicate future results. Markets can be unpredictable, and losses are possible. Always:\n\n• Use proper risk management (max 2-3% per trade)\n• Start with small position sizes\n• Never invest money you cannot afford to lose\n• Test bots on demo accounts first\n• Monitor performance regularly'
        },
      ]
    },
    {
      category: 'Technical Setup',
      icon: Book,
      questions: [
        {
          q: 'What trading platforms are supported?',
          a: 'Our bots support the most popular forex trading platforms:\n\n• **MetaTrader 4 (MT4)**: Most widely used, compatible with all bots\n• **MetaTrader 5 (MT5)**: Advanced features, faster execution\n• **cTrader**: Modern interface, supported by select bots\n\nCheck each bot\'s product page for specific platform compatibility. We recommend MT5 for beginners due to its improved features and faster updates.'
        },
        {
          q: 'How do I install a bot on MT5?',
          a: 'Installation is simple! See our detailed step-by-step guide in the Documentation section. Quick overview:\n\n1. Download the .ex5 file after purchase\n2. Open MT5 → File → Open Data Folder\n3. Copy the file to MQL5/Experts folder\n4. Restart MT5\n5. Drag the bot onto a chart\n6. Enable AutoTrading\n\nFull visual guide available in Documentation.'
        },
        {
          q: 'Do I need to keep my computer on 24/7?',
          a: 'For best results, yes - but you have options:\n\n**Option 1: VPS (Recommended)**\nUse a Virtual Private Server that runs 24/7. This ensures:\n• No missed trading opportunities\n• No internet interruptions\n• Low latency to broker servers\n• Cost: $10-30/month\n\n**Option 2: Keep computer on**\nLeave your computer running with MT5 open. Ensure stable internet.\n\n**Option 3: Broker VPS**\nMany brokers offer free VPS services to active traders.\n\nWe recommend VPS for serious automated trading.'
        },
        {
          q: 'Can I run multiple bots at the same time?',
          a: 'Yes! You can run multiple bots simultaneously:\n\n**Same account, different pairs**: Run TrendPulse on EUR/USD and GoldHunter on XAU/USD\n\n**Same pair, different strategies**: Combine SwingGuard (higher timeframe) with ScalperLite (lower timeframe)\n\n**Important considerations**:\n• Ensure adequate account balance for all bots\n• Monitor total exposure and risk\n• Avoid conflicting strategies on the same pair\n• Each bot should have its own chart\n\nStart with 1-2 bots, then expand as you gain confidence.'
        },
        {
          q: 'What happens during news events?',
          a: 'Major news can cause extreme volatility. Our bots handle this differently:\n\n**Bots with news filters** (like GoldHunter EA):\n• Automatically pause trading before major news\n• Resume after volatility settles\n\n**Bots without filters**:\n• Continue trading (higher risk/reward)\n• May stop out on spikes\n\n**Best practice**:\n• Check economic calendar weekly\n• Manually disable bots before major events (NFP, Central Bank decisions)\n• Use wider stops during news periods\n• Consider our SessionSniper EA which trades only specific sessions'
        },
      ]
    },
    {
      category: 'Account & Billing',
      icon: Shield,
      questions: [
        {
          q: 'How does the 7-day trial work?',
          a: 'Our free trial is completely risk-free:\n\n**What you get**:\n• Full access to our Trial EA for 7 days\n• All basic features included\n• Works on MT4 and MT5\n• No credit card required\n• Download immediately after signup\n\n**Trial limitations**:\n• Fixed micro lot size (0.01)\n• Maximum one trade per day\n• Auto-expires after 7 days\n\n**After trial**:\n• Bot stops trading automatically\n• No charges or obligations\n• Upgrade to full bots anytime\n• Keep your account and data\n\nPerfect for testing automated trading risk-free!'
        },
        {
          q: 'What payment methods do you accept?',
          a: 'We accept all major payment methods:\n\n• **Credit/Debit Cards**: Visa, Mastercard, Amex\n• **PayPal**: Fast and secure\n• **Cryptocurrency**: Bitcoin, Ethereum (coming soon)\n\nAll transactions are:\n✓ Encrypted with SSL\n✓ Processed securely\n✓ One-time payment (no subscriptions)\n✓ Instant bot delivery\n\nYour payment information is never stored on our servers.'
        },
        {
          q: 'Is there a refund policy?',
          a: 'Yes! We offer a 30-day money-back guarantee:\n\n**Eligible for refund if**:\n• Bot has technical issues we cannot fix\n• Bot doesn\'t work as described\n• You\'re not satisfied (within 30 days)\n\n**Not eligible**:\n• Trading losses (inherent market risk)\n• User error or misconfiguration\n• After 30 days from purchase\n\n**Refund process**:\n1. Contact support with order number\n2. Explain the issue\n3. We attempt to resolve\n4. If unresolved, full refund issued\n5. Processed within 5-7 business days\n\nWe recommend trying our Free Trial first!'
        },
        {
          q: 'Do I get lifetime updates?',
          a: 'Yes! All purchases include:\n\n**Lifetime updates**:\n✓ Bug fixes and improvements\n✓ New features and optimizations\n✓ Platform compatibility updates\n✓ No additional cost\n\n**How updates work**:\n• Automatic notifications via email\n• Download from your dashboard\n• Update instructions included\n• Backwards compatible\n\n**Support included**:\n• Email support for life\n• Setup assistance\n• Configuration help\n• Strategy optimization tips\n\nOne payment, lifetime access to improvements!'
        },
        {
          q: 'Can I use the bot on multiple accounts?',
          a: 'License terms vary by purchase:\n\n**Standard License** (included):\n• 1 live account\n• Unlimited demo accounts\n• Can transfer between accounts\n• Tied to your email\n\n**Multi-Account License** (available for purchase):\n• Up to 3 live accounts\n• Unlimited demo accounts\n• Great for managing multiple strategies\n\n**Not allowed**:\n✗ Sharing with others\n✗ Reselling or redistribution\n✗ Running on accounts not registered to you\n\nContact support for multi-account licensing options.'
        },
      ]
    },
    {
      category: 'Safety & Risk',
      icon: Shield,
      questions: [
        {
          q: 'Are these bots safe to use?',
          a: 'Our bots are designed with safety as a top priority:\n\n**Safety features**:\n✓ Built-in stop losses on every trade\n✓ Maximum drawdown limits\n✓ Position size controls\n✓ No unlimited martingale strategies\n✓ Equity protection shutdown\n\n**Testing**:\n• Backtested on 5+ years of data\n• Forward tested on live accounts\n• Stress tested in various market conditions\n• Regular updates and monitoring\n\n**Your responsibility**:\n• Use proper risk settings (max 2-3% per trade)\n• Monitor bot performance weekly\n• Start with demo accounts\n• Never trade with borrowed money\n\nSafe bots + responsible trading = best results!'
        },
        {
          q: 'What are the risks of automated trading?',
          a: 'Understanding risks is crucial for success:\n\n**Market risks**:\n• Sudden volatility can cause losses\n• News events can create gaps\n• Spreads can widen during volatility\n• No strategy wins 100% of the time\n\n**Technical risks**:\n• Internet connection failures\n• Platform crashes or freezes\n• VPS downtime\n• Broker execution issues\n\n**Mitigation strategies**:\n• Use VPS for stable connection\n• Set maximum daily loss limits\n• Diversify across multiple bots/pairs\n• Monitor performance regularly\n• Always use stop losses\n• Start with small position sizes\n\n**Risk disclosure**: Forex trading involves substantial risk. Only trade with money you can afford to lose.'
        },
        {
          q: 'How do I know if a bot is working correctly?',
          a: 'Monitor these key indicators:\n\n**Daily checks**:\n• Bot is running (smiley face icon in MT5)\n• No error messages in logs\n• Trades executing as expected\n• Within daily loss limits\n\n**Weekly reviews**:\n• Win rate aligns with expectations\n• Drawdown within acceptable range\n• Number of trades reasonable\n• Profit/loss tracking\n\n**Warning signs**:\n⚠️ Unusual number of losses in a row\n⚠️ Trades not closing automatically\n⚠️ Lot sizes different than configured\n⚠️ Bot trading outside allowed times\n⚠️ Excessive drawdown\n\n**Action steps if issues**:\n1. Check bot settings\n2. Review MT5 logs\n3. Test on demo account\n4. Contact our support\n5. Temporarily disable if needed\n\nProactive monitoring prevents major issues!'
        },
      ]
    },
  ];

  const quickLinks = [
    { title: 'Setup Guide', icon: Book, link: '/documentation', color: 'text-blue-500' },
    { title: 'Video Tutorials', icon: MessageCircle, link: '#videos', color: 'text-purple-500' },
    { title: 'Contact Support', icon: MessageCircle, link: '#contact', color: 'text-green-500' },
    { title: 'Community Forum', icon: HelpCircle, link: '#forum', color: 'text-orange-500' },
  ];

  const toggleFaq = (category, index) => {
    const key = `${category}-${index}`;
    setOpenFaq(openFaq === key ? null : key);
  };

  const filteredFaqs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(
      faq => 
        faq.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.a.toLowerCase().includes(searchTerm.toLowerCase())
    ),
  })).filter(category => category.questions.length > 0);

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Help <span className="text-gradient">Center</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Everything you need to know about FxAutoBots and automated forex trading
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search for answers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-12 w-full text-lg"
            />
          </div>
        </motion.div>

        {/* Quick Links */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {quickLinks.map((link, index) => (
            <motion.div
              key={link.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <Link to={link.link}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="card text-center cursor-pointer"
                >
                  <link.icon className={`${link.color} mx-auto mb-3`} size={32} />
                  <h3 className="font-semibold text-white">{link.title}</h3>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* FAQ Sections */}
        <div className="space-y-8">
          {filteredFaqs.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + categoryIndex * 0.1 }}
            >
              <div className="flex items-center mb-6">
                <category.icon className="text-primary mr-3" size={28} />
                <h2 className="text-2xl font-bold">{category.category}</h2>
              </div>

              <div className="space-y-4">
                {category.questions.map((faq, faqIndex) => {
                  const isOpen = openFaq === `${category.category}-${faqIndex}`;
                  
                  return (
                    <motion.div
                      key={faqIndex}
                      className="card cursor-pointer"
                      onClick={() => toggleFaq(category.category, faqIndex)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-white mb-2 flex items-center">
                            {isOpen ? (
                              <ChevronDown className="text-primary mr-2 flex-shrink-0" size={20} />
                            ) : (
                              <ChevronRight className="text-primary mr-2 flex-shrink-0" size={20} />
                            )}
                            {faq.q}
                          </h3>
                          
                          <AnimatePresence>
                            {isOpen && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="ml-7 text-gray-400 leading-relaxed whitespace-pre-line"
                              >
                                {faq.a}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Still Need Help Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16 card bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 border-primary/30"
        >
          <div className="text-center">
            <MessageCircle className="text-primary mx-auto mb-4" size={48} />
            <h2 className="text-2xl font-bold mb-2">Still Need Help?</h2>
            <p className="text-gray-400 mb-6">
              Our support team is here to assist you 24/7
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Contact Support
              </button>
              <Link to="/documentation">
                <button className="btn-secondary">
                  View Documentation
                </button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HelpCenter;