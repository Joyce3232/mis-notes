---
subject: build
order: 15
summary: A company that operates across borders has to choose its global strategy first, and only then its organization and systems architecture. Most of the difficulties lie in processes, culture, and coordination; technology comes later.
keyPoints:
  - "An international information systems architecture is developed in this order: global environment, corporate strategy, organizational structure, management and processes, technology platform."
  - The four global strategies are domestic exporter, multinational, franchiser, and transnational, and each one goes with a different systems configuration.
  - "Systems should be divided into three layers: global core, regional, and local. Only a few key systems need to be the same worldwide."
  - Global systems are best introduced through gradual evolution, with cooptation used to bring local units in.
  - Technical challenges include platform integration, connection quality, software localization, and laws on cross-border data.
sections:
  - The main factors driving the internationalization of business
  - Strategic choices for developing a global business
  - Challenges of global information systems and management solutions
  - Issues and technology choices in developing international information systems
  - How this course relates to careers
terms:
  - The basic information systems an organization needs to coordinate worldwide trade and activities.
  - A force in the environment that a business must respond to and that affects its direction.
  - Shared expectations that people in different countries develop because of the media and the Internet.
  - Judging and acting on the basis of narrow personal characteristics, and resisting a shared global culture.
  - The movement of information in any form across national borders.
  - A strategy that keeps activities highly concentrated in the home country and sells the products abroad.
  - A strategy that keeps finance and control in the home country and spreads production, sales, and marketing across other countries.
  - A strategy in which a product is designed, financed, and first produced in the home country, after which the company relies on local people to produce and market it and to manage human resources.
  - A strategy that manages value-adding activities on a global scale. There is no single national headquarters; there are several regional headquarters and perhaps a world headquarters.
  - Systems that are developed and operated entirely at the home base.
  - Systems that are developed at the home base and handed over to autonomous units abroad to operate.
  - Systems for which each foreign unit designs its own solutions.
  - Systems that all units develop and operate together in an integrated and coordinated way.
  - Systems that support functions absolutely vital to the organization and need to be the same worldwide.
  - Letting opponents take part in design and implementation without giving up the direction of the change.
  - The process of converting software so that it can be used in another language and with another culture's habits.
---

A Taiwanese bicycle company has a factory in Vietnam and sales companies in the Netherlands, Germany, and the United States. Each place has its own system: Vietnam uses local accounting software, the Netherlands and Germany each use a different ERP system, and the United States uses spreadsheets. The general manager asked, "How much inventory does the whole company have right now?" Nobody could answer within a day.

"Then let's move everyone to the same system." It sounds simple. But invoice rules in the Netherlands differ from those in Taiwan, colleagues in Vietnam cannot read an English interface, and the US company worries that headquarters will want to control everything from now on. Most of what makes global systems hard is in these few sentences.

## Start with the environment: what pushes and what blocks

| Factors that drive globalization | Examples |
|---|---|
| General cultural factors | Global communication and transportation technologies, global culture, shared social norms, political stability, a global knowledge base |
| Specific business factors | Global markets, global production and operations, global coordination, a global workforce, global economies of scale |

| Factors that block it | Examples |
|---|---|
| General | Particularism, different social expectations, different laws and privacy rules |
| Specific | Different standards for EDI, email, and telecommunications; uneven network reliability; differences in data transfer speed; a lack of skilled consultants |

Transborder data flow is especially sensitive. Many countries restrict personal data from leaving the country, so "keep all the data at headquarters" is sometimes simply illegal. Currency movements matter too: when the exchange rate changes, a production site that used to be cheap may no longer be worthwhile.

## The order for developing the architecture

[[intl-arch]]

Technology comes last. A company that buys systems before it has settled on a strategy can easily end up with something that does not fit. In practice, many companies add one more system every time they acquire another firm, and after a while they have a patchwork.

## Four global strategies

| Business function | Domestic exporter | Multinational | Franchiser | Transnational |
|---|---|---|---|---|
| Production | Centralized | Dispersed | Coordinated | Coordinated |
| Finance and accounting | Centralized | Centralized | Centralized | Coordinated |
| Sales and marketing | Mixed | Dispersed | Coordinated | Coordinated |
| Human resources | Centralized | Centralized | Coordinated | Coordinated |
| Strategic management | Centralized | Centralized | Centralized | Coordinated |

