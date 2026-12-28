---
subject: apps
order: 9
summary: Enterprise systems integrate internal processes, supply chain management coordinates partners upstream and downstream, and customer relationship management brings customer data together. All three offer large benefits, and all three are hard to implement.
keyPoints:
  - An enterprise system is built around a central database and uses the best-practice processes built into the software. The more a company customizes it, the higher the risk.
  - "A supply chain has three parts: upstream, internal, and downstream. Inaccurate information causes the bullwhip effect."
  - A push-based model produces according to forecasts; a pull-based model produces according to actual orders.
  - CRM is either operational or analytical. Analytical CRM is used to find high-value customers and customers who may leave.
  - The biggest challenges of enterprise applications are organizational change, switching costs, and cleaning up data.
sections:
  - How enterprise systems help businesses achieve operational excellence
  - How supply chain management systems coordinate planning, production, and logistics
  - How customer relationship management systems increase customer intimacy
  - The challenges of enterprise applications and new technologies
  - How this course relates to careers
terms:
  - A set of integrated software modules with thousands of predefined processes, used for ERP.
  - The most successful practices or solutions in an industry, built into enterprise software.
  - The network of organizations and processes that buys raw materials, turns them into products, and delivers them to customers.
  - Having parts arrive exactly when they are needed and shipping finished goods as soon as they are done, in order to lower inventory.
  - Extra inventory kept as a buffer against uncertain demand or supply.
  - Information about demand becoming more distorted, with larger swings, as it passes up the supply chain.
  - Systems that model the supply chain, forecast demand, and draw up purchasing and production plans.
  - Systems that manage how products move through distribution centers and warehouses to make sure they are delivered accurately.
  - Deciding how much to produce in order to meet the demand of all customers.
  - Scheduling production from demand forecasts and then pushing products toward customers; also called build-to-stock.
  - Letting actual customer orders start the activities of the supply chain; also called build-to-order.
  - A channel through which a company and its customers interact, such as the phone, email, a store, or a website.
  - Using customer data and tools to strengthen cooperation with channel partners.
  - Handling employee issues related to CRM, such as goal setting, performance, and training.
  - Helping salespeople become more productive by putting their effort into the most valuable customers.
  - Offering customers related products that go with what they are buying.
  - Offering customers a product of higher value.
  - Applications that deal directly with customers, such as sales force automation, customer service, and marketing automation.
  - Analyzing customer data to provide information for improving performance.
  - The revenue a customer brings over the whole relationship, minus the cost of winning and serving that customer.
  - The share of customers who stop using or buying during a given period.
---

A stationery company receives a large order, and the salesperson happily promises to deliver in two weeks. Three days later, the factory finds that it does not have enough paper. Purchasing pays a higher price at the last minute to get more, and the finance department learns only at the end of the month that the order made almost no money.

Every department did its own job. The problem is that they were all looking at different data. Enterprise applications are meant to solve exactly this, by letting the whole company, and even its suppliers, look at the same data.

## Enterprise systems (ERP)

An enterprise system consists of a set of integrated software modules and one shared central database.

[[erp-db]]

As a salesperson enters an order, the system checks inventory, schedules production, and estimates shipping costs and gross profit. Managers can see the overall situation at any time, without waiting for a summary at the end of the month.

The software has thousands of business processes built in, known as best practices. A company usually chooses the functions it needs first and then matches its own processes to the software. If the software does not meet its needs, the company can rewrite parts of it (customization). But the more it changes, the more trouble upgrades become, and the fewer the benefits of integration. So the usual advice is: **change your processes to fit the software as much as you can, and customize only where you have a real competitive advantage**.

There are three kinds of benefit. Standardized processes raise efficiency, managers can make decisions with data from the whole company, and the company responds to customers faster.

## Supply chain management (SCM)

A supply chain has three parts. The **upstream** part is the suppliers and the suppliers' suppliers. The **internal** part is the process of turning raw materials into products. The **downstream** part is the channels that bring products to customers.

When a supply chain is inefficient, costs rise noticeably. A shortage of materials stops the production line, and too much inventory ties up money. Just-in-time (JIT) production aims for parts to arrive exactly when they are needed, but in reality there are delays and unexpected events, so companies keep safety stock.

### The bullwhip effect

Customer demand moves up and down only a little, but the farther upstream you go, the larger the swings in orders become.

[[bullwhip]]

This happens because each level sees only the orders from the level below it and does not see actual sales, so each one keeps a little extra. Research points to four sources: updating forecasts on the basis of orders, exaggerating order quantities to grab supplies during a shortage, saving up a batch before ordering, and price swings caused by promotions. The solution is to let every member see the same real-time sales data.

### Two kinds of software

