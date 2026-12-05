import { ArrowRight, Users, TrendingUp, Settings, BookOpen, MessageSquare, Code } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Reveal } from '../components/ui/Reveal';
import { RoiCalculator } from '../components/ui/RoiCalculator';
import { siteData } from '../data/site-data';

export function Solutions() {
  const solutions = [
    {
      category: 'Customer Experience',
      icon: Users,
      solutions: [
        {
          title: 'AI Customer Support',
          description: 'Intelligent support systems that handle customer inquiries 24/7.',
          approach: 'Natural language processing, knowledge base integration, and escalation workflows.',
          outcome: 'Faster response times, consistent service quality, and reduced support costs.',
        },
      ],
    },
    {
      category: 'Sales Automation',
      icon: TrendingUp,
      solutions: [
        {
          title: 'AI Sales Automation',
          description: 'Automate lead qualification, follow-ups, and sales processes.',
          approach: 'Lead scoring, automated outreach, and predictive analytics.',
          outcome: 'More qualified leads, faster conversion cycles, and improved sales efficiency.',
        },
        {
          title: 'AI Recommendation Systems',
          description: 'Personalized product and service recommendations.',
          approach: 'Collaborative filtering, content analysis, and user behavior modeling.',
          outcome: 'Higher conversion rates, increased average order value, and better customer retention.',
        },
      ],
    },
    {
      category: 'Business Operations',
      icon: Settings,
      solutions: [
        {
          title: 'AI Workflow Automation',
          description: 'Streamline business processes with intelligent automation.',
          approach: 'Process mapping, trigger-based automation, and system integration.',
          outcome: 'Reduced manual work, fewer errors, and faster process completion.',
        },
        {
          title: 'AI Analytics',
          description: 'Advanced analytics and insights from business data.',
          approach: 'Data processing, pattern recognition, and predictive modeling.',
          outcome: 'Better decision-making, identified opportunities, and improved forecasting.',
        },
      ],
    },
    {
      category: 'Knowledge Management',
      icon: BookOpen,
      solutions: [
        {
          title: 'AI Knowledge Assistant',
          description: 'Intelligent systems that organize and retrieve knowledge.',
          approach: 'Document processing, semantic search, and knowledge graph construction.',
          outcome: 'Faster information retrieval, better knowledge sharing, and improved decision support.',
        },
        {
          title: 'AI Document Processing',
          description: 'Automate document analysis and data extraction.',
          approach: 'OCR, natural language processing, and structured data extraction.',
          outcome: 'Reduced manual data entry, faster processing, and improved accuracy.',
        },
      ],
    },
    {
      category: 'Communication Automation',
      icon: MessageSquare,
      solutions: [
        {
          title: 'AI Chatbots',
          description: 'Conversational interfaces for customer and employee interactions.',
          approach: 'Intent recognition, context management, and multi-channel deployment.',
          outcome: 'Instant responses, 24/7 availability, and consistent communication.',
        },
        {
          title: 'AI Research Assistants',
          description: 'AI-powered tools for research and information gathering.',
          approach: 'Web scraping, information synthesis, and automated summarization.',
          outcome: 'Faster research, comprehensive analysis, and time savings.',
        },
      ],
    },
    {
      category: 'Custom AI Products',
      icon: Code,
      solutions: [
        {
          title: 'AI SaaS Products',
          description: 'Complete AI-powered software products for specific markets.',
          approach: 'Product design, AI integration, and scalable architecture.',
          outcome: 'New revenue streams, competitive differentiation, and market expansion.',
        },
        {
          title: 'Custom AI Applications',
          description: 'Tailored AI applications for unique business needs.',
          approach: 'Requirements analysis, custom development, and iterative refinement.',
          outcome: 'Solutions that fit specific workflows and address unique challenges.',
        },
      ],
    },
  ];

  return (
    <div className="w-full overflow-x-hidden">
      {/* HERO */}
      <section className="relative pt-36 pb-20 md:pt-44 md:pb-24 bg-pryonx-dark-bg">
        <div className="container-custom">
          <Reveal className="max-w-3xl">
            <p className="text-pryonx-cyan font-mono text-xs uppercase tracking-widest mb-4">
              Solutions
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-5 font-space-grotesk tracking-tight">
              AI solutions organized by business problem.
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mb-8">
              Browse by what you're trying to fix — support, sales, operations,
              knowledge, communication — or describe your own problem.
            </p>
            <Button href={siteData.googleFormUrl} size="lg">
              Discuss Your Solution
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Reveal>
        </div>
      </section>

      {/* INTERACTIVE ROI CALCULATOR SECTION */}
      <section className="section-pad bg-pryonx-dark-bg border-b border-white/10">
        <div className="container-custom">
          <RoiCalculator />
        </div>
      </section>



      {/* SOLUTIONS BY CATEGORY */}
      {solutions.map((category, categoryIndex) => (
        <section
          key={category.category}
          className={`section-pad ${categoryIndex % 2 === 0 ? 'bg-pryonx-surface' : 'bg-pryonx-dark-bg'}`}
        >
          <div className="container-custom">
            <Reveal className="flex items-center mb-12">
              <div className="w-14 h-14 bg-pryonx-cyan rounded-xl flex items-center justify-center mr-4">
                <category.icon className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                {category.category}
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {category.solutions.map((solution, solutionIndex) => (
                <Reveal key={solution.title} delay={solutionIndex * 0.08} className="h-full">
                  <Card className="h-full">
                    <h3 className="text-xl font-bold text-white mb-3">{solution.title}</h3>
                    <p className="text-gray-400 mb-4">{solution.description}</p>

                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-semibold text-pryonx-cyan mb-2">AI Approach</h4>
                        <p className="text-gray-400 text-sm">{solution.approach}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-pryonx-cyan mb-2">Expected Outcome</h4>
                        <p className="text-gray-400 text-sm">{solution.outcome}</p>
                      </div>
                    </div>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="section-pad bg-pryonx-surface border-t border-white/10">
        <div className="container-custom text-center">
          <Reveal className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Don't see your problem listed?
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Every engagement starts with your specific challenge, not a template.
            </p>
            <Button href={siteData.googleFormUrl} size="lg">
              Start Your AI Project
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
