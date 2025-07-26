
import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles, 
  Upload, 
  Brain, 
  FileText, 
  TrendingUp, 
  Shield, 
  Zap, 
  CheckCircle, 
  ArrowRight,
  BarChart3,
  MessageSquare,
  Users,
  Globe,
  Mail,
  Phone
} from "lucide-react";

const FeatureCard = ({ icon: Icon, title, description, gradient }) => (
  <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 bg-white/80 backdrop-blur-sm group">
    <CardContent className="p-8 text-center">
      <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${gradient} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-500`}>
        <Icon className="w-8 h-8 text-white" />
      </div>
      <h3 className="text-xl font-bold text-slate-800 mb-4">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </CardContent>
  </Card>
);

const PricingCard = ({ title, price, period, features, isPopular, gradient }) => (
  <Card className={`border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 bg-white/80 backdrop-blur-sm relative ${isPopular ? 'ring-2 ring-teal-500' : ''}`}>
    {isPopular && (
      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
        <Badge className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-4 py-1 rounded-full shadow-lg">
          Most Popular
        </Badge>
      </div>
    )}
    <CardHeader className="text-center pb-6">
      <CardTitle className="text-2xl font-bold text-slate-800 mb-2">{title}</CardTitle>
      <div className="flex items-baseline justify-center gap-2">
        <span className="text-4xl font-bold text-slate-900">${price}</span>
        <span className="text-slate-600">/{period}</span>
      </div>
    </CardHeader>
    <CardContent className="space-y-6">
      <ul className="space-y-4">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
            <span className="text-slate-700">{feature}</span>
          </li>
        ))}
      </ul>
      <Link to={createPageUrl("Dashboard")}>
        <Button 
          className={`w-full py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 ${
            isPopular 
              ? 'bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white' 
              : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
          }`}
        >
          Get Started
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </Link>
    </CardContent>
  </Card>
);

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
      
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-xl border-b border-slate-200/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-2xl blur opacity-25 animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                  Artigen
                </h1>
                <p className="text-xs text-slate-500 font-medium">Financial Intelligence</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <a href="#features" className="text-slate-600 hover:text-slate-900 font-medium transition-colors">Features</a>
              <a href="#pricing" className="text-slate-600 hover:text-slate-900 font-medium transition-colors">Pricing</a>
              <a href="#about" className="text-slate-600 hover:text-slate-900 font-medium transition-colors">About</a>
              <a href="#contact" className="text-slate-600 hover:text-slate-900 font-medium transition-colors">Contact</a>
              <Link to={createPageUrl("Dashboard")}>
                <Button className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-semibold px-6 py-2 rounded-2xl shadow-lg">
                  Access Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <Badge className="bg-gradient-to-r from-teal-100 to-cyan-100 text-teal-700 border border-teal-200 px-4 py-2 rounded-full font-medium mb-6">
              🚀 AI-Powered Financial Analysis
            </Badge>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-slate-900 via-slate-800 to-teal-600 bg-clip-text text-transparent leading-tight mb-6">
              Financial Intelligence
              <br />
              <span className="bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">
                at Your Fingertips
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 leading-relaxed max-w-4xl mx-auto mb-12">
              Artigen automates credit analysis, processes financial documents instantly, and delivers actionable insights through advanced AI technology. Transform weeks of manual analysis into minutes of intelligent automation.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to={createPageUrl("Dashboard")}>
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-semibold px-12 py-4 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105 text-lg"
              >
                Access Dashboard
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Button 
              variant="outline" 
              size="lg"
              className="border-2 border-slate-300 hover:border-slate-400 text-slate-700 hover:bg-slate-50 font-semibold px-12 py-4 rounded-2xl text-lg"
            >
              Watch Demo
            </Button>
          </div>

          {/* Hero Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              { number: "10x", label: "Faster Analysis" },
              { number: "99%", label: "Accuracy Rate" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-slate-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-gradient-to-r from-slate-100/50 to-teal-50/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Powerful Features for Modern Finance</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Everything you need to automate credit analysis, manage deals, and make data-driven decisions with confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <FeatureCard
              icon={Upload}
              title="Smart Document Intelligence"
              description="Upload any file format and let our AI instantly extract and categorize financial data with unprecedented accuracy."
              gradient="from-blue-500 to-indigo-500"
            />
            <FeatureCard
              icon={Brain}
              title="AI-Powered Analysis"
              description="Advanced machine learning algorithms analyze financial statements, calculate ratios, and identify key risk factors automatically."
              gradient="from-purple-500 to-pink-500"
            />
            <FeatureCard
              icon={BarChart3}
              title="Interactive Analytics"
              description="Visualize performance trends, compare ratios, and track financial health with dynamic charts and dashboards."
              gradient="from-green-500 to-emerald-500"
            />
            <FeatureCard
              icon={MessageSquare}
              title="Contextual AI Assistant"
              description="Ask questions about your deals, get instant insights, and receive detailed explanations from our intelligent chatbot."
              gradient="from-orange-500 to-red-500"
            />
          </div>

          {/* Value Props */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {[
              { icon: FileText, title: "Upload Any Format", desc: "PDF, Excel, CSV, images - we handle it all" },
              { icon: Shield, title: "Validate & Auto-Fill", desc: "Missing data? Our AI fills gaps intelligently" },
              { icon: Zap, title: "Custom Templates", desc: "Tailor analysis to your specific requirements" },
              { icon: TrendingUp, title: "Generate Reports", desc: "Financial memos, research report, and contracts" }
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 shadow-lg flex-shrink-0">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 mb-2">{item.title}</h4>
                  <p className="text-slate-600 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Simple, Transparent Pricing</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Choose the plan that fits your needs. All plans include full access to our AI analysis engine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <PricingCard
              title="Starter"
              price="49"
              period="month"
              features={[
                "Up to 50 research reports/deals per month",
                "Basic AI document analysis",
                "Standard financial ratios",
                "Email support",
                "Dashboard analytics"
              ]}
            />
            <PricingCard
              title="Professional"
              price="199"
              period="month"
              isPopular={true}
              features={[
                "Unlimited research reports/deals",
                "Advanced AI analysis",
                "Custom templates",
                "AI assistant chatbot",
                "Priority support",
                "API access",
                "Team collaboration"
              ]}
            />
            <PricingCard
              title="Enterprise"
              price="999"
              period="month"
              features={[
                "Gen AI model trained on your own organization specific data",
                "White-label solutions",
                "Custom integrations",
                "Dedicated account manager",
                "On-premise deployment",
                "SLA guarantees"
              ]}
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gradient-to-r from-slate-100/50 to-teal-50/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">About Artigen</h2>
              <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
                <p>
                  Founded by a team of financial analysts and AI engineers with over 30 years of experience, Artigen was born from the frustration of spending countless hours on manual credit analysis tasks that could be automated.
                </p>
                <p>
                  We believe that financial professionals should focus on strategic decision-making, not data entry. Our platform combines cutting-edge artificial intelligence with deep financial expertise to deliver insights that were previously impossible to achieve at scale.
                </p>
                <p>
                  Trusted by financial advisors worldwide, Artigen is transforming how financial analysis gets done in the modern era.
                </p>
                <p>
                  Artigen AI is purpose-built on your organization's proprietary data, ensuring unmatched relevance while minimizing hallucinations. By staying within your trusted data ecosystem, it enhances data privacy, security, and regulatory compliance—giving you powerful insights without compromising control or confidentiality.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Users, number: "5+", label: "Active Users" },
                { icon: FileText, number: "50K+", label: "Financial Documents Analyzed" },
                { icon: BarChart3, number: "99.2%", label: "Accuracy Rate" },
                { icon: Globe, number: "2+", label: "Countries" }
              ].map((stat, index) => (
                <Card key={index} className="border-0 shadow-lg bg-white/80 backdrop-blur-sm text-center p-6">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 w-fit mx-auto mb-4">
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mb-2">{stat.number}</div>
                  <div className="text-slate-600 font-medium">{stat.label}</div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Get in Touch</h2>
          <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto">
            Ready to transform your financial analysis workflow? Contact our team to learn more or schedule a personalized demo.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm text-center p-8">
              <div className="p-4 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 w-fit mx-auto mb-4">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">Email Us</h3>
              <p className="text-slate-600">contactus@artigen.ai</p>
            </Card>
            
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm text-center p-8">
              <div className="p-4 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 w-fit mx-auto mb-4">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">Call Us</h3>
              <p className="text-slate-600">+1 (617) 639-5223</p>
            </Card>
            
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm text-center p-8">
              <div className="p-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 w-fit mx-auto mb-4">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">Live Chat</h3>
              <p className="text-slate-600">Available 24/7</p>
            </Card>
          </div>

          <Link to={createPageUrl("Dashboard")}>
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-semibold px-12 py-4 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105 text-lg"
            >
              Access Dashboard
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">Artigen</span>
              </div>
              <p className="text-slate-400">
                AI-powered financial intelligence platform transforming credit analysis worldwide.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
            <p>&copy; 2024 Artigen. All rights reserved. Empowering financial intelligence through AI.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
