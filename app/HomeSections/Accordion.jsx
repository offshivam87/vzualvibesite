import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { faqs } from "./faqs"

export function AccordionDemo() {
    return (
        <section id="faq" className="w-full py-20 flex justify-center items-center">
            <div className="container max-w-4xl mx-auto px-4 sm:px-6">
                <div className="flex flex-col items-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-light text-center mb-4 text-white tracking-tight">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-gray-400 text-center max-w-2xl font-medium tracking-wide">
                        Everything you need to know about working with Gorakhpur&apos;s creative agency.
                    </p>
                </div>
                <Accordion type="single" collapsible defaultValue={faqs[0].value} className="w-full space-y-4">
                    {faqs.map((faq) => (
                        <AccordionItem
                            key={faq.value}
                            value={faq.value}
                            className="border border-white/10 mb-5 bg-[#0a0a0a]/80 backdrop-blur-md rounded-2xl px-6 data-[state=open]:border-amber-500/50 transition-colors"
                        >
                            <AccordionTrigger className="text-lg font-medium text-white hover:text-amber-400 hover:no-underline transition-colors py-6 text-left">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-gray-400 text-base pb-6 leading-relaxed">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    )
}
