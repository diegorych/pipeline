
import { PhoneCall } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const FAQ_ITEMS = [
  {
    question: "What's included in the monthly subscription?",
    answer: "Our monthly subscription includes dedicated development resources, UI/UX design, technical architecture, project management, and regular communication through bi-weekly sync calls. You'll have access to a full team working on your project, from design to deployment."
  },
  {
    question: "How long does it typically take to launch the first version of my software?",
    answer: "Typically, we can launch a first version (MVP) within 4-8 weeks, depending on the project's complexity. We follow an agile methodology, allowing us to deliver working software incrementally and gather feedback early in the process."
  },
  {
    question: "Can you work with non-technical founders?",
    answer: "Absolutely! Many of our clients are non-technical founders. We excel at translating business requirements into technical solutions and communicate in clear, non-technical terms to ensure everyone is aligned on the project goals and progress."
  },
  {
    question: "How do you ensure the software will meet my specific business needs?",
    answer: "We begin with a thorough discovery phase to understand your business goals, target users, and specific requirements. Throughout development, we maintain regular communication and provide frequent demos to ensure the solution aligns with your needs."
  },
  {
    question: "What's your approach to project management and communication?",
    answer: "We maintain transparent communication through bi-weekly sync calls, regular progress updates, and a shared project management tool. You'll have direct access to your development team and clear visibility into project progress."
  },
  {
    question: "Do I own the source code of the developed software?",
    answer: "Yes, you retain 100% ownership of all intellectual property, including the source code. Once development is complete, you have full rights to the codebase and can use it however you see fit."
  },
  {
    question: "How do you handle changes or pivots during the development process?",
    answer: "Our agile approach allows for flexibility in the development process. We can easily accommodate changes and pivots, discussing the impact on timeline and scope during our regular sync calls to ensure alignment."
  },
  {
    question: "What technologies and programming languages do you use?",
    answer: "We use modern, industry-standard technologies like React, Node.js, and cloud services (AWS/GCP). Our tech stack is chosen based on project requirements, scalability needs, and long-term maintainability."
  },
  {
    question: "How do you ensure the scalability and security of the software?",
    answer: "We implement security best practices from the start, including secure authentication, data encryption, and regular security audits. Our architecture decisions prioritize scalability, using cloud services and modular design patterns."
  },
  {
    question: "What kind of support do you provide after the initial launch?",
    answer: "Post-launch, we provide ongoing maintenance, bug fixes, and support. We can also continue developing new features and improvements as part of the subscription service."
  },
  {
    question: "Can you integrate with existing systems or third-party services?",
    answer: "Yes, we have extensive experience integrating with various APIs, databases, and third-party services. We can seamlessly connect your new software with existing business systems."
  },
  {
    question: "How do you handle intellectual property and confidentiality?",
    answer: "We sign comprehensive NDAs and ensure all intellectual property rights belong to you. Your business ideas and data are treated with the utmost confidentiality throughout our partnership."
  },
  {
    question: "What's your process for testing and quality assurance?",
    answer: "We implement comprehensive testing throughout development, including unit tests, integration tests, and user acceptance testing. We also conduct thorough QA reviews before each release."
  },
  {
    question: "How do you determine the project's scope and prioritize features?",
    answer: "We work closely with you to create a detailed project roadmap, identifying core features for the MVP and future iterations. Features are prioritized based on business impact and technical dependencies."
  },
  {
    question: "What happens if I need to pause or cancel the subscription?",
    answer: "You can pause or cancel your subscription at any time with no long-term commitment required. We'll ensure all your code and documentation is properly handed over, and you retain full ownership of everything developed."
  }
];

function FAQ() {
  return (
    <div className="w-full py-20 lg:py-40">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-10">
          <div className="flex gap-10 flex-col">
            <div className="flex gap-4 flex-col">
              <div>
                <Badge variant="outline">FAQ</Badge>
              </div>
              <div className="flex gap-2 flex-col">
                <h4 className="text-3xl md:text-5xl tracking-tighter max-w-xl text-left font-regular">
                  Frequently Asked Questions
                </h4>
                <p className="text-lg max-w-xl lg:max-w-lg leading-relaxed tracking-tight text-muted-foreground text-left">
                  Have questions about how we work? Find answers to common questions below.
                </p>
              </div>
              <div className="">
                <Button className="gap-4" variant="outline">
                  Any questions? Reach out <PhoneCall className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {FAQ_ITEMS.map((item, index) => (
              <AccordionItem key={index} value={"item-" + index}>
                <AccordionTrigger>
                  {item.question}
                </AccordionTrigger>
                <AccordionContent>
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
}

export { FAQ };
