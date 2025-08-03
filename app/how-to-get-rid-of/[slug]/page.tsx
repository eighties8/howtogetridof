import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { slugList } from '@/lib/slugList';
import { CheckCircle, Star, Share2, Clock, DollarSign, AlertTriangle, Award } from 'lucide-react';

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return slugList.map((slug) => ({
    slug: slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const slug = params.slug;
  
  if (!slugList.includes(slug)) {
    return {
      title: 'Page Not Found',
    };
  }

  const keyword = slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  const title = `How to Get Rid of ${keyword} – Fast, Natural & Proven Methods`;
  const description = `Discover how to get rid of ${slug.replace(/-/g, ' ')} with expert-backed, effective techniques. Eliminate the problem quickly and naturally.`;

  return {
    title,
    description,
    keywords: `how to get rid of ${slug.replace(/-/g, ' ')}, ${slug.replace(/-/g, ' ')} removal, ${slug.replace(/-/g, ' ')} treatment, ${slug.replace(/-/g, ' ')} elimination`,
    openGraph: {
      title,
      description,
      url: `https://howtogetridof.org/how-to-get-rid-of-${slug}.html`,
      type: 'article',
      images: [
        {
          url: `https://howtogetridof.org/images/${slug}.jpg`,
          width: 1200,
          height: 630,
          alt: `How to Get Rid of ${keyword}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`https://howtogetridof.org/images/${slug}.jpg`],
    },
    alternates: {
      canonical: `https://howtogetridof.org/how-to-get-rid-of-${slug}.html`,
    },
  };
}

// Content generation function
function generateContent(slug: string) {
  const keyword = slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  const keywordLower = slug.replace(/-/g, ' ');
  
  const content = {
    intro: `Are you struggling with ${keywordLower} and looking for effective solutions? You're not alone! Many people face this common problem and need reliable, proven methods to eliminate it. In this comprehensive guide, we'll share expert-backed techniques that actually work.`,
    
    causes: [
      `Poor hygiene or cleaning habits`,
      `Environmental factors and conditions`,
      `Lack of proper prevention measures`,
      `Seasonal changes and weather`,
      `Structural issues in your home or environment`
    ],
    
    solutions: [
      {
        title: 'Natural Remedies',
        description: `Use household items and natural substances to eliminate ${keywordLower} without harsh chemicals.`,
        steps: [
          'Identify the source of the problem',
          'Apply natural repellents or solutions',
          'Maintain consistent treatment',
          'Monitor for improvement'
        ]
      },
      {
        title: 'Professional Products',
        description: `Invest in proven commercial solutions for more stubborn cases.`,
        steps: [
          'Research the best products for your situation',
          'Follow manufacturer instructions carefully',
          'Apply treatments systematically',
          'Repeat as needed for complete elimination'
        ]
      },
      {
        title: 'Prevention Methods',
        description: `Stop the problem before it starts with proactive measures.`,
        steps: [
          'Implement regular maintenance routines',
          'Address underlying causes',
          'Create barriers and deterrents',
          'Monitor for early warning signs'
        ]
      },
      {
        title: 'Environmental Changes',
        description: `Modify your surroundings to make them less hospitable to the problem.`,
        steps: [
          'Adjust temperature and humidity levels',
          'Improve ventilation and air circulation',
          'Remove food sources and attractants',
          'Seal entry points and gaps'
        ]
      },
      {
        title: 'Professional Help',
        description: `When DIY methods aren't enough, seek expert assistance.`,
        steps: [
          'Research qualified professionals in your area',
          'Get multiple quotes and recommendations',
          'Choose a reputable service provider',
          'Follow up with maintenance plans'
        ]
      }
    ],
    
    editorsPick: {
      title: 'Editor\'s Pick: Natural Solution',
      description: `Our top recommendation combines effectiveness with safety, making it perfect for most situations.`,
      method: 'This natural approach uses common household items and is safe for families with children and pets.',
      benefits: [
        'Safe and non-toxic',
        'Cost-effective solution',
        'Easy to implement',
        'Long-lasting results'
      ]
    },
    
    faqs: [
      {
        question: `How long does it take to get rid of ${keywordLower}?`,
        answer: `Most cases can be resolved within 1-2 weeks with consistent treatment, though severe infestations may take longer.`
      },
      {
        question: `Are natural methods as effective as chemical treatments?`,
        answer: `Natural methods work well for prevention and mild cases, but severe problems may require professional products or services.`
      },
      {
        question: `How can I prevent ${keywordLower} from returning?`,
        answer: `Regular maintenance, proper hygiene, and addressing underlying causes are key to preventing recurrence.`
      },
      {
        question: `When should I call a professional?`,
        answer: `Consider professional help if DIY methods fail after 2-3 weeks, or if the problem is severe or widespread.`
      },
      {
        question: `What are the most common mistakes people make?`,
        answer: `Inconsistent treatment, not addressing root causes, and using the wrong products for the specific situation.`
      }
    ],
    
    relatedTopics: [
      { slug: 'ants', title: 'Ants' },
      { slug: 'cockroaches', title: 'Cockroaches' },
      { slug: 'mold', title: 'Mold' }
    ]
  };
  
  return content;
}

export default function ProblemPage({ params }: PageProps) {
  const { slug } = params;
  
  if (!slugList.includes(slug)) {
    notFound();
  }

  const keyword = slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  const content = generateContent(slug);

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": `How to Get Rid of ${keyword}`,
    "description": content.intro,
    "image": `https://howtogetridof.org/images/${slug}.jpg`,
    "totalTime": "P1W",
    "estimatedCost": {
      "@type": "MonetaryAmount",
      "currency": "USD",
      "value": "50"
    },
    "step": content.solutions.flatMap(solution => 
      solution.steps.map((step, index) => ({
        "@type": "HowToStep",
        "name": `${solution.title} - Step ${index + 1}`,
        "text": step,
        "position": index + 1
      }))
    ),
    "mainEntity": {
      "@type": "FAQPage",
      "mainEntity": content.faqs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                How to Get Rid of {keyword}
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                {content.intro}
              </p>
              
              {/* Quick Info Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <Clock className="h-6 w-6 text-primary-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Time to Solve</p>
                  <p className="font-semibold">1-2 weeks</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <DollarSign className="h-6 w-6 text-primary-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Cost</p>
                  <p className="font-semibold">Low-Medium</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <AlertTriangle className="h-6 w-6 text-primary-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Difficulty</p>
                  <p className="font-semibold">Easy-Medium</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <Star className="h-6 w-6 text-primary-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Success Rate</p>
                  <p className="font-semibold">95%+</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Top Causes Section */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Top Causes of {keyword}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {content.causes.map((cause, index) => (
                <div key={index} className="flex items-start">
                  <div className="bg-red-100 text-red-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">
                    {index + 1}
                  </div>
                  <p className="text-gray-700">{cause}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Solutions Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              5 Proven Solutions
            </h2>
            
            <div className="space-y-8">
              {content.solutions.map((solution, index) => (
                <div key={index} className="card">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                    {solution.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {solution.description}
                  </p>
                  
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Steps:</h4>
                    <ol className="space-y-3">
                      {solution.steps.map((step, stepIndex) => (
                        <li key={stepIndex} className="flex items-start">
                          <span className="bg-primary-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">
                            {stepIndex + 1}
                          </span>
                          <span className="text-gray-700">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Editor's Pick Section */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="card border-2 border-yellow-200 bg-yellow-50">
              <div className="flex items-center mb-6">
                <Award className="h-8 w-8 text-yellow-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">
                  Editor's Pick
                </h2>
              </div>
              
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                {content.editorsPick.title}
              </h3>
              <p className="text-gray-600 mb-6">
                {content.editorsPick.description}
              </p>
              
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Why This Works:</h4>
                <ul className="space-y-2">
                  {content.editorsPick.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-white rounded-lg p-6 border border-yellow-200">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Best Product to Solve This</h4>
                <p className="text-gray-600 mb-4">
                  For the most effective results, we recommend using proven products specifically designed for this problem.
                </p>
                <button className="btn-primary">
                  View Recommended Products
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Frequently Asked Questions
            </h2>
            
            <div className="space-y-6">
              {content.faqs.map((faq, faqIndex) => (
                <div key={faqIndex} className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-gray-700">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Topics */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Related Topics
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              {content.relatedTopics.map((topic, index) => (
                <a
                  key={index}
                  href={`/how-to-get-rid-of/${topic.slug}`}
                  className="card hover:scale-105 transition-transform duration-200"
                >
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    How to Get Rid of {topic.title}
                  </h3>
                  <p className="text-gray-600">
                    Learn effective methods to eliminate {topic.title.toLowerCase()} from your home and life.
                  </p>
                  <div className="mt-4 text-primary-600 font-semibold">
                    Read More →
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Social Sharing */}
        <section className="py-8 bg-gray-50 border-t border-gray-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center space-x-4">
              <span className="text-gray-600">Share this solution:</span>
              <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                <Share2 className="h-4 w-4" />
                <span>Share</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
} 