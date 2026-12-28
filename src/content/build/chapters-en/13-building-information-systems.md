---
subject: build
order: 13
summary: Building a new system means changing the organization. First decide how big the change should be. Then work through analysis, design, programming, testing, conversion, and maintenance, and choose a development method that suits the situation.
keyPoints:
  - From smallest to largest, the types of organizational change are automation, rationalization of procedures, business process redesign, and paradigm shift. Risk and reward rise in the same order.
  - "Systems development has six core activities: systems analysis, systems design, programming, testing, conversion, and production and maintenance."
  - "There are four conversion strategies: parallel, direct cutover, pilot, and phased."
  - Development methods include the traditional systems life cycle, prototyping, software packages and cloud services, end-user development, and outsourcing.
  - Agile development, DevOps, and component-based development let systems be delivered faster and changed continuously.
sections:
  - How building new systems brings organizational change
  - The core activities of the systems development process
  - The main methods for modeling and designing systems
  - Other approaches to building systems
  - New practices for the digital firm era
  - How this course relates to careers
terms:
  - Using computers to carry out existing work faster; the most basic kind of change.
  - Simplifying standard operating procedures after automation has revealed new bottlenecks.
  - Analyzing, simplifying, and redesigning processes, combining steps and reducing waste.
  - A radical change that rethinks what the business is and what the organization is.
  - A management approach that uses tools and methods to keep analyzing, designing, and improving processes.
  - Treating quality as the responsibility of every person and every department in the organization.
  - A quality standard of only 3.4 defects per million opportunities; also, the methods used to reach that goal.
  - Studying the problem that an organization wants to solve with an information system and finding out what information is needed.
  - Judging whether a solution is workable from the financial, technical, and organizational points of view.
  - What information is needed, by whom, when, where, and in what way.
  - The overall plan that explains how a system will meet the information requirements.
  - Testing each program in the system separately.
  - Testing whether all the modules of the whole system work together correctly.
  - Having users evaluate the system and managers review it to confirm that it is ready for real use.
  - Running the old and new systems side by side for a time, and stopping the old one only after the new one is confirmed to be correct.
  - Replacing the old system completely with the new one on a set date.
  - Using the system in one department or region first, and extending it after it succeeds.
  - Introducing the system in stages, by function or by organizational unit.
  - A graphic tool that shows how data flow between processes.
  - Development that uses the "object," which combines data and operations, as the basic unit of analysis and design.
  - The traditional method, which divides development into formal stages with a clear division of labor.
  - Quickly making a working experimental version for users to evaluate, and then revising it again and again.
  - Users developing simple systems by themselves with very little technical help.
  - A detailed list of questions sent to vendors to judge whether their products meet the requirements.
  - Handing work such as development, operation, and maintenance to outside vendors.
  - Cutting a large project into many small projects with short cycles, delivering continuously and getting feedback.
  - Close cooperation between development staff and operations staff to make software delivery faster and more stable.
---

A university decided to build a new course registration system. The IT office spent a year writing it exactly to the specifications. On the day it went live, they found that what students needed most was an automatic notice for those on the waiting list, and the specifications had never mentioned it. There was nothing wrong with the program, yet the system did not solve the problem.

Technology is only one part of building a system. The harder part is working out what really needs to change and which steps to follow, so that you do not discover on the last day that you were heading in the wrong direction.

## How much change a new system brings

[[change-risk]]

Course registration can illustrate the four types of change:

| Change | What is done | Course registration example |
|---|---|---|
| Automation | The same steps, done faster | The paper registration form becomes an online form |
| Rationalization of procedures | Bottlenecks appear after automation, so procedures are simplified | Fields that were filled in twice are removed, and all departments use the same submission steps |
| Business process redesign | The whole process is rearranged | The system builds a suggested timetable from the graduation requirements |
| Paradigm shift | What the organization does is redefined | Learning outcomes are certified, and students no longer register for courses by semester |

The lower you go in the table, the higher the potential reward and the higher the chance of failure. Many companies therefore focus on business process redesign and then keep improving with business process management (BPM). The steps of BPM are to identify the processes to change, analyze how they work now, design new processes, implement them, and then keep measuring.

Common methods for improving quality include total quality management (TQM) and six sigma. The first holds that everyone is responsible for quality. The second uses statistical methods to bring defects down to 3.4 per million opportunities.

## The six activities of systems development

[[dev-process]]

**Systems analysis** answers the question "What problem are we solving?" Analysts interview users, observe the work, and read documents to find the information requirements. Getting the requirements wrong is one of the main causes of system failure. Next comes the feasibility study. Is the system worth the money? Can the technology do it? Can the organization adapt?

**Systems design** answers the question "How will we do it?" It describes the output, input, interface, database, processing, controls, and conversion plan. Users should take a full part. Otherwise, problems like the one at the start of this chapter are likely.

