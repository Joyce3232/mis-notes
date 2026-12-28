---
subject: build
order: 14
summary: Many projects fail, and the cause is usually not the technology. The chances of success improve when a firm picks the right projects, evaluates their value, chooses management tools according to risk, and deals with how people react.
keyPoints:
  - "Project management has to control five variables: scope, time, cost, quality, and risk."
  - Portfolio analysis and scoring models can help a firm select projects, and the choice must fit the business plan.
  - Benefits are either tangible or intangible, and financial models see only part of the value.
  - Project risk depends on size, structure, and experience with the technology.
  - Managing implementation includes user involvement, top management support, risk control, and designing a system that fits the organization.
sections:
  - The goals of project management and why it matters
  - Selecting and evaluating projects and aligning them with business goals
  - Assessing the business value of information systems projects
  - The main risk factors in projects and how to manage them
  - How this course relates to careers
terms:
  - A planned set of related activities meant to reach a specific business goal.
  - Applying knowledge, skills, tools, and techniques to reach a goal within budget and on time.
  - A statement of which work belongs to a project and which does not.
  - A road map for the direction of systems development. It covers the purpose, the business strategy rationale, current systems, new developments, the management strategy, the implementation plan, and the budget.
  - Sorting all projects by risk and benefit to find a suitable mix.
  - A way to compare alternatives by giving several criteria weights and scores.
  - Benefits that can be measured and turned into an amount of money.
  - Benefits that cannot be measured right away but may bring gains in the long run.
  - Methods of analysis for judging whether a long-term capital investment is worthwhile.
  - The value today of future cash flows, minus the cost of the investment.
  - All the organizational activities involved in adopting an innovation, managing it, and making it part of daily work.
  - The person who drives change during implementation. Systems analysts often play this role.
  - The communication gap that arises because users and designers differ in background, interests, and priorities.
  - Practices that link the work of the implementation team to users at every level.
  - Practices that keep the implementation team itself working together well.
  - Tools for scheduling and estimating project work and resources, such as Gantt charts and PERT.
  - Tools for monitoring a project's progress and how well it is meeting its goals.
  - A chart that uses horizontal bars to show when each task starts and ends.
  - A network diagram that shows which tasks must come before others.
  - Users' unwillingness to cooperate because they believe a new system works against them.
  - A deliberate strategy to block the implementation of an information system or an innovation.
  - The study of how people and machines interact at work, including job design and interfaces.
  - A design approach that considers technical efficiency together with the needs of the organization and its people.
---

A retailer spent two years building a membership system and ended up spending twice its budget. The technical team said that every function was finished. Store staff, however, went on using their own Excel files, because registering one member in the new system took 11 clicks.

Was this project a success? Schedule, budget, and actual use each point to a different answer, and so does each person you ask. This chapter is about how to lower the odds of such an ending before it happens.

## Why projects so often go wrong

A badly managed project often has four consequences: costs run over, the schedule slips, technical performance falls short of expectations, and the hoped-for benefits never arrive.

Project management has to control five variables:

| Variable | Question |
|---|---|
| Scope | What will we do, and what will we leave out? |
| Time | How long will it take? |
| Cost | How much will it cost? |
| Quality | Does the result meet the goals? |
| Risk | What could make the project fail? |

These variables affect one another. If features keep being added along the way (scope creep), time and cost go up. If the schedule is squeezed too hard, quality is usually the first thing to suffer.

## Choosing the right projects

There are always more ideas than budget. Large companies use several levels of control. Senior management has two units. The corporate strategic planning group draws up the strategic plan for the whole firm. The information systems steering committee, made up of managers from user departments and the information systems department, is responsible for systems development and operation and reviews the systems plans of each department. At the middle level is the project management group, made up of information systems managers and user department managers, which oversees specific projects. At the bottom is the project team, which is directly responsible for an individual project.

The choice should be based on the business plan. An information systems plan should spell out seven things: the purpose of the plan, the business strategy rationale, current systems, new developments, the management strategy, the implementation plan, and the budget. This keeps a firm from investing in a new technology only because it is popular.

**Portfolio analysis** treats projects like a portfolio of investments and looks at risk and benefit together.

[[portfolio]]

A **scoring model** is good for comparing several alternatives. First set the criteria and their weights, then score each alternative:

| Criterion | Weight | Option A | Weighted | Option B | Weighted |
|---|---|---|---|---|---|
| Functions meet needs | 40 | 80 | 32 | 70 | 28 |
| Ease of use | 30 | 60 | 18 | 90 | 27 |
| Cost | 20 | 70 | 14 | 60 | 12 |
| Vendor support | 10 | 90 | 9 | 80 | 8 |
| Total | 100 | | 73 | | 75 |

