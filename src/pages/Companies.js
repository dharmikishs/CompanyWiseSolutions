import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Building2, Users, Code, TrendingUp } from 'lucide-react';

const Companies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Fallback mock data in case backend is not running
  const mockCompanies = [
    {
      name: 'Amazon',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
      description: 'Amazon is an American multinational technology company focusing on e-commerce, cloud computing, digital streaming, and artificial intelligence.',
      problemCount: 150,
      difficulty: { easy: 45, medium: 75, hard: 30 },
      categories: ['Array', 'String', 'Linked List', 'Tree', 'Graph', 'Dynamic Programming']
    },
    {
      name: 'Google',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
      description: 'Google LLC is an American multinational technology company that specializes in Internet-related services and products.',
      problemCount: 200,
      difficulty: { easy: 60, medium: 100, hard: 40 },
      categories: ['Array', 'String', 'Tree', 'Graph', 'Dynamic Programming', 'System Design']
    },
    {
      name: 'Microsoft',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg',
      description: 'Microsoft Corporation is an American multinational technology corporation which produces computer software, consumer electronics, personal computers, and related services.',
      problemCount: 120,
      difficulty: { easy: 40, medium: 60, hard: 20 },
      categories: ['Array', 'String', 'Linked List', 'Tree', 'System Design']
    },
    {
      name: 'Apple',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
      description: 'Apple Inc. is an American multinational technology company that specializes in consumer electronics, computer software, and online services.',
      problemCount: 80,
      difficulty: { easy: 25, medium: 40, hard: 15 },
      categories: ['Array', 'String', 'Tree', 'System Design']
    },
    {
      name: 'Meta',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Facebook_Logo_%282019%29.svg',
      description: 'Meta Platforms, Inc., doing business as Meta and formerly named Facebook, Inc., is an American multinational technology conglomerate.',
      problemCount: 180,
      difficulty: { easy: 55, medium: 90, hard: 35 },
      categories: ['Array', 'String', 'Tree', 'Graph', 'Dynamic Programming']
    },
    {
      name: 'Netflix',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg',
      description: 'Netflix, Inc. is an American subscription streaming service and production company.',
      problemCount: 60,
      difficulty: { easy: 20, medium: 30, hard: 10 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'Uber',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/5/58/Uber_logo_2018.svg',
      description: 'Uber Technologies, Inc. is an American multinational ride-hailing company.',
      problemCount: 90,
      difficulty: { easy: 30, medium: 45, hard: 15 },
      categories: ['Array', 'String', 'Tree', 'Graph', 'System Design']
    },
    {
      name: 'Airbnb',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg',
      description: 'Airbnb, Inc. is an American company that operates an online marketplace for lodging.',
      problemCount: 70,
      difficulty: { easy: 25, medium: 35, hard: 10 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'LinkedIn',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png',
      description: 'LinkedIn is an American business and employment-oriented online service.',
      problemCount: 85,
      difficulty: { easy: 30, medium: 40, hard: 15 },
      categories: ['Array', 'String', 'Tree', 'Graph']
    },
    {
      name: 'Twitter',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Logo_of_Twitter.svg',
      description: 'Twitter is an American microblogging and social networking service.',
      problemCount: 75,
      difficulty: { easy: 25, medium: 35, hard: 15 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'Adobe',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Adobe_Systems_logo_and_wordmark.svg',
      description: 'Adobe Inc. is an American multinational computer software company.',
      problemCount: 65,
      difficulty: { easy: 20, medium: 35, hard: 10 },
      categories: ['Array', 'String', 'Tree']
    },
    {
      name: 'Salesforce',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg',
      description: 'Salesforce, Inc. is an American cloud-based software company.',
      problemCount: 55,
      difficulty: { easy: 20, medium: 25, hard: 10 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'Oracle',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg',
      description: 'Oracle Corporation is an American multinational computer technology corporation.',
      problemCount: 95,
      difficulty: { easy: 30, medium: 45, hard: 20 },
      categories: ['Array', 'String', 'Tree', 'Graph', 'System Design']
    },
    {
      name: 'IBM',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg',
      description: 'International Business Machines Corporation is an American multinational technology corporation.',
      problemCount: 110,
      difficulty: { easy: 35, medium: 50, hard: 25 },
      categories: ['Array', 'String', 'Tree', 'Graph', 'System Design']
    },
    {
      name: 'Intel',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7d/Intel_logo_%282020%2C_light_blue%29.svg',
      description: 'Intel Corporation is an American multinational corporation and technology company.',
      problemCount: 70,
      difficulty: { easy: 25, medium: 35, hard: 10 },
      categories: ['Array', 'String', 'Tree']
    },
    {
      name: 'Cisco',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg',
      description: 'Cisco Systems, Inc. is an American multinational technology conglomerate.',
      problemCount: 80,
      difficulty: { easy: 30, medium: 35, hard: 15 },
      categories: ['Array', 'String', 'Tree', 'Graph', 'System Design']
    },
    {
      name: 'VMware',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/VMware_logo.svg',
      description: 'VMware, Inc. is an American cloud computing and virtualization technology company.',
      problemCount: 45,
      difficulty: { easy: 15, medium: 20, hard: 10 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'Palantir',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/3/34/Palantir_Technologies_logo.svg',
      description: 'Palantir Technologies Inc. is an American software company that specializes in big data analytics.',
      problemCount: 60,
      difficulty: { easy: 20, medium: 30, hard: 10 },
      categories: ['Array', 'String', 'Tree', 'Graph']
    },
    {
      name: 'Stripe',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_logo%2C_revised_2016.svg',
      description: 'Stripe, Inc. is an American financial services and software as a service company.',
      problemCount: 50,
      difficulty: { easy: 20, medium: 25, hard: 5 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'Square',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/3/3c/Square%2C_Inc._logo.svg',
      description: 'Square, Inc. is an American financial services and digital payments company.',
      problemCount: 40,
      difficulty: { easy: 15, medium: 20, hard: 5 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'Dropbox',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Dropbox_Icon.svg',
      description: 'Dropbox, Inc. is an American file hosting service company.',
      problemCount: 55,
      difficulty: { easy: 20, medium: 25, hard: 10 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'Slack',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg',
      description: 'Slack Technologies, LLC is an American international software company.',
      problemCount: 45,
      difficulty: { easy: 15, medium: 25, hard: 5 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'Zoom',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/9/9e/Zoom_logo.svg',
      description: 'Zoom Video Communications, Inc. is an American communications technology company.',
      problemCount: 35,
      difficulty: { easy: 15, medium: 15, hard: 5 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'Spotify',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg',
      description: 'Spotify Technology S.A. is a Swedish audio streaming and media services provider.',
      problemCount: 65,
      difficulty: { easy: 25, medium: 30, hard: 10 },
      categories: ['Array', 'String', 'Tree', 'System Design']
    },
    {
      name: 'Snapchat',
      logo: 'https://upload.wikimedia.org/wikipedia/en/c/c4/Snapchat_logo.svg',
      description: 'Snap Inc. is an American camera and social media company.',
      problemCount: 50,
      difficulty: { easy: 20, medium: 25, hard: 5 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'Pinterest',
      logo: 'https://upload.wikimedia.org/wikipedia/en/0/08/Pinterest_logo_2017.svg',
      description: 'Pinterest, Inc. is an American image sharing and social media service.',
      problemCount: 40,
      difficulty: { easy: 15, medium: 20, hard: 5 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'Reddit',
      logo: 'https://upload.wikimedia.org/wikipedia/en/5/58/Reddit_logo_new.svg',
      description: 'Reddit is an American social news aggregation, web content rating, and discussion website.',
      problemCount: 55,
      difficulty: { easy: 20, medium: 25, hard: 10 },
      categories: ['Array', 'String', 'Tree', 'System Design']
    },
    {
      name: 'Discord',
      logo: 'https://upload.wikimedia.org/wikipedia/en/5/57/Discord_logo.svg',
      description: 'Discord is an American VoIP, instant messaging and digital distribution platform.',
      problemCount: 30,
      difficulty: { easy: 10, medium: 15, hard: 5 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'Twitch',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/2/26/Twitch_logo.svg',
      description: 'Twitch is an American video live streaming service.',
      problemCount: 35,
      difficulty: { easy: 15, medium: 15, hard: 5 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'GitHub',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg',
      description: 'GitHub, Inc. is an American multinational corporation that provides hosting for software development.',
      problemCount: 45,
      difficulty: { easy: 20, medium: 20, hard: 5 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'GitLab',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/1/18/GitLab_logo.svg',
      description: 'GitLab Inc. is an open-core company that provides GitLab, a DevOps platform.',
      problemCount: 30,
      difficulty: { easy: 10, medium: 15, hard: 5 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'Atlassian',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/8/8f/Atlassian_logo.svg',
      description: 'Atlassian Corporation Plc is an Australian software company that develops products for software developers.',
      problemCount: 50,
      difficulty: { easy: 20, medium: 25, hard: 5 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'Databricks',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Databricks_Logo_%28Blue%29.svg',
      description: 'Databricks is an American enterprise software company founded by the original creators of Apache Spark.',
      problemCount: 40,
      difficulty: { easy: 15, medium: 20, hard: 5 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'Snowflake',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/f/ff/Snowflake_Logo.svg',
      description: 'Snowflake Inc. is a cloud computing-based data cloud company.',
      problemCount: 35,
      difficulty: { easy: 15, medium: 15, hard: 5 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'MongoDB',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/MongoDB_Logo.svg',
      description: 'MongoDB Inc. is an American software company that develops and provides commercial support for MongoDB.',
      problemCount: 45,
      difficulty: { easy: 20, medium: 20, hard: 5 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'Redis',
      logo: 'https://upload.wikimedia.org/wikipedia/en/6/64/Logo-redis.svg',
      description: 'Redis is an in-memory data structure store, used as a database, cache, and message broker.',
      problemCount: 25,
      difficulty: { easy: 10, medium: 10, hard: 5 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'Elastic',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f4/Elastic_logo.svg',
      description: 'Elastic NV is a Dutch-American company that was founded in 2012 in Amsterdam.',
      problemCount: 30,
      difficulty: { easy: 15, medium: 10, hard: 5 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'Confluent',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Confluent_logo.svg',
      description: 'Confluent, Inc. is an American data streaming platform company.',
      problemCount: 25,
      difficulty: { easy: 10, medium: 10, hard: 5 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'HashiCorp',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/HashiCorp_Logo.svg',
      description: 'HashiCorp is an American software company with headquarters in San Francisco.',
      problemCount: 20,
      difficulty: { easy: 10, medium: 5, hard: 5 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'Docker',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Docker_%28container_engine%29_logo.svg',
      description: 'Docker, Inc. is an American technology company that develops software for operating-system-level virtualization.',
      problemCount: 30,
      difficulty: { easy: 15, medium: 10, hard: 5 },
      categories: ['Array', 'String', 'System Design']
    },
    {
      name: 'Kubernetes',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/3/39/Kubernetes_logo_without_workmark.svg',
      description: 'Kubernetes is an open-source container orchestration platform.',
      problemCount: 25,
      difficulty: { easy: 10, medium: 10, hard: 5 },
      categories: ['Array', 'String', 'System Design']
    }
  ];

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const response = await api.get('/companies');
      setCompanies(response.data);
    } catch (error) {
      console.log('Backend not available, using mock data');
      setCompanies(mockCompanies);
    } finally {
      setLoading(false);
    }
  };

  const filteredCompanies = companies.filter(company =>
    company.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Company-wise Problems
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Practice problems specifically curated for top tech companies. 
            Master the coding challenges that these companies frequently ask in their interviews.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="max-w-md mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search companies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Building2 className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Companies</p>
                <p className="text-2xl font-bold text-gray-900">{companies.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Code className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Problems</p>
                <p className="text-2xl font-bold text-gray-900">
                  {companies.reduce((sum, company) => sum + company.problemCount, 0)}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Users className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Students</p>
                <p className="text-2xl font-bold text-gray-900">1,000+</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Success Rate</p>
                <p className="text-2xl font-bold text-gray-900">95%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Companies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCompanies.map((company) => (
            <Link
              key={company.name}
              to={`/companies/${encodeURIComponent(company.name)}`}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
            >
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mr-4">
                    <img
                      src={company.logo}
                      alt={company.name}
                      className="w-8 h-8 object-contain"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                      }}
                    />
                    <Building2 className="w-8 h-8 text-gray-400 hidden" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {company.name}
                    </h3>
                    <p className="text-sm text-gray-500">{company.description}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Total Problems:</span>
                    <span className="font-semibold text-gray-900">{company.problemCount}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Easy:</span>
                    <span className="text-green-600 font-medium">{company.difficulty.easy}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Medium:</span>
                    <span className="text-yellow-600 font-medium">{company.difficulty.medium}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Hard:</span>
                    <span className="text-red-600 font-medium">{company.difficulty.hard}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex flex-wrap gap-2">
                    {company.categories.slice(0, 3).map((category) => (
                      <span
                        key={category}
                        className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                      >
                        {category}
                      </span>
                    ))}
                    {company.categories.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                        +{company.categories.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm text-gray-500">Recent Problems:</span>
                  <span className="text-sm text-blue-600 font-medium">View All →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredCompanies.length === 0 && (
          <div className="text-center py-12">
            <Building2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No companies found</h3>
            <p className="text-gray-500">Try adjusting your search terms.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Companies; 