**Programming** turns the design into program code. **Testing** has three levels:

| Test | What it checks | Who does it |
|---|---|---|
| Unit testing | Is each program correct on its own? | Developers |
| System testing | Do all the modules work together? | The testing team |
| Acceptance testing | Can it really be used on the job? | Users and managers |

**Conversion** is the move from the old system to the new one.

[[conversion]]

The main thing to consider when choosing is the cost of an error. An interruption to a bank's core system is very serious, so the parallel or phased strategy is suitable. A small internal tool can use direct cutover. Conversion also includes training and documentation.

**Production and maintenance** begin after the system goes live. The system is continually reviewed and modified, and this period is usually much longer than development.

## How to draw the requirements clearly

**Structured methods** break a system down from the top. A data flow diagram (DFD) shows where data come from, what processing they go through, and where they are stored. Process specifications explain the logic of each step. A structure chart shows the levels of the program modules, from top to bottom.

**Object-oriented methods** wrap data and operations together into objects. Similar objects are grouped into classes, and a lower class can inherit the features of the class above it. For example, "Person" has a name and a phone number. "Student" and "Teacher" both inherit these and then add fields of their own. The advantage is that objects are easy to reuse.

Computer-aided software engineering (CASE) tools can generate diagrams, program code, and documentation automatically.

## Which development method to choose

| Method | Suitable for | Strengths | Weaknesses |
|---|---|---|---|
| Traditional systems life cycle | Large, complex systems with clear requirements | Strict control, complete documentation | Expensive, slow, hard to change |
| Prototyping | Unclear requirements, or systems where the interface matters | Users take part early | Testing and documentation are easily skipped; may not cope with large amounts of data |
| Software packages and cloud services | Functions that are similar in every company | Saves time; the vendor does the maintenance | May not fully meet the requirements; customization makes it expensive |
| End-user development | Simple reports and small tools | Fast; users are in control | Lacks testing and controls; data may get out of control |
| Outsourcing | Firms short of staff or expertise | Flexible; may save money | Hidden costs, loss of control, dependence on the vendor |

When a company buys a software package, it usually sends out a request for proposal (RFP). It then scores the packages on functions, flexibility, ease of use, resource requirements, installation, maintenance, documentation, vendor quality, and cost.

When work is outsourced overseas, hidden costs eat up part of the salary savings shown on paper. Examples are the costs of selecting a vendor, transferring knowledge, communication, and management. The textbook estimates that the extra cost is about 15.2% of the contract value in the best case and can reach 57% in the worst case. It also says that most companies can still benefit as long as outsourcing is managed well.

## Faster ways of working

- **Rapid application development (RAD)**: use visual tools and prototypes to produce a working system in a very short time.
- **Joint application design (JAD)**: bring users and IT staff together in one place to discuss the design intensively.
- **Agile development**: deliver a usable part every one to several weeks, and adjust according to feedback.
- **DevOps**: development and operations share responsibility and automate testing and deployment.
- **Component-based development and web services**: assemble systems from ready-made components, so that less has to be built again.
- **Mobile applications**: these can be built as mobile websites, mobile web apps, or native apps. Responsive design lets the same web page adapt to different screens.

The traditional method is like finishing the full set of drawings before starting construction. Agile is like first building one room that people can live in, and deciding on the next room after they have lived there. Systems with stable requirements and high safety demands may still need more planning in advance.

## Common confusions

- **Systems analysis and systems design**: analysis decides what to do; design decides how to do it.
- **Rationalization and redesign**: rationalization simplifies the existing procedures; redesign changes the structure of the process.
- **Parallel and pilot**: parallel means that the old and new systems run at the same time; pilot means that the new system is first used on a small scale.
- **Prototyping and agile**: a prototype is used to clarify requirements and may be thrown away afterward; each agile delivery is a finished function that people can use.
- **Agile and having no plan**: agile still has a plan, but the plan is adjusted step by step.

## What has changed since the textbook

- **AI coding tools** have spread quickly, but their effects are mixed. In a 2025 randomized experiment, 16 experienced developers completed 246 tasks in open-source projects they knew well. Each task was randomly assigned to allow or not allow AI. The tasks that allowed AI took 19% longer ([METR, 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)). In an update in February 2026, the same team said that AI is now very likely making developers faster. However, many developers are unwilling to work without AI, so the estimates from the new experiment are not reliable ([METR, 2026](https://metr.org/blog/2026-02-24-uplift-update/)).
- Google's DORA survey found that in 2025, teams that adopted AI delivered more, but the stability of their delivery was still lower ([Google Cloud](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report)). Writing code faster does not mean that you can do less testing.
- **Low-code platforms** make end-user development more powerful. They also enlarge the control problems that the textbook mentions.
