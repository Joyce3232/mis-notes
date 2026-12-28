---
subject: apps
order: 12
summary: Decisions at different levels have different degrees of structure, so they need different systems. Business intelligence and analytics can improve decisions, but the quality of information, managers' biases, and organizational politics all limit the results.
keyPoints:
  - Decisions are structured, semistructured, or unstructured. The higher the level, the fewer standard procedures there are for the problems.
  - Decision making has four stages, intelligence, design, choice, and implementation, and people can move back and forth between them.
  - Mintzberg sorted managers' work into three groups, interpersonal, informational, and decisional, with ten roles in all.
  - Business intelligence offers reports, dashboards, ad hoc queries, drill down, and forecasting models.
  - "The balanced scorecard measures performance from four perspectives: financial, customer, business process, and learning and growth."
sections:
  - Types of decisions and the decision-making process
  - How information systems support the activities of managers
  - How business intelligence and analytics support decisions
  - How different groups use business intelligence and group decision systems
  - How this course relates to careers
terms:
  - Decisions that are new, important, and not routine, so the decision maker has to supply judgment and insight.
  - Repetitive, routine decisions that follow a definite procedure.
  - Decisions in which an accepted procedure gives a clear answer to only part of the problem.
  - "The first stage: discovering, identifying, and understanding a problem in the organization."
  - "The second stage: finding and exploring possible solutions."
  - "The third stage: picking one of the alternatives."
  - "The fourth stage: putting the solution to work and tracking how well it does."
  - A view that describes management as planning, organizing, coordinating, deciding, and controlling.
  - What managers are expected to do, sorted into three groups and ten roles.
  - Tools and methods for analyzing and understanding data, such as statistics, OLAP, models, and data mining.
  - Using statistics, data mining, and past data to predict future trends and behavior.
  - Watching data as they are generated in order to support day-to-day operating decisions.
  - Gaining business insight from the location element of data.
  - Systems that combine data with maps to support decisions that involve space.
  - Changing one or more factors repeatedly to see how the result changes; also called what-if analysis.
  - A spreadsheet tool that rearranges and summarizes data along several dimensions.
  - Moving step by step from summary data to more detailed data.
  - A framework that turns strategy into measurable targets from four perspectives.
  - Measures that senior managers use to judge how the firm is doing in a particular area.
  - Systematically turning strategy into operating targets and then tracking them.
  - An interactive system that helps a group work together on unstructured problems.
---

Every morning, the owner of a lunch box shop decides how much rice to cook. After twenty years, a look at the weather and the day of the week is enough. But today the landlord asks whether the owner wants to renew the lease for ten years, or open a new shop next to the station instead. Past experience covers only half of that question.

What makes these two decisions different? Which one would a computer handle better? This chapter starts there.

## Three types of decisions

[[decision-levels]]

| | Structured | Semistructured | Unstructured |
|---|---|---|---|
| Features | Repetitive, with a definite procedure | Part of the problem has a standard answer | New, important, with no agreed method |
| Who mainly faces them | Operational managers and frontline staff | Middle managers | Senior managers |
| Example | Does this employee qualify for overtime pay? | Why did sales at one branch drop this month? | Should we enter a new market? |
| Suitable systems | TPS, MIS, automated decisions | DSS, business analytics | ESS, external information, expert discussion |

Senior managers also meet structured problems, and frontline staff also meet exceptions. The table describes differences in proportion.

## The four stages of decision making

Simon divided decision making into four stages.

[[simon-stages]]

- **Intelligence**: discover the problem. Why are so many lunch boxes left over every Wednesday?
- **Design**: think of several possible responses, such as cooking less, changing the menu, or switching to advance orders.
- **Choice**: compare them and pick one.
- **Implementation**: carry it out and track the results. If nothing improves, go back to an earlier stage.

Many people jump straight to "choice" and end up solving the wrong problem with a very good method.

## What managers really do

The classical model describes management as planning, organizing, coordinating, deciding, and controlling, which sounds very orderly. When Mintzberg actually watched managers at work, he found that the pace was fast, the work was fragmented and often interrupted, and managers preferred spoken, up-to-the-minute news. He identified ten roles.

| Category | Roles | Can information systems help? (textbook) |
|---|---|---|
| Interpersonal | Figurehead, leader, liaison | Telepresence, social networks, mobile phones |
| Informational | Nerve center, disseminator, spokesperson | MIS, ESS, email, webinars |
| Decisional | Resource allocator | Business intelligence, DSS |
| Decisional | Entrepreneur, disturbance handler, negotiator | Marked "no supporting system" in the textbook |

