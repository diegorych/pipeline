
import { format } from 'date-fns';

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  tags: string[];
  published: boolean;
  content: string;
  featured_image?: string;
}

export interface Author {
  name: string;
  bio: string;
  email?: string;
  avatar?: string;
}

// For now, we'll use static data. In a real implementation, 
// you'd fetch these from the markdown files
export const getBlogPosts = async (): Promise<BlogPost[]> => {
  return [
    {
      slug: "ai-workflow-audit-guide",
      title: "The Complete Guide to AI Workflow Audits",
      date: "2024-01-15",
      author: "Dan",
      excerpt: "Learn how to conduct a comprehensive AI workflow audit to identify opportunities for automation and efficiency gains in your business.",
      tags: ["AI", "Workflow", "Audit", "Strategy"],
      published: true,
      content: `# The Complete Guide to AI Workflow Audits

In today's rapidly evolving business landscape, AI isn't just a buzzword—it's a necessity for staying competitive. But before you can implement AI solutions effectively, you need to understand where AI can make the biggest impact in your organization.

## What is an AI Workflow Audit?

An AI workflow audit is a systematic examination of your current business processes to identify opportunities where artificial intelligence can:

- Reduce manual work
- Improve accuracy
- Increase speed
- Cut costs
- Enhance decision-making

## The 4-Step Audit Process

### 1. Process Mapping
Document every step of your key workflows, from customer acquisition to order fulfillment.

### 2. Pain Point Identification
Look for bottlenecks, repetitive tasks, and error-prone processes.

### 3. AI Opportunity Assessment
Evaluate which processes could benefit from automation, prediction, or optimization.

### 4. ROI Prioritization
Rank opportunities by impact and implementation difficulty.

## Common AI Implementation Areas

- **Customer Service**: Chatbots and automated responses
- **Data Entry**: Document processing and form automation
- **Analysis**: Predictive analytics and reporting
- **Content**: Automated content generation and optimization

## Getting Started

Ready to conduct your own AI workflow audit? Start by listing your top 5 most time-consuming processes and asking: "Could AI do this faster, cheaper, or better?"

The answer might surprise you.`,
      featured_image: "/lovable-uploads/a0b31460-4d91-48c3-a9da-ff37d92939cf.png"
    },
    {
      slug: "ai-strategy-mistakes",
      title: "5 Common AI Strategy Mistakes (And How to Avoid Them)",
      date: "2024-01-10",
      author: "Dan",
      excerpt: "Avoid these critical mistakes when developing your AI implementation strategy. Learn from real-world examples and expert insights.",
      tags: ["AI", "Strategy", "Implementation", "Mistakes"],
      published: true,
      content: `# 5 Common AI Strategy Mistakes (And How to Avoid Them)

After working with dozens of companies on their AI transformation journeys, I've seen the same mistakes repeated time and again. Here are the top 5 pitfalls and how to avoid them.

## Mistake 1: Starting with Technology Instead of Problems

**The Problem**: Many companies get excited about the latest AI tools and try to find ways to use them, rather than identifying business problems that need solving.

**The Solution**: Always start with your biggest pain points. What processes are slowing you down? Where are you losing money? Let the problems guide your technology choices.

## Mistake 2: Underestimating Change Management

**The Problem**: Implementing AI without preparing your team leads to resistance and poor adoption.

**The Solution**: Involve your team in the process. Communicate benefits clearly and provide comprehensive training. Make people partners in the transformation, not victims of it.

## Mistake 3: Trying to Automate Everything at Once

**The Problem**: Attempting massive automation projects often leads to delays, cost overruns, and failed implementations.

**The Solution**: Start small with high-impact, low-complexity wins. Build momentum and expertise before tackling larger challenges.

## Mistake 4: Ignoring Data Quality

**The Problem**: AI is only as good as the data it's trained on. Poor data quality leads to poor results.

**The Solution**: Audit and clean your data before implementation. Establish data governance practices to maintain quality over time.

## Mistake 5: Not Measuring ROI

**The Problem**: Without clear metrics, it's impossible to know if your AI investments are paying off.

**The Solution**: Define success metrics upfront. Track time saved, errors reduced, and revenue increased. Make data-driven decisions about scaling.

## The Path Forward

Successful AI implementation isn't about having the fanciest technology—it's about solving real problems with the right approach. Take time to plan, involve your team, and measure your progress.

Your future self will thank you.`,
      featured_image: "/lovable-uploads/2ea829b5-dd75-4f02-8849-c2f2093c7c45.png"
    }
  ];
};

export const getBlogPost = async (slug: string): Promise<BlogPost | null> => {
  const posts = await getBlogPosts();
  return posts.find(post => post.slug === slug) || null;
};

export const formatDate = (dateString: string): string => {
  return format(new Date(dateString), 'MMMM d, yyyy');
};