- **Domestic exporter**: most companies start here, with their activities concentrated in the home country.
- **Multinational**: financial control stays in the home country, while production and marketing are adjusted to local markets.
- **Franchiser**: products and processes are designed in the home country and then copied to other places, as fast-food chains do.
- **Transnational**: the whole world is treated as one market, and each activity is done where it fits best. The textbook believes that very few companies have truly achieved this.

Different strategies call for different systems configurations.

| Strategy | Main systems configuration |
|---|---|
| Domestic exporter | Centralized: a team in the home country develops and operates everything |
| Multinational | Decentralized: each country develops its own systems, and only a few, such as financial reporting, are shared |
| Franchiser | Duplicated: one system is developed in the home country and copied to other places |
| Transnational | Networked: all units develop systems together and integrate them through networks |

## Management: getting each country to cooperate

The textbook lists five typical problems in managing global systems: agreeing on common requirements, changing local processes, coordinating development, coordinating software releases, and getting local users to give their support.

The solution can be divided into four steps:

1. **Define the core processes**. Identify about ten processes that are truly critical, see which unit does each one best, and use that unit as the model.
2. **Decide which systems to standardize**. The fewer, the better.

[[core-systems]]

3. **Choose gradual evolution**. Replacing everything at once can easily fail, and working in scattered pieces lacks direction. A better way is to start with a clear five-year vision and then complete it piece by piece.
4. **Explain the benefits clearly**. These include better management and coordination, smoother production and supply, the ability to serve global customers, and more efficient use of funds.

For local units that resist, the textbook recommends **cooptation**: let them take part in design and implementation, but do not give up the overall direction. There are two ways to do this. One is to have each country unit take charge of developing one transnational application, use it at home first, and then extend it to other countries, which creates the feeling that "we made this." The other is to set up transnational centers of excellence. Teams with members from several countries take charge of the specifications, requirements, analysis, design, and testing for certain key processes, then hand the result to local units to implement. Relying purely on orders often produces cooperation only on the surface.

## Technical issues

- **Platforms and integration**: operating systems, databases, and legacy systems all differ, so data standards have to be unified. For example, everyone must agree in advance on when the fiscal year begins.
- **Connectivity**: the public Internet does not guarantee service quality, and networks in some countries are expensive or unstable. Many companies send sensitive data over private networks; others use VPNs.
- **Software localization**: this goes beyond translating text. It also covers dates, currencies, layout direction, local regulations, and the way people are used to working.
- **Common applications**: ERP, EDI, email, and video collaboration are the systems most often shared worldwide.

The bicycle company at the start of the chapter could do this. First, it unifies product numbers and inventory (core systems). The Netherlands, Germany, and Vietnam keep their own tax modules (local systems). The two sales companies in Europe share one customer service system (a regional system), and a center of excellence staffed by people from both companies defines the customer service process.

## Common confusions

- **Multinational and transnational**: a multinational still has a clear home-country headquarters, and each country runs its own operations; a transnational coordinates everything on a global scale.
- **Duplicated and centralized**: both are developed in the home country. Centralized systems are also operated there, while duplicated systems are handed to units abroad to operate.
- **Cooptation and concession**: cooptation invites the other side to take part, but the goal of the change stays the same.
- **Translation and localization**: translation changes only the words; localization also covers formats, regulations, and cultural habits.
- **Is it better to have more global core systems?** Quite the opposite. The textbook recommends keeping them to a minimum.

## What has changed since the textbook

- **Data localization and cross-border rules have increased**. China's Personal Information Protection Law took effect in November 2021, and some of the rules on cross-border transfers were relaxed in March 2024 ([Hunton](https://www.hunton.com/privacy-and-cybersecurity-law-blog/2024/03/27/new-era-of-regulation-for-cross-border-transfers-in-china/)). Transfers between the EU and the United States currently rely on the Data Privacy Framework, which the EU's General Court upheld in September 2025 ([eucrim](https://eucrim.eu/news/general-court-confirms-adequacy-of-us-data-protection/)). When a company designs a global system, the country where its data are stored is now an architecture question.
- **The direction of globalization is more complicated**. The pandemic, geopolitics, and export controls have led many companies to rearrange their supply chains. The driving factors in the textbook cannot be viewed in terms of cost alone.
- **The connectivity gap is still large**: in 2025, 5G covered 84% of the population in high-income countries but only 4% in low-income countries ([ITU, 2025](https://www.itu.int/en/mediacentre/Pages/PR-2025-11-17-Facts-and-Figures.aspx)).
- Cloud services have made it easy for every country to use the same software, but differences in processes and legal issues have not gone away as a result.
