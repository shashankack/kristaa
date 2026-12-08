"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export type FaqItem = {
  question: string
  answer: string
}

type FaqListProps = {
  items: FaqItem[]
  className?: string
  style?: React.CSSProperties
}

/** shadcn Accordion, visually matched to the original FAQ details/summary. */
export function FaqList({ items, className, style }: FaqListProps) {
  const first = items[0]?.question

  return (
    <Accordion
      className={className}
      style={style}
      multiple={false}
      defaultValue={first ? [first] : []}
    >
      {items.map((item) => (
        <AccordionItem key={item.question} value={item.question} className="k-faq-item">
          <AccordionTrigger className="k-faq-trigger" hideIcon>
            {item.question}
          </AccordionTrigger>
          <AccordionContent className="k-faq-content">
            <p>{item.answer}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}

export default FaqList