| | Supply chain planning | Supply chain execution |
|---|---|---|
| Questions it answers | How much should we make, where should we put it, and when should we buy materials? | Where are the goods now, and where do they go next? |
| Functions | Demand planning, purchasing and production plans, inventory levels | Order fulfillment, warehousing, transportation, and returns management |
| Timing | Beforehand | While it is happening |

### Push and pull

[[push-pull]]

Push suits goods with steady demand and mass production, such as toilet paper. Pull suits goods that change quickly or can be customized, such as computers assembled to order. Many companies mix the two: they make semifinished goods in advance from forecasts and complete the final assembly after an order arrives. The Internet also lets information reach all members at the same time, so the supply chain has moved from passing information along in sequence to working together at the same time.

## Customer relationship management (CRM)

The owner of a small shop remembers what each regular customer likes. When a company grows large, customers may contact it by phone, in stores, on the website, and through social media, and the data are scattered across departments. CRM brings together the data from all touch points so that every employee sees the same complete picture of a customer.

[[crm]]

| | Operational CRM | Analytical CRM |
|---|---|---|
| What it does | Serves customers directly | Analyzes customer data |
| Examples | Sales force automation, call centers, marketing automation | Finding high-value customer groups, predicting churn, calculating CLTV |
| Users | Sales, customer service, and marketing staff | Analysts and managers |
| Source of data | Created at the moment of each interaction | Operational CRM and other sources, loaded into a data warehouse |

CRM packages often also include PRM (managing partners such as dealers) and ERM (managing the performance and training of employees whose work relates to customer service).

### A few important measures

**Customer lifetime value (CLTV)**: roughly how much profit this customer can bring over the whole relationship. Suppose a member brings in a gross profit of NT$2,000 a year, stays for 5 years on average, and cost NT$1,500 to win. A simplified calculation gives about 2,000 × 5 − 1,500 = NT$8,500. (In practice, you also need to discount the amounts and consider the retention rate.) Only when you know this number can you judge how much it is reasonable to spend to win a new customer.

**Churn rate**: if there are 1,000 subscribers at the start of the month and 50 of them cancel during the month, the churn rate is 5%. That looks small, but if every month in a year is the same, only about 54% of them will be left (0.95 to the power of 12).

Other measures include the cost per lead, the cost per sale, the number of repeat customers, and the rate of closing sales.

## Why implementation is so hard

| Challenge | Reason |
|---|---|
| High cost and long timeline | Besides the software fee, there are consultants, training, data conversion, and hardware |
| The organization has to change too | Processes, job content, and the responsibilities of departments will all change |
| Switching costs | Once a company adopts one vendor, it is hard to replace that vendor later |
| Cleaning up data | The whole company must agree on definitions of terms such as "customer" and "product" |
| Delayed benefits | Efficiency often falls just after launch and recovers only later |

The newer generation of products is more flexible. Cloud versions lower the initial investment, and products also support mobile devices and add analytics and business intelligence. Social CRM adds customers' interactions on social platforms to the record.

## Common confusions

- **The bullwhip effect and changes in demand**: the key point is that the swings "grow larger the farther upstream you go." Ups and downs in demand alone are not enough.
- **Push and pull**: look at what starts production. If a forecast starts it, it is push. If an actual order starts it, it is pull.
- **Cross-selling and up-selling**: recommending a case to someone buying a phone is cross-selling; recommending a higher-end phone is up-selling.
- **Operational and analytical CRM**: the one that interacts directly with customers is operational; the one that studies the data behind the scenes is analytical.
- **Implementing ERP and changing software**: implementing ERP means deciding again how the company does its work. Technology is only one part of it.

## What has changed since the textbook

- **Supply chain resilience** now gets more attention. The pandemic that began in 2020, the blockage of the Suez Canal in 2021, and geopolitical conflicts showed many companies that JIT was too fragile. They have therefore increased inventory, spread their orders across more suppliers, or moved production closer to their markets. The textbook stresses efficiency; now the risk of disruption has to be weighed as well.
- **A new generation of ERP**: SAP will provide mainstream maintenance for its older Business Suite 7 until the end of 2027, and paid extended maintenance is available until the end of 2030 ([SAP](https://support.sap.com/en/release-upgrade-maintenance/maintenance-information/maintenance-strategy/s4hana-business-suite7.html)). For ERP 6.0 with only enhancement package 5 or lower, mainstream maintenance already ended at the end of 2025 ([SAP Community](https://community.sap.com/t5/enterprise-resource-planning-blogs-by-sap/maintenance-timelines-for-sap-erp-6-0/bc-p/13524568)). Many companies therefore have to decide whether to upgrade or replace their system, which is a real example of switching costs.
- CRM products have added generative AI, for example to summarize calls automatically and draft replies. The benefits still depend on data quality, and companies must also be careful about how far customers' personal data may be used.
