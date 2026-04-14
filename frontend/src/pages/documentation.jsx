import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Settings, Play, Check, AlertCircle, ChevronRight, Folder, FileCode, Zap, Shield, Monitor } from 'lucide-react';

const Documentation = () => {
  const [activeSection, setActiveSection] = useState('installation');

  const sections = [
    { id: 'installation', title: 'Installation Guide', icon: Download },
    { id: 'configuration', title: 'Configuration', icon: Settings },
    { id: 'running', title: 'Running Your Bot', icon: Play },
    { id: 'optimization', title: 'Optimization Tips', icon: Zap },
    { id: 'troubleshooting', title: 'Troubleshooting', icon: AlertCircle },
  ];

  const installationSteps = [
    {
      step: 1,
      title: 'Download Your Bot',
      description: 'After purchase, download the .ex5 file from your dashboard',
      details: [
        'Log in to your FxAutoBots account',
        'Go to Dashboard → My Bots',
        'Click the Download button next to your purchased bot',
        'Save the .ex5 file to a location you can easily find (e.g., Desktop)',
      ],
      icon: Download,
      warning: 'Keep your .ex5 file safe and never share it with others',
    },
    {
      step: 2,
      title: 'Open MT5 Data Folder',
      description: 'Locate where MT5 stores its files',
      details: [
        'Open MetaTrader 5 platform',
        'Click File → Open Data Folder (or press Ctrl+Shift+D)',
        'A new Windows Explorer window will open',
        'This is your MT5 data directory',
      ],
      icon: Folder,
      tip: 'Screenshot this location for future reference',
    },
    {
      step: 3,
      title: 'Copy Bot to Experts Folder',
      description: 'Place your bot file in the correct location',
      details: [
        'In the opened folder, navigate to: MQL5 → Experts',
        'Copy your downloaded .ex5 file',
        'Paste it into the Experts folder',
        'Close the folder window',
      ],
      icon: FileCode,
      warning: 'Make sure it\'s in MQL5/Experts, NOT MQL5/Indicators or MQL5/Scripts',
    },
    {
      step: 4,
      title: 'Restart MetaTrader 5',
      description: 'Close and reopen MT5 to load your bot',
      details: [
        'Close MetaTrader 5 completely',
        'Wait 5 seconds',
        'Reopen MetaTrader 5',
        'Log in to your trading account',
      ],
      icon: Monitor,
      tip: 'Restarting ensures MT5 recognizes the new Expert Advisor',
    },
    {
      step: 5,
      title: 'Attach Bot to Chart',
      description: 'Add your bot to the currency pair chart',
      details: [
        'In MT5, open the Navigator panel (Ctrl+N if hidden)',
        'Expand "Expert Advisors" section',
        'Find your bot in the list (e.g., "TrendPulse EA")',
        'Drag and drop it onto the chart of your chosen pair (e.g., EUR/USD)',
        'A settings window will appear',
      ],
      icon: Settings,
      warning: 'Use the correct timeframe - each bot has a recommended timeframe (usually H1 or M15)',
    },
    {
      step: 6,
      title: 'Configure Bot Settings',
      description: 'Set up your risk parameters and preferences',
      details: [
        'In the settings window, go to the "Inputs" tab',
        'Key settings to configure:',
        '  • Lot Size: Start with 0.01 (micro lot) for testing',
        '  • Risk %: Set to 1-2% of account balance',
        '  • Max Trades: Limit concurrent trades (usually 1-3)',
        '  • Magic Number: Leave default unless running multiple bots',
        'Click "OK" when done',
      ],
      icon: Shield,
      warning: 'ALWAYS start with minimum lot size (0.01) when testing a new bot',
    },
    {
      step: 7,
      title: 'Enable Auto Trading',
      description: 'Allow the bot to execute trades automatically',
      details: [
        'Click the "AutoTrading" button in MT5 toolbar (looks like a traffic light)',
        'It should turn GREEN when active',
        'You should see a smiley face icon in the top-right corner of your chart',
        'Bot is now live and monitoring the market!',
      ],
      icon: Zap,
      success: 'Congratulations! Your bot is now running. Monitor its performance daily.',
    },
  ];

  const configSettings = [
    {
      title: 'Lot Size Settings',
      icon: Settings,
      settings: [
        {
          name: 'Fixed Lot',
          description: 'Use the same lot size for every trade',
          recommended: '0.01 for accounts under $500, 0.02-0.05 for larger accounts',
          risk: 'Low risk, consistent position sizing',
        },
        {
          name: 'Risk % Based',
          description: 'Automatically calculates lot size based on account balance percentage',
          recommended: '1-2% risk per trade (conservative), 3-5% (aggressive)',
          risk: 'Medium risk, adjusts with account growth',
        },
      ],
    },
    {
      title: 'Trade Management',
      icon: Shield,
      settings: [
        {
          name: 'Stop Loss',
          description: 'Maximum loss per trade (in pips)',
          recommended: '20-50 pips for scalpers, 50-100 for swing bots',
          risk: 'Essential - NEVER trade without stop loss',
        },
        {
          name: 'Take Profit',
          description: 'Target profit per trade (in pips)',
          recommended: '1.5-2x your stop loss (e.g., 30 SL = 60 TP)',
          risk: 'Helps maintain positive risk/reward ratio',
        },
        {
          name: 'Trailing Stop',
          description: 'Automatically moves stop loss to lock in profits',
          recommended: 'Enable for swing bots, 20-30 pips trailing distance',
          risk: 'Protects profits during reversals',
        },
      ],
    },
    {
      title: 'Time Filters',
      icon: Zap,
      settings: [
        {
          name: 'Trading Hours',
          description: 'Restrict bot to trade only during specific hours',
          recommended: 'London/NY session (8:00-16:00 GMT) for high liquidity',
          risk: 'Reduces exposure during low-volume periods',
        },
        {
          name: 'Max Daily Trades',
          description: 'Limit number of trades per day',
          recommended: '3-5 trades for scalpers, 1-2 for swing bots',
          risk: 'Prevents overtrading',
        },
      ],
    },
  ];

  const optimizationTips = [
    {
      title: 'Start with Demo Account',
      description: 'Test your bot on a demo account for at least 2 weeks before going live',
      tips: [
        'Use the same broker you\'ll use for live trading',
        'Fund demo with realistic amount (match your planned live capital)',
        'Monitor performance daily',
        'Track win rate, drawdown, and consistency',
      ],
    },
    {
      title: 'Use a VPS for 24/7 Trading',
      description: 'Virtual Private Server ensures your bot never stops',
      tips: [
        'Recommended providers: ForexVPS, Vultr, or your broker\'s VPS',
        'Cost: $10-30/month',
        'Benefits: No internet interruptions, low latency, always online',
        'Setup is simple - most providers offer MT5 pre-installed',
      ],
    },
    {
      title: 'Monitor Performance Weekly',
      description: 'Regular reviews help catch issues early',
      tips: [
        'Check win rate (should match bot\'s expected rate ±10%)',
        'Review maximum drawdown (should stay under 20%)',
        'Verify trades align with bot strategy',
        'Stop trading if something looks wrong',
      ],
    },
    {
      title: 'Diversify Across Multiple Bots/Pairs',
      description: 'Don\'t put all your capital into one strategy',
      tips: [
        'Run 2-3 different bots on different currency pairs',
        'Combine trend-following with range-bound bots',
        'Split capital: 40% Bot A, 40% Bot B, 20% reserve',
        'Reduces risk if one strategy underperforms',
      ],
    },
    {
      title: 'Keep a Trading Journal',
      description: 'Track what works and what doesn\'t',
      tips: [
        'Record: Bot used, pair traded, market conditions, result',
        'Note: Major news events, unusual market behavior',
        'Review monthly to identify patterns',
        'Adjust settings based on observations',
      ],
    },
  ];

  const troubleshooting = [
    {
      problem: 'Bot not appearing in Navigator',
      solutions: [
        'Verify .ex5 file is in correct folder (MQL5/Experts)',
        'Restart MT5 completely',
        'Check file isn\'t blocked: Right-click file → Properties → Unblock',
        'Ensure you downloaded .ex5 file, not .mq5 (source code)',
      ],
    },
    {
      problem: 'Bot shows sad face icon',
      solutions: [
        'Enable AutoTrading: Click green traffic light button in toolbar',
        'Check "Allow DLL imports" in bot settings',
        'Verify "Allow live trading" is checked',
        'Restart MT5 and reattach bot',
      ],
    },
    {
      problem: 'Bot not opening trades',
      solutions: [
        'Check trading hours settings - bot may be outside allowed times',
        'Verify spread isn\'t too wide (check bot\'s max spread setting)',
        'Ensure enough free margin in account',
        'Check market conditions - bot may be waiting for setup',
        'Review MT5 Expert logs (Tools → Options → Expert Advisors → Journal)',
      ],
    },
    {
      problem: 'Trades closing immediately',
      solutions: [
        'Check minimum stop loss distance with your broker',
        'Verify take profit isn\'t too close to entry',
        'Review broker\'s allowed trading hours',
        'Check for conflicting indicators or EAs',
      ],
    },
    {
      problem: 'Higher than expected losses',
      solutions: [
        'Reduce lot size immediately',
        'Check risk settings - may be too aggressive',
        'Verify market conditions match bot strategy',
        'Review trade history for patterns',
        'Consider pausing bot until issue identified',
      ],
    },
  ];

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
            <span className="text-gradient">Documentation</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Complete guide to setting up and running your FxAutoBots trading bots
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="card sticky top-24">
              <h3 className="font-bold mb-4">Contents</h3>
              <nav className="space-y-2">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-all flex items-center ${
                      activeSection === section.id
                        ? 'bg-primary text-black font-semibold'
                        : 'text-gray-400 hover:bg-dark-700 hover:text-white'
                    }`}
                  >
                    <section.icon size={18} className="mr-2" />
                    {section.title}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Installation Section */}
            {activeSection === 'installation' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="card bg-blue-500/10 border-blue-500/30">
                  <p className="text-blue-400 flex items-start">
                    <AlertCircle className="mr-2 flex-shrink-0 mt-1" size={20} />
                    <span>
                      This guide is for MetaTrader 5 (MT5). If using MT4 or cTrader, the process is similar but folder names may differ slightly.
                    </span>
                  </p>
                </div>

                {installationSteps.map((step, index) => (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="card"
                  >
                    <div className="flex items-start mb-4">
                      <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-black font-bold text-xl flex-shrink-0 mr-4">
                        {step.step}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold mb-2 flex items-center">
                          <step.icon className="text-primary mr-2" size={24} />
                          {step.title}
                        </h3>
                        <p className="text-gray-400 mb-4">{step.description}</p>
                      </div>
                    </div>

                    <div className="ml-16">
                      <ul className="space-y-2 mb-4">
                        {step.details.map((detail, idx) => (
                          <li key={idx} className="flex items-start text-gray-300">
                            <ChevronRight className="text-primary mr-2 flex-shrink-0 mt-1" size={16} />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>

                      {step.warning && (
                        <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm flex items-start">
                          <AlertCircle className="mr-2 flex-shrink-0 mt-0.5" size={16} />
                          <span><strong>Warning:</strong> {step.warning}</span>
                        </div>
                      )}

                      {step.tip && (
                        <div className="p-3 bg-primary/10 border border-primary/30 rounded-lg text-primary text-sm flex items-start">
                          <Zap className="mr-2 flex-shrink-0 mt-0.5" size={16} />
                          <span><strong>Tip:</strong> {step.tip}</span>
                        </div>
                      )}

                      {step.success && (
                        <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 text-sm flex items-start">
                          <Check className="mr-2 flex-shrink-0 mt-0.5" size={16} />
                          <span><strong>Success:</strong> {step.success}</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {/* Configuration Section */}
            {activeSection === 'configuration' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="card">
                  <h2 className="text-3xl font-bold mb-4">Bot Configuration Settings</h2>
                  <p className="text-gray-400 mb-6">
                    Understanding and properly configuring your bot settings is crucial for success. Here's what each setting does and our recommendations.
                  </p>
                </div>

                {configSettings.map((category, index) => (
                  <motion.div
                    key={category.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="card"
                  >
                    <h3 className="text-2xl font-bold mb-4 flex items-center">
                      <category.icon className="text-primary mr-2" size={24} />
                      {category.title}
                    </h3>

                    <div className="space-y-4">
                      {category.settings.map((setting, idx) => (
                        <div key={idx} className="p-4 bg-dark-700 rounded-lg">
                          <h4 className="font-bold text-lg mb-2 text-primary">{setting.name}</h4>
                          <p className="text-gray-400 mb-2">{setting.description}</p>
                          <p className="text-sm text-gray-500 mb-1">
                            <strong className="text-gray-300">Recommended:</strong> {setting.recommended}
                          </p>
                          <p className="text-sm text-gray-500">
                            <strong className="text-gray-300">Risk Level:</strong> {setting.risk}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {/* Running Section */}
            {activeSection === 'running' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="card">
                  <h2 className="text-3xl font-bold mb-4">Running Your Bot Successfully</h2>
                  <div className="space-y-4 text-gray-300">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">What to Expect</h3>
                      <p>Once your bot is running, it will:</p>
                      <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                        <li>Monitor the market 24/7 for trading opportunities</li>
                        <li>Execute trades automatically when conditions are met</li>
                        <li>Manage open positions with stop loss and take profit</li>
                        <li>Close trades based on strategy rules</li>
                      </ul>
                    </div>

                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <h4 className="font-bold text-primary mb-2">First 24 Hours</h4>
                      <p className="text-sm">
                        Don't panic if your bot doesn't trade immediately! Many bots wait for specific market conditions. 
                        Some strategies (like SessionSniper) trade only during certain hours. Check your bot's strategy description 
                        to understand when it typically trades.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">Daily Monitoring Checklist</h3>
                      <div className="space-y-2">
                        {[
                          'Check bot is still running (green smiley face icon)',
                          'Review today\'s trades (if any)',
                          'Verify account balance and equity',
                          'Check for any error messages in Journal tab',
                          'Ensure internet/VPS connection is stable',
                        ].map((item, idx) => (
                          <div key={idx} className="flex items-start">
                            <Check className="text-primary mr-2 flex-shrink-0 mt-1" size={16} />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                      <h4 className="font-bold text-red-400 mb-2 flex items-center">
                        <AlertCircle className="mr-2" size={20} />
                        When to Stop Your Bot
                      </h4>
                      <ul className="text-sm space-y-1 ml-6">
                        <li>• Unusual string of losses (5+ in a row)</li>
                        <li>• Drawdown exceeds 15-20%</li>
                        <li>• Bot behavior doesn't match strategy</li>
                        <li>• Major news events approaching</li>
                        <li>• Technical issues with MT5 or VPS</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Optimization Section */}
            {activeSection === 'optimization' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="card">
                  <h2 className="text-3xl font-bold mb-4">Optimization Tips for Maximum Performance</h2>
                </div>

                {optimizationTips.map((tip, index) => (
                  <motion.div
                    key={tip.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="card"
                  >
                    <h3 className="text-xl font-bold mb-3">{tip.title}</h3>
                    <p className="text-gray-400 mb-4">{tip.description}</p>
                    <div className="space-y-2">
                      {tip.tips.map((item, idx) => (
                        <div key={idx} className="flex items-start text-gray-300">
                          <Check className="text-primary mr-2 flex-shrink-0 mt-1" size={16} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {/* Troubleshooting Section */}
            {activeSection === 'troubleshooting' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="card">
                  <h2 className="text-3xl font-bold mb-4">Common Issues & Solutions</h2>
                  <p className="text-gray-400">
                    Having problems? Here are the most common issues and how to fix them.
                  </p>
                </div>

                {troubleshooting.map((issue, index) => (
                  <motion.div
                    key={issue.problem}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="card"
                  >
                    <h3 className="text-xl font-bold mb-3 flex items-center text-red-400">
                      <AlertCircle className="mr-2" size={24} />
                      {issue.problem}
                    </h3>
                    <div className="space-y-2">
                      {issue.solutions.map((solution, idx) => (
                        <div key={idx} className="flex items-start text-gray-300">
                          <ChevronRight className="text-primary mr-2 flex-shrink-0 mt-1" size={16} />
                          <span>{solution}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}

                <div className="card bg-primary/10 border-primary/30">
                  <h3 className="font-bold mb-2 text-primary">Still Having Issues?</h3>
                  <p className="text-gray-300 mb-4">
                    If you've tried these solutions and still experiencing problems, our support team is here to help!
                  </p>
                  <button className="btn-primary">
                    Contact Support
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Documentation;