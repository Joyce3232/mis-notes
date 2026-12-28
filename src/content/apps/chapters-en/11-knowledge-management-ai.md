---
subject: apps
order: 11
summary: Knowledge creates value only after it has been acquired, stored, disseminated, and applied. Artificial intelligence has moved from rule-based expert systems to machine learning and deep learning, which learn from data.
keyPoints:
  - Data, information, knowledge, and wisdom form a rising scale. Knowledge that nobody has written down is tacit; knowledge that has been written down is explicit.
  - "The knowledge management value chain has four steps: acquire, store, disseminate, and apply. Each step needs supporting management and organizational activities."
  - "Knowledge management systems fall into three groups: enterprise-wide systems, knowledge work systems, and intelligent techniques."
  - Expert systems rely on rules written by people, machine learning finds patterns in data, and deep learning uses neural networks with many layers.
  - The main limits of AI are its need for large amounts of data, the difficulty of explaining its answers, and its habit of inheriting bias from the data.
sections:
  - The role of knowledge management systems in business
  - AI and machine learning, and how businesses use them
  - Types of enterprise-wide knowledge management systems
  - Main types of knowledge work systems
  - How this course relates to careers
terms:
  - What you understand once you can see the patterns and rules behind information and know when they hold.
  - Personal and shared experience of when, where, and how to use knowledge to solve problems.
  - Skill and experience that live in people's heads and have never been formally recorded.
  - Knowledge that has been written down or otherwise documented.
  - The set of processes an organization uses to create, store, transfer, and apply what it knows.
  - The way an organization adapts, by turning experience into new routines and new ways of working.
  - An informal network of people inside and outside a firm who share a profession or an interest.
  - A system for managing documents, email, video, and other structured and semistructured knowledge.
  - A scheme that sorts information into meaningful categories so that it is easier to find.
  - A tool for managing, delivering, tracking, and assessing employee learning.
  - Specialized systems that help engineers, scientists, and other knowledge workers create new knowledge.
  - Creating and changing designs with computers and graphics software.
  - The attempt to build computer systems that think and act like people.
  - Software that stores what an expert knows about one narrow field as a set of rules.
  - The strategy an expert system uses to search its rules and work out a conclusion.
  - Algorithms that find patterns in large data sets without being given explicit rules.
  - Training a system with examples that people have already labeled with the right answer.
  - Letting a system find patterns by itself, with no answers supplied.
  - An algorithm loosely modeled on connected neurons, with input, hidden, and output layers.
  - Using neural networks with many layers, each of which extracts features from the one before.
  - Finding the best solution among a huge number of candidates by imitating inheritance, mutation, and selection.
  - Enabling computers to understand and analyze everyday human language.
  - Enabling computers to extract information from images.
  - Software that works in the background to carry out specific, repetitive tasks for a user or a process.
---

On the day the senior technician retired, the machine broke down again. The new hire went through the manual step by step and found nothing wrong. The technician listened over the phone and said, "Start with the sound. If it's a dull thud, it's the bearing." That sentence had never been written down anywhere.

The company had spent thirty years building that judgment, and it left with one person. The first half of this chapter is about keeping such knowledge. The second half is about how computers learn similar judgment from data, and what they still cannot learn.

## From data to wisdom

| Level | Example from the maintenance team |
|---|---|
| Data | Temperature 78, vibration 4.2 |
| Information | The average temperature this week is 12% higher than last week |
| Knowledge | Rising temperature together with a low-pitched noise usually means a worn bearing |
| Wisdom | Orders are urgent, so slow the machine down and replace the part at the weekend; the risk is acceptable |