The last row is a reminder that some management work still depends mainly on human judgment.

## Why good data can still lead to bad decisions

**Information quality**: the textbook lists seven dimensions: accuracy, integrity (are the structure and relationships consistent?), consistency, completeness, validity, timeliness, and accessibility.

**Management filters**: people read information with biases. They see patterns that are not there, are poor at judging risk, and are swayed by the way a problem is presented.

**Organizational inertia and politics**: a decision is often a compromise among different interests, and not necessarily the best plan. Blaming the economy when results are poor, and taking the credit when they are good, is also common.

Some decisions are already made entirely by computers. This is called high-velocity automated decision making; examples are ranking search results, authorizing credit cards, and program trading. It happens too fast for people to step in, so the rules and monitoring set up in advance matter even more.

## Business intelligence and analytics

Chapter 6 covered how data are stored. Here the question is how people use them. The textbook lists six functions:

1. **Production reports**: reports designed in advance to meet the needs of an industry.
2. **Parameterized reports**: users enter conditions, such as region and period, and get different results.
3. **Dashboards and scorecards**: performance shown in charts.
4. **Ad hoc queries and report creation**: users ask their own questions.
5. **Drill down**: from the whole country to a city, then to a single store.
6. **Forecasts, scenarios, and models**: what-if analysis and statistical forecasting.

**Predictive analytics** uses past data to estimate the future, such as which members will respond to a promotion. **Operational intelligence** monitors live data from sensors and similar sources. **Location analytics** adds maps, which helps with choosing store sites and delivery routes.

## How different people use it

The textbook estimates that about 20% of employees are power users, who build reports and do analysis. The other 80% are casual users, who mainly read reports that others have made.

**Middle managers** often run sensitivity analysis with a DSS. Take the lunch box shop, and assume fixed costs of NT$120,000 a month. Break-even quantity = fixed costs ÷ (price − variable cost):

| Price \ variable cost per box | NT$40 | NT$45 | NT$50 |
|---|---|---|---|
| NT$80 | 3,000 boxes | 3,429 boxes | 4,000 boxes |
| NT$90 | 2,400 boxes | 2,667 boxes | 3,000 boxes |
| NT$100 | 2,000 boxes | 2,182 boxes | 2,400 boxes |

(Assumed figures, rounded up to a whole box.) The table shows the owner at a glance that a few hundred more boxes must be sold to break even if ingredients go up by NT$5, and how much of that a NT$10 price increase would offset. Working the other way, from a target back to the conditions it requires, is called goal seeking.

**Senior managers** use an ESS to watch a few key measures and can drill down all the way. A common framework is the balanced scorecard.

[[bsc]]

Each perspective has its own measurable KPIs, so attention does not go to finance alone. Financial figures reflect the past, while employees' abilities and business processes shape the future. Business performance management (BPM) translates strategy into targets for each department, level by level, and then keeps tracking them.

**Group decisions** can use a GDSS. In a special meeting room or online, participants enter ideas anonymously and at the same time, then organize them and vote. This keeps a few people from dominating the discussion and also supports larger meetings.

## Common confusions

- **MIS and DSS**: an MIS provides fixed reports; a DSS lets users change assumptions and try out the results.
- **Simon's "intelligence" and business intelligence**: the word is the same, but the first is the stage of discovering problems and the second is a set of tools and methods.
- **Two kinds of BPM**: in this chapter it means business performance management; in Chapter 13 it means business process management.
- **Business intelligence and business analytics**: the textbook uses the first for the infrastructure that collects and delivers data, and the second for the tools of analysis. In practice the two are often mixed.
- **Integrity and completeness**: integrity asks whether data structures and relationships are consistent; completeness asks whether any data are missing.

## What has changed since the textbook

- The benefits of data-driven decisions come with conditions. Later research on US manufacturing found that the gains from predictive analytics were concentrated in firms with complementary conditions, such as investment in information technology, educated workers, or a suitable plant design ([Brynjolfsson et al., 2021](https://doi.org/10.1057/s11369-021-00224-5)).
- Many analytics tools now accept questions in everyday language. This makes them easier for casual users, but it also makes it more important to judge where an answer comes from and what its limits are.
- Transparency in automated decisions has become a legal issue. The GDPR and the AI Act of the EU both regulate automated decisions that affect individuals; see Chapter 4.
