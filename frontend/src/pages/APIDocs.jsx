import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Copy, Check, ChevronRight, Terminal, Database, Shield, Zap, Globe, Key, FileText, AlertCircle } from 'lucide-react';

const APIDocs = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [copiedEndpoint, setCopiedEndpoint] = useState(null);

  const sections = [
    { id: 'overview', title: 'Overview', icon: Globe },
    { id: 'authentication', title: 'Authentication', icon: Key },
    { id: 'endpoints', title: 'API Endpoints', icon: Terminal },
    { id: 'examples', title: 'Code Examples', icon: Code },
    { id: 'errors', title: 'Error Handling', icon: AlertCircle },
  ];

  const baseUrl = 'https://api.fxautobots.com/v1';

  const endpoints = [
    {
      method: 'GET',
      path: '/bots',
      description: 'Retrieve all available trading bots',
      response: {
        bots: [
          {
            id: 'bot_123',
            name: 'TrendPulse EA',
            strategy: 'Trend Following',
            price: 299,
            currency: 'USD',
            winRate: 78,
            rating: 4.8,
            description: 'Advanced trend-following expert advisor'
          }
        ],
        total: 1,
        page: 1
      }
    },
    {
      method: 'GET',
      path: '/bots/{id}',
      description: 'Retrieve specific bot details',
      response: {
        id: 'bot_123',
        name: 'TrendPulse EA',
        strategy: 'Trend Following',
        description: 'Advanced trend-following expert advisor with dynamic risk management',
        features: ['Automated Trading', 'Risk Management', '24/7 Monitoring'],
        price: 299,
        currency: 'USD',
        winRate: 78,
        monthlyReturn: 12.5,
        maxDrawdown: 15,
        minDeposit: 500,
        timeframes: ['H1', 'H4', 'D1'],
        pairs: ['EUR/USD', 'GBP/USD', 'USD/JPY'],
        rating: 4.8,
        reviews: 245,
        createdAt: '2024-01-15T00:00:00Z'
      }
    },
    {
      method: 'POST',
      path: '/orders',
      description: 'Create a new bot purchase order',
      body: {
        botId: 'bot_123',
        userId: 'user_456',
        paymentMethod: 'credit_card',
        email: 'user@example.com'
      },
      response: {
        orderId: 'order_789',
        status: 'pending_payment',
        amount: 299,
        currency: 'USD',
        createdAt: '2024-02-10T14:30:00Z'
      }
    },
    {
      method: 'GET',
      path: '/orders/{id}',
      description: 'Retrieve order status and details',
      response: {
        orderId: 'order_789',
        status: 'completed',
        amount: 299,
        currency: 'USD',
        botDetails: {
          name: 'TrendPulse EA',
          downloadUrl: 'https://downloads.fxautobots.com/bots/trendpulse.ex5'
        },
        createdAt: '2024-02-10T14:30:00Z',
        completedAt: '2024-02-10T14:32:15Z'
      }
    },
    {
      method: 'POST',
      path: '/trials',
      description: 'Request a free trial for a bot',
      body: {
        botId: 'bot_123',
        email: 'user@example.com',
        name: 'John Doe'
      },
      response: {
        trialId: 'trial_101',
        status: 'activated',
        duration: 7,
        expiresAt: '2024-02-17T14:30:00Z',
        downloadUrl: 'https://downloads.fxautobots.com/trials/trendpulse_trial.ex5'
      }
    },
    {
      method: 'GET',
      path: '/users/{id}/bots',
      description: "Retrieve user's purchased bots",
      response: {
        userId: 'user_456',
        bots: [
          {
            id: 'bot_123',
            name: 'TrendPulse EA',
            purchaseDate: '2024-02-10T14:30:00Z',
            licenseKey: 'XXXX-XXXX-XXXX-XXXX',
            version: '1.2.3'
          }
        ]
      }
    }
  ];

  const codeExamples = [
    {
      language: 'javascript',
      title: 'Fetching All Bots',
      code: `const response = await fetch('${baseUrl}/bots', {
  method: 'GET',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  }
});

const data = await response.json();
console.log(data.bots);`
    },
    {
      language: 'python',
      title: 'Creating a Trial',
      code: `import requests

url = '${baseUrl}/trials'
headers = {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
}
data = {
    'botId': 'bot_123',
    'email': 'user@example.com',
    'name': 'John Doe'
}

response = requests.post(url, json=data, headers=headers)
result = response.json()
print(result)`
    },
    {
      language: 'curl',
      title: 'Getting Order Status',
      code: `curl -X GET '${baseUrl}/orders/order_789' \\
  -H 'Authorization: Bearer YOUR_API_KEY' \\
  -H 'Content-Type: application/json'`
    }
  ];

  const errorCodes = [
    {
      code: 400,
      name: 'Bad Request',
      description: 'Invalid request parameters or malformed JSON',
      example: {
        error: 'Invalid bot ID format',
        code: 'INVALID_BOT_ID'
      }
    },
    {
      code: 401,
      name: 'Unauthorized',
      description: 'Missing or invalid API key',
      example: {
        error: 'Invalid or missing API key',
        code: 'UNAUTHORIZED'
      }
    },
    {
      code: 403,
      name: 'Forbidden',
      description: 'API key lacks permission for this resource',
      example: {
        error: 'Insufficient permissions',
        code: 'FORBIDDEN'
      }
    },
    {
      code: 404,
      name: 'Not Found',
      description: 'Requested resource does not exist',
      example: {
        error: 'Bot not found',
        code: 'BOT_NOT_FOUND'
      }
    },
    {
      code: 429,
      name: 'Rate Limited',
      description: 'Too many requests, rate limit exceeded',
      example: {
        error: 'Rate limit exceeded. Try again later',
        code: 'RATE_LIMIT_EXCEEDED'
      }
    },
    {
      code: 500,
      name: 'Server Error',
      description: 'Internal server error',
      example: {
        error: 'Internal server error',
        code: 'INTERNAL_ERROR'
      }
    }
  ];

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedEndpoint(text);
    setTimeout(() => setCopiedEndpoint(null), 2000);
  };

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
            <span className="text-gradient">API Reference</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Complete API documentation for integrating FxAutoBots into your applications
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
            {/* Overview Section */}
            {activeSection === 'overview' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="card">
                  <h2 className="text-3xl font-bold mb-4">API Overview</h2>
                  <div className="space-y-4 text-gray-300">
                    <p>
                      The FxAutoBots API allows you to integrate our trading bot marketplace into your applications. 
                      Access bot information, manage orders, handle trials, and more.
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-4 my-6">
                      <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                        <h4 className="font-bold text-primary mb-2 flex items-center">
                          <Zap className="mr-2" size={20} />
                          RESTful API
                        </h4>
                        <p className="text-sm">Standard HTTP methods with JSON responses</p>
                      </div>
                      <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                        <h4 className="font-bold text-blue-400 mb-2 flex items-center">
                          <Shield className="mr-2" size={20} />
                          Secure Authentication
                        </h4>
                        <p className="text-sm">API key-based authentication with HTTPS</p>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">Base URL</h3>
                      <div className="flex items-center justify-between p-4 bg-dark-700 rounded-lg">
                        <code className="text-primary font-mono">{baseUrl}</code>
                        <button
                          onClick={() => copyToClipboard(baseUrl)}
                          className="p-2 hover:bg-dark-600 rounded transition-colors"
                        >
                          {copiedEndpoint === baseUrl ? <Check size={18} /> : <Copy size={18} />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">Rate Limits</h3>
                      <ul className="space-y-2 text-gray-400">
                        <li>• 100 requests per minute per API key</li>
                        <li>• 1000 requests per hour per API key</li>
                        <li>• Rate limit headers included in responses</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Authentication Section */}
            {activeSection === 'authentication' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="card">
                  <h2 className="text-3xl font-bold mb-4">Authentication</h2>
                  <div className="space-y-4 text-gray-300">
                    <p>
                      All API requests require authentication using an API key. Include your API key in the 
                      Authorization header as a Bearer token.
                    </p>

                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">Getting Your API Key</h3>
                      <ol className="list-decimal list-inside space-y-2 text-gray-400">
                        <li>Log in to your FxAutoBots account</li>
                        <li>Navigate to Settings → API Keys</li>
                        <li>Click "Generate New API Key"</li>
                        <li>Copy and securely store your API key</li>
                      </ol>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">Using Your API Key</h3>
                      <div className="p-4 bg-dark-700 rounded-lg">
                        <code className="text-primary text-sm">
                          Authorization: Bearer YOUR_API_KEY
                        </code>
                      </div>
                    </div>

                    <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                      <h4 className="font-bold text-red-400 mb-2 flex items-center">
                        <AlertCircle className="mr-2" size={20} />
                        Security Best Practices
                      </h4>
                      <ul className="text-sm space-y-1">
                        <li>• Never expose your API key in client-side code</li>
                        <li>• Use environment variables to store API keys</li>
                        <li>• Rotate API keys regularly</li>
                        <li>• Monitor API usage for suspicious activity</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Endpoints Section */}
            {activeSection === 'endpoints' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                {endpoints.map((endpoint, index) => (
                  <motion.div
                    key={endpoint.path}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="card"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center">
                        <span className={`px-3 py-1 rounded text-sm font-bold mr-3 ${
                          endpoint.method === 'GET' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'
                        }`}>
                          {endpoint.method}
                        </span>
                        <code className="text-primary font-mono">{endpoint.path}</code>
                      </div>
                      <button
                        onClick={() => copyToClipboard(`${baseUrl}${endpoint.path}`)}
                        className="p-2 hover:bg-dark-600 rounded transition-colors"
                      >
                        {copiedEndpoint === `${baseUrl}${endpoint.path}` ? <Check size={18} /> : <Copy size={18} />}
                      </button>
                    </div>

                    <p className="text-gray-400 mb-4">{endpoint.description}</p>

                    {endpoint.body && (
                      <div className="mb-4">
                        <h4 className="font-bold text-white mb-2">Request Body</h4>
                        <pre className="p-4 bg-dark-700 rounded-lg overflow-x-auto">
                          <code className="text-gray-300 text-sm">
                            {JSON.stringify(endpoint.body, null, 2)}
                          </code>
                        </pre>
                      </div>
                    )}

                    <div>
                      <h4 className="font-bold text-white mb-2">Response Example</h4>
                      <pre className="p-4 bg-dark-700 rounded-lg overflow-x-auto">
                        <code className="text-gray-300 text-sm">
                          {JSON.stringify(endpoint.response, null, 2)}
                        </code>
                      </pre>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {/* Examples Section */}
            {activeSection === 'examples' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="card">
                  <h2 className="text-3xl font-bold mb-4">Code Examples</h2>
                </div>

                {codeExamples.map((example, index) => (
                  <motion.div
                    key={example.language}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="card"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold">{example.title}</h3>
                      <span className="px-2 py-1 bg-dark-700 rounded text-sm font-mono">
                        {example.language.toUpperCase()}
                      </span>
                    </div>
                    <pre className="p-4 bg-dark-700 rounded-lg overflow-x-auto">
                      <code className="text-gray-300 text-sm font-mono">
                        {example.code}
                      </code>
                    </pre>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {/* Errors Section */}
            {activeSection === 'errors' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="card">
                  <h2 className="text-3xl font-bold mb-4">Error Handling</h2>
                  <p className="text-gray-400 mb-6">
                    The API uses standard HTTP status codes and includes detailed error messages in the response body.
                  </p>
                </div>

                {errorCodes.map((error, index) => (
                  <motion.div
                    key={error.code}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="card"
                  >
                    <div className="flex items-center mb-4">
                      <span className={`px-3 py-1 rounded text-lg font-bold mr-3 ${
                        error.code >= 500 ? 'bg-red-500/20 text-red-400' :
                        error.code >= 400 ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-green-500/20 text-green-400'
                      }`}>
                        {error.code}
                      </span>
                      <h3 className="text-xl font-bold">{error.name}</h3>
                    </div>

                    <p className="text-gray-400 mb-4">{error.description}</p>

                    <div>
                      <h4 className="font-bold text-white mb-2">Error Response Example</h4>
                      <pre className="p-4 bg-dark-700 rounded-lg overflow-x-auto">
                        <code className="text-gray-300 text-sm">
                          {JSON.stringify(error.example, null, 2)}
                        </code>
                      </pre>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default APIDocs;