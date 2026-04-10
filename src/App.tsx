/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  TrendingUp, 
  ShieldCheck, 
  Handshake, 
  Coins, 
  ArrowRight, 
  ChevronLeft, 
  Loader2, 
  Download,
  Building2,
  BarChart3,
  PieChart,
  Wallet,
  CheckCircle2,
  AlertCircle,
  Star,
  MessageSquare
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { BusinessData, Dossier } from "./types";
import { generateDossier } from "./services/gemini";

type Step = "welcome" | "input" | "processing" | "dossier";

export default function App() {
  const [step, setStep] = useState<Step>("welcome");
  const [data, setData] = useState<BusinessData>({
    industry: "",
    revenue: "",
    profitMargin: "",
    debtToIncome: "",
  });
  const [dossier, setDossier] = useState<Dossier | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [feedbackRating, setFeedbackRating] = useState<number>(0);
  const [feedbackComment, setFeedbackComment] = useState<string>("");
  const [feedbackSubmitted, setFeedbackSubmitted] = useState<boolean>(false);

  const handleStart = () => setStep("input");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep("processing");
    setError(null);
    setFeedbackSubmitted(false);
    setFeedbackRating(0);
    setFeedbackComment("");
    try {
      const result = await generateDossier(data);
      setDossier(result);
      setStep("dossier");
    } catch (err) {
      console.error(err);
      setError("Failed to generate dossier. Please try again.");
      setStep("input");
    }
  };

  const reset = () => {
    setStep("welcome");
    setDossier(null);
    setError(null);
    setFeedbackSubmitted(false);
    setFeedbackRating(0);
    setFeedbackComment("");
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, we would send this to a backend
    setFeedbackSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900 fintech-grid">
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-indigo-600 text-white font-bold">
              LR
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">LoanReady</span>
          </div>
          <nav className="hidden md:flex gap-6">
            <Button variant="ghost" size="sm" className="text-slate-600">Methodology</Button>
            <Button variant="ghost" size="sm" className="text-slate-600">Risk Models</Button>
            <Button variant="outline" size="sm">Contact Analyst</Button>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 sm:px-6 lg:px-8 max-w-5xl">
        <AnimatePresence mode="wait">
          {step === "welcome" && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col items-center text-center space-y-8"
            >
              <div className="space-y-4">
                <Badge variant="secondary" className="px-3 py-1 text-indigo-700 bg-indigo-50 border-indigo-100">
                  Fintech Intelligence v3.1
                </Badge>
                <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl text-slate-900">
                  Secure Your Loan at the <br />
                  <span className="text-indigo-600">Lowest Market Rate.</span>
                </h1>
                <p className="mx-auto max-w-2xl text-lg text-slate-600 leading-relaxed">
                  Act like a pro. Our AI-driven Credit Analyst builds a comprehensive 
                  <span className="font-semibold text-slate-900"> Loan Readiness Dossier</span> tailored to your industry, 
                  optimizing your financial profile for lender approval.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
                {[
                  { icon: TrendingUp, title: "Financial Optimization", desc: "Restructure metrics to maximize DSCR." },
                  { icon: ShieldCheck, title: "Risk Mitigation", desc: "AI-recognized data-driven counters." },
                  { icon: Handshake, title: "Negotiation Strategy", desc: "Tiered pricing scripts for better rates." },
                ].map((item, i) => (
                  <Card key={i} className="border-none shadow-sm bg-white/50 backdrop-blur-sm">
                    <CardHeader className="pb-2">
                      <item.icon className="h-6 w-6 text-indigo-600 mb-2" />
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-slate-500">{item.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Button size="lg" onClick={handleStart} className="h-14 px-8 text-lg bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200">
                Build My Dossier <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          )}

          {step === "input" && (
            <motion.div
              key="input"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-2xl mx-auto"
            >
              <Card className="shadow-xl border-slate-200">
                <CardHeader>
                  <div className="flex items-center gap-2 text-indigo-600 mb-2">
                    <BarChart3 className="h-5 w-5" />
                    <span className="text-xs font-bold uppercase tracking-widest">Step 1: Data Acquisition</span>
                  </div>
                  <CardTitle className="text-2xl">Business Profile & Metrics</CardTitle>
                  <CardDescription>
                    Provide your core business data for our analyst to process.
                  </CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                  <CardContent className="space-y-6">
                    {error && (
                      <div className="p-3 rounded-md bg-red-50 border border-red-100 flex items-center gap-2 text-red-700 text-sm">
                        <AlertCircle className="h-4 w-4" />
                        {error}
                      </div>
                    )}
                    <div className="space-y-2">
                      <Label htmlFor="industry">Industry Sector</Label>
                      <div className="relative">
                        <Building2 className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                        <Input 
                          id="industry" 
                          placeholder="e.g. Specialty Coffee Roasting, SaaS, Construction" 
                          className="pl-10"
                          value={data.industry}
                          onChange={(e) => setData({...data, industry: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="revenue">Annual Revenue</Label>
                        <div className="relative">
                          <Wallet className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                          <Input 
                            id="revenue" 
                            placeholder="$500,000" 
                            className="pl-10"
                            value={data.revenue}
                            onChange={(e) => setData({...data, revenue: e.target.value})}
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="margin">Net Profit Margin (%)</Label>
                        <div className="relative">
                          <PieChart className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                          <Input 
                            id="margin" 
                            placeholder="15%" 
                            className="pl-10"
                            value={data.profitMargin}
                            onChange={(e) => setData({...data, profitMargin: e.target.value})}
                            required
                          />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dti">Debt-to-Income Ratio (DTI)</Label>
                      <div className="relative">
                        <TrendingUp className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                        <Input 
                          id="dti" 
                          placeholder="35%" 
                          className="pl-10"
                          value={data.debtToIncome}
                          onChange={(e) => setData({...data, debtToIncome: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between border-t bg-slate-50/50 p-6 rounded-b-lg">
                    <Button type="button" variant="ghost" onClick={() => setStep("welcome")}>
                      <ChevronLeft className="mr-2 h-4 w-4" /> Back
                    </Button>
                    <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700">
                      Analyze & Generate <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardFooter>
                </form>
              </Card>
            </motion.div>
          )}

          {step === "processing" && (
            <motion.div
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center space-y-8 py-20"
            >
              <div className="relative">
                <div className="absolute inset-0 animate-ping rounded-full bg-indigo-400 opacity-20"></div>
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                  <Loader2 className="h-12 w-12 animate-spin" />
                </div>
              </div>
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold text-slate-900">Analyzing Credit Profile...</h2>
                <p className="text-slate-500 animate-pulse">Running risk models and optimizing DSCR metrics for {data.industry}</p>
              </div>
              <div className="w-full max-w-md space-y-4">
                {[
                  "Restructuring financial metrics...",
                  "Identifying industry-specific risks...",
                  "Drafting negotiation scripts...",
                  "Sourcing alternative funding options..."
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-slate-400">
                    <div className="h-1.5 w-1.5 rounded-full bg-indigo-300"></div>
                    {text}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {step === "dossier" && dossier && (
            <motion.div
              key="dossier"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold tracking-tight text-slate-900">Loan Readiness Dossier</h1>
                  <p className="text-slate-500">Prepared for: {data.industry} | {new Date().toLocaleDateString()}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={reset}>New Analysis</Button>
                  <Button className="bg-indigo-600 hover:bg-indigo-700">
                    <Download className="mr-2 h-4 w-4" /> Export PDF
                  </Button>
                </div>
              </div>

              <Tabs defaultValue="optimization" className="w-full">
                <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto p-1 bg-slate-100">
                  <TabsTrigger value="optimization" className="py-3">
                    <TrendingUp className="mr-2 h-4 w-4" /> Optimization
                  </TabsTrigger>
                  <TabsTrigger value="risk" className="py-3">
                    <ShieldCheck className="mr-2 h-4 w-4" /> Risk
                  </TabsTrigger>
                  <TabsTrigger value="negotiation" className="py-3">
                    <Handshake className="mr-2 h-4 w-4" /> Negotiation
                  </TabsTrigger>
                  <TabsTrigger value="funding" className="py-3">
                    <Coins className="mr-2 h-4 w-4" /> Funding
                  </TabsTrigger>
                </TabsList>

                <div className="mt-6">
                  <TabsContent value="optimization">
                    <Card className="border-slate-200">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <TrendingUp className="h-5 w-5 text-indigo-600" />
                          Financial Optimization & DSCR Analysis
                        </CardTitle>
                        <CardDescription>Strategies to restructure data and improve lender interest rates.</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="p-4 rounded-lg bg-indigo-50/50 border border-indigo-100">
                          <h4 className="font-semibold text-indigo-900 mb-2">Analyst Summary</h4>
                          <p className="text-slate-700 text-sm leading-relaxed">{dossier.financialOptimization.analysis}</p>
                        </div>
                        <div className="space-y-4">
                          <h4 className="font-semibold text-slate-900">Restructuring Strategies</h4>
                          <div className="grid gap-4">
                            {dossier.financialOptimization.strategies.map((strategy, i) => (
                              <div key={i} className="flex gap-4 p-4 rounded-lg border bg-white shadow-sm">
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 font-bold text-xs">
                                  0{i + 1}
                                </div>
                                <p className="text-sm text-slate-600 leading-relaxed">{strategy}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="risk">
                    <Card className="border-slate-200">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <ShieldCheck className="h-5 w-5 text-indigo-600" />
                          Risk Mitigation & Data-Driven Counters
                        </CardTitle>
                        <CardDescription>Stabilizers recognized by AI risk models to lower risk premiums.</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid gap-6">
                          {dossier.riskMitigation.risks.map((item, i) => (
                            <div key={i} className="space-y-3">
                              <div className="flex items-center justify-between">
                                <h4 className="font-bold text-slate-900">{item.risk}</h4>
                                <Badge variant="outline" className="text-red-600 border-red-200 bg-red-50">High Perception Risk</Badge>
                              </div>
                              <div className="p-4 rounded-lg border-l-4 border-l-emerald-500 bg-emerald-50/30">
                                <div className="flex items-start gap-3">
                                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                                  <div>
                                    <p className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-1">AI Stabilizer Counter</p>
                                    <p className="text-sm text-slate-700 leading-relaxed">{item.counter}</p>
                                  </div>
                                </div>
                              </div>
                              {i < dossier.riskMitigation.risks.length - 1 && <Separator className="mt-6" />}
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="negotiation">
                    <Card className="border-slate-200">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Handshake className="h-5 w-5 text-indigo-600" />
                          Rate Negotiation & Tiered Pricing Script
                        </CardTitle>
                        <CardDescription>Strategic communication to trigger automatic rate reductions.</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="space-y-3">
                          <h4 className="font-semibold text-slate-900">The Negotiation Script</h4>
                          <ScrollArea className="h-[200px] w-full rounded-md border p-4 bg-slate-950 text-slate-200 font-mono text-sm leading-relaxed">
                            {dossier.rateNegotiation.script}
                          </ScrollArea>
                        </div>
                        <div className="space-y-4">
                          <h4 className="font-semibold text-slate-900">Performance Milestones for Rate Reduction</h4>
                          <div className="grid gap-3">
                            {dossier.rateNegotiation.milestones.map((milestone, i) => (
                              <div key={i} className="flex items-center gap-3 p-3 rounded-md border bg-slate-50">
                                <CheckCircle2 className="h-4 w-4 text-indigo-600" />
                                <span className="text-sm text-slate-600">{milestone}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="funding">
                    <Card className="border-slate-200">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Coins className="h-5 w-5 text-indigo-600" />
                          Alternative Funding & Impact Discounts
                        </CardTitle>
                        <CardDescription>Non-bank capital options with industry-specific advantages.</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid gap-6 md:grid-cols-3">
                          {dossier.alternativeFunding.options.map((option, i) => (
                            <Card key={i} className="border-slate-200 shadow-sm flex flex-col">
                              <CardHeader className="pb-2">
                                <CardTitle className="text-lg">{option.name}</CardTitle>
                                <Badge className="w-fit bg-indigo-50 text-indigo-700 border-indigo-100 hover:bg-indigo-50">{option.discountType}</Badge>
                              </CardHeader>
                              <CardContent className="flex-grow">
                                <p className="text-sm text-slate-500 leading-relaxed">{option.description}</p>
                              </CardContent>
                              <CardFooter className="pt-0">
                                <Button variant="link" className="p-0 h-auto text-indigo-600">Learn more <ArrowRight className="ml-1 h-3 w-3" /></Button>
                              </CardFooter>
                            </Card>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </div>
              </Tabs>

              <Separator className="my-12" />

              <div className="max-w-2xl mx-auto w-full">
                <Card className="border-indigo-100 bg-indigo-50/30">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-indigo-900">
                      <MessageSquare className="h-5 w-5" />
                      Dossier Feedback
                    </CardTitle>
                    <CardDescription>How helpful was this generation for your business needs?</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <AnimatePresence mode="wait">
                      {!feedbackSubmitted ? (
                        <motion.form 
                          key="feedback-form"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          onSubmit={handleFeedbackSubmit} 
                          className="space-y-6"
                        >
                          <div className="space-y-3">
                            <Label className="text-slate-700">Rating</Label>
                            <div className="flex gap-2">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                  key={star}
                                  type="button"
                                  onClick={() => setFeedbackRating(star)}
                                  className="focus:outline-none transition-transform hover:scale-110"
                                >
                                  <Star 
                                    className={`h-8 w-8 ${
                                      feedbackRating >= star 
                                        ? "fill-amber-400 text-amber-400" 
                                        : "text-slate-300"
                                    }`} 
                                  />
                                </button>
                              ))}
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="comment" className="text-slate-700">Additional Comments (Optional)</Label>
                            <Textarea 
                              id="comment"
                              placeholder="Tell us what we can improve..."
                              value={feedbackComment}
                              onChange={(e) => setFeedbackComment(e.target.value)}
                              className="bg-white"
                            />
                          </div>
                          
                          <Button 
                            type="submit" 
                            disabled={feedbackRating === 0}
                            className="w-full bg-indigo-600 hover:bg-indigo-700"
                          >
                            Submit Feedback
                          </Button>
                        </motion.form>
                      ) : (
                        <motion.div 
                          key="feedback-success"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="flex flex-col items-center justify-center py-8 text-center space-y-4"
                        >
                          <div className="h-16 w-16 rounded-full bg-emerald-100 flex items-center justify-center">
                            <CheckCircle2 className="h-8 w-8 text-emerald-600" />
                          </div>
                          <div className="space-y-1">
                            <h4 className="text-xl font-bold text-slate-900">Thank You!</h4>
                            <p className="text-slate-500">Your feedback helps us refine our credit analysis models.</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="mt-auto border-t py-12 bg-white">
        <div className="container mx-auto px-4 text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-slate-200 text-slate-600 font-bold text-[10px]">
              LR
            </div>
            <span className="text-sm font-bold tracking-tight text-slate-900">LoanReady</span>
          </div>
          <p className="text-xs text-slate-400">
            &copy; {new Date().getFullYear()} LoanReady Fintech Intelligence. All rights reserved. <br />
            Educational purposes only. Consult with a certified financial advisor before making credit decisions.
          </p>
        </div>
      </footer>
    </div>
  );
}