(The figures are made up; weighted = weight × score ÷ 100.) The gap is only 2 points, so a small change in the weights would reverse the result. The main use of a scoring model is therefore to make people state clearly what they care about, and to test with different weights whether the conclusion is stable.

## Is it worth the investment?

There are two kinds of benefits. **Tangible benefits** can be turned into an amount of money, such as savings in labor and inventory. **Intangible benefits** are hard to measure right away, such as faster decisions and more satisfied customers. The benefits of transaction systems are mostly tangible, while those of management and decision systems are often intangible.

| Method | Meaning | Watch out for |
|---|---|---|
| Payback period | How many years it takes to earn back the investment | Ignores returns after payback and the time value of money |
| Return on investment (ROI) | Average return as a percentage of the investment | Different accounting methods give different results |
| Net present value (NPV) | Discounted future cash flows minus the investment | A discount rate has to be chosen |
| Internal rate of return (IRR) | The discount rate that makes NPV equal to zero | Can mislead when projects differ in size |

Here is an example with made-up figures. A firm invests NT$1,000,000 and then has a net cash inflow of NT$400,000 a year for five years. The payback period is 1,000,000 ÷ 400,000 = 2.5 years. At a discount rate of 10%, the present value of the five years of inflows is about NT$1,516,000, so the NPV is about NT$516,000. This is above zero, so the project is worth doing in financial terms.

Financial models have limits. Their estimates rest on assumptions, and they do not show social costs such as organizational adjustment, training, and learning.

## Where risk comes from

| Factor | When risk is higher |
|---|---|
| Size | A lot of money, many people, a long schedule, many departments affected |
| Structure | Requirements are unclear and keep changing |
| Experience with technology | The team has never used this kind of hardware or software |

Put the three together, and the riskiest project is one that is large, has vague requirements, and uses unfamiliar technology.

Risk also comes from people. Designers care about capacity, efficiency, and technical architecture. Users care about whether they can finish their work faster. The two sides speak different languages, and this is called the user-designer communications gap. With too little user involvement, the finished system does not fit the work. Without the support of top management, the project will lack resources and momentum.

## Choosing tools according to risk

| Project feature | Suitable tools | What to do |
|---|---|---|
| Difficult technology | Internal integration tools | Find experienced leaders, meet often, hold technical reviews, bring in outside experts if necessary |
| Large size | Formal planning and control tools | Gantt charts, PERT, milestones, progress tracking |
| Unclear requirements | External integration tools | Put users on the team and on the steering committee, and keep showing them results |

A Gantt chart clearly shows the timing of each task:

[[gantt]]

A Gantt chart does not make it easy to see how tasks depend on one another. A PERT chart fills this gap. Its longest path is called the critical path, and a delay in any task on that path delays the whole project.

[[pert]]

## Handling resistance and designing a system that fits

People often resist because they think the new system will hurt them: more work, less power, or skills that lose their value. Deliberately blocking implementation is called counterimplementation.

Several methods can help: involve users early, provide education and training, have management issue orders and policies, give better incentives to users who cooperate, improve the interface, and solve organizational problems before the system goes live. The design should also take into account job content, responsibilities, health, and safety. This is what ergonomics and sociotechnical design call for.

If the retailer at the start of the chapter had first asked five store employees to try the system, it would probably have learned on the first day that 11 clicks were too many.

## Common confusions

- **Internal and external integration**: internal integration deals with coordination inside the technical team and suits projects with difficult technology; external integration connects with users and suits projects with unclear requirements.
- **Gantt charts and PERT**: a Gantt chart shows how long tasks take; PERT shows which tasks depend on others.
- **Two meanings of "implementation"**: in this chapter it means the process by which a whole organization adopts a system, which is broader than the programming and conversion in Chapter 13.
- **Being on time and within budget, and project success**: the first two are measures of the process; only use and benefits show whether the system has value.
- **Should high-risk projects always be avoided?** Projects with high benefits and high risk deserve careful evaluation. The ones to avoid are those with low benefits and high risk.

## What has changed since the textbook

- The distribution of cost overruns is more extreme than people imagine. A study of 5,392 IT projects found that overruns follow a power-law distribution, so extreme overruns are far more common than a normal distribution would predict ([Flyvbjerg et al., 2022](https://doi.org/10.1080/07421222.2022.2096544)). A budget estimate that looks only at the average overrun will underestimate the risk.
- In practice, more and more teams use agile or hybrid management. Short cycles lower the risk of betting everything at once, and the scope can be adjusted at any time.
- The common problems in generative AI projects are still the old ones: unclear goals, no measurement of benefits, and no change to the process.