Knowledge can be tacit (the technician's ear) or explicit (the repair manual). It is valuable because rivals find it hard to copy quickly. It is also troublesome because it is "sticky": it does not move easily from place to place, and it often works only in a particular situation.

## The knowledge management value chain

Knowledge has to pass through four stages before it creates value. None of them can be skipped.

[[km-chain]]

Technology is only part of the story. If bonuses depend on individual sales alone, employees have no reason to put their best tricks into a database. Each stage therefore needs support from management and the organization, such as a culture of sharing, communities of practice, and training. This is the same idea as the complementary assets in Chapter 1.

## Three types of knowledge management systems

| Type | Who it serves | Examples |
|---|---|---|
| Enterprise-wide knowledge management systems | The whole company | Enterprise content management, directories of experts, collaboration tools, learning management systems |
| Knowledge work systems | Engineers, scientists, designers | Computer-aided design, virtual reality, augmented reality |
| Intelligent techniques | Specific problems | Data mining, expert systems, machine learning, intelligent agents |

**Enterprise content management** handles documents, email, presentations, and so on. The hardest part is classification. Without a consistent taxonomy, whatever goes in can never be found again.

**Learning management systems** look after courses, progress, and grades. Massive open online courses (MOOCs) can also be part of employee training.

**Knowledge work systems** need strong computing and graphics power. Virtual reality (VR) places a person entirely inside a simulated environment. Augmented reality (AR) lays digital information over the real scene; a repair worker wearing smart glasses, for example, can see labels on the parts.

## Artificial intelligence: how the techniques relate

Many people use AI, machine learning, and deep learning as if they meant the same thing. In fact, each one sits inside the one before it.

[[ai-nest]]

### Expert systems: people write the rules

An expert system stores expert knowledge as a large number of "if … then …" rules, known together as the knowledge base. The inference engine decides which rules to use. Take the approval of product returns:

- If the item was bought less than 7 days ago and the packaging is complete, approve the return automatically.
- If the amount is over NT$5,000, pass the case to a manager.

The strength of this approach is that every conclusion can be explained. Its weakness is that experts often cannot say how they decide, a large set of rules is hard to maintain, and the system does not learn by itself.

### Machine learning: finding the rules in data

Machine learning does not depend on hand-written rules. It is trained on large amounts of data.

| | Supervised learning | Unsupervised learning |
|---|---|---|
| Does the data include the right answers? | Yes, people have labeled it beforehand | No |
| Goal | Learn to match new data with the right answer | Find hidden structure |
| Example | Judge a new transaction by learning from labeled fraud records | Sort customers into groups automatically |

The data are split into two parts for training, one to learn from and one to test with. Doing well on data the system has already seen does not mean it will do well on new data.

### Neural networks and deep learning

[[neural-net]]

Take credit card fraud. The input layer receives features such as age, amount, and frequency. The hidden layer weighs and combines them. The output layer gives a result: "normal" or "suspicious." Training means adjusting the weights of the connections again and again so that the errors shrink. Deep learning uses many hidden layers. When it looks at a picture, the early layers detect lines, later layers combine them into shapes, and the last ones recognize the object.

### Other techniques

- **Genetic algorithms**: start with many random solutions, drop the poor ones, let the good ones combine and occasionally mutate, and improve generation by generation. They suit optimization problems with many variables, such as production scheduling.
- **Natural language processing**: customer service chatbots, spam filters, sentiment analysis.
- **Computer vision**: defect inspection, license plate recognition.
- **Robotics**: dangerous environments, assembly lines, support during surgery.
- **Intelligent agents**: comparing prices automatically, watching stock levels and sending restocking alerts.

## The limits of AI

The textbook lists several limits that still matter. AI needs very large data sets. The patterns it finds may be meaningless or may soon stop working. It is hard to explain how it reached an answer. It has no sense of ethics. And it is of little help with major decisions for which there are no data to learn from, such as whether to merge with another company. For now, it works best as an assistant.

The medical algorithm in Chapter 4 is an example. The data themselves were biased, so the more accurate the model became, the more faithfully it reproduced the bias.

## Common confusions

- **Information and knowledge**: information describes what happened; knowledge explains patterns, causes, and the situations in which they apply.
- **Tacit and explicit**: the difference is whether the knowledge has been recorded. It says nothing about how important the knowledge is.
- **Expert systems and machine learning**: people write the rules for the first; the second learns its patterns from data. Both are forms of AI.
- **Machine learning and deep learning**: deep learning is one kind of machine learning, marked by neural networks with many layers.
- **Is deep learning the same as unsupervised learning?** The textbook says that deep learning is mostly used with unlabeled data. This is easy to misread, because many successful image and speech systems were trained on labeled data. Follow the textbook in an exam, but remember that these are two different ways of classifying methods.

## What has changed since the textbook

- **Generative AI** is the biggest change. Since late 2022, large language models have been able to produce text, code, and images. The 16th edition does not cover them. A common risk is "hallucination": the output reads smoothly but is wrong.
- A study of a customer service center found that with a generative AI assistant, the number of issues resolved per hour rose by 15% on average. Less experienced workers improved the most, while the most experienced became slightly faster and their quality fell slightly ([Brynjolfsson et al., 2025](https://doi.org/10.1093/qje/qjae044)). One way to read this is that the assistant passes the tacit knowledge of senior staff on to newcomers.
- A writing experiment also found that time fell by 40% and quality rose by 18% ([Noy and Zhang, 2023](https://doi.org/10.1126/science.adh2586)). These results come from specific tasks and cannot be extended to every occupation.
- Deep learning has also led to breakthroughs in science, such as predicting the three-dimensional structure of proteins ([Jumper et al., 2021](https://doi.org/10.1038/s41586-021-03819-2)).
- Regulation is catching up. The AI Act of the EU has been passed and is taking effect in stages; see Chapter 4.
