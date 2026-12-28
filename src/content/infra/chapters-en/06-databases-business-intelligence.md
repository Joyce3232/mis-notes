---
subject: infra
order: 6
summary: Databases let a company manage its data centrally and reduce duplication. Data warehouses, big data tools, and methods of analysis then turn the data into a basis for decisions.
keyPoints:
  - "The traditional file environment has several problems: data redundancy and inconsistency, program-data dependence, lack of flexibility, poor security, and difficulty in sharing data."
  - A relational database stores data in tables and links them with primary keys and foreign keys. The basic operations are select, join, and project.
  - Designing a database involves entity-relationship diagrams, normalization, and referential integrity.
  - Big data is often described by its volume, velocity, and variety. Veracity and value were added later.
  - Data quality and data governance determine whether the results of an analysis can be trusted.
sections:
  - Problems of managing data in a traditional file environment
  - Database management systems and relational databases
  - Tools that use databases to improve performance and decision making
  - Information policy, data administration, and data quality
  - How this course relates to careers
terms:
  - One piece of data made up of characters, such as a name or a date of birth.
  - A set of related fields that describe the same entity.
  - A person, place, thing, or event about which information is to be recorded.
  - A feature or quality that describes an entity.
  - Having the same data in several files, which wastes space and easily leads to inconsistency.
  - Software that manages data centrally and gives applications access to them.
  - A database that represents data in two-dimensional tables, which are related through shared fields.
  - The field that uniquely identifies a record.
  - A field in one table that is used to look up related data in another table.
  - The standard data manipulation language for relational databases.
  - Splitting complex groups of data into small, stable tables to reduce redundancy and many-to-many relationships.
  - Rules that make sure related tables stay consistent with one another.
  - A diagram that shows how the entities in a database are related.
  - A system with a more flexible data model, suited to large amounts of data spread over many machines.
  - A distributed ledger that lets the members of a network create and verify records of transactions without a central authority.
  - Data sets so large, so varied, and produced so fast that traditional databases have trouble handling them.
  - A database that brings together current and historical data from different systems for analysis and decision making.
  - A subset of a data warehouse, built for a particular subject or group of users.
  - A place that stores large amounts of structured and unstructured data in their original format.
  - An open source framework that splits large amounts of data among many inexpensive computers for parallel processing.
  - A method of analysis that looks at the same data from several dimensions.
  - Finding hidden patterns and relationships in large amounts of data and using them to predict behavior.
  - Policies and procedures for managing the availability, usability, integrity, and security of data.
  - Finding and correcting data that are wrong, incomplete, badly formatted, or duplicated.
---

A customer moves house and calls the bank to update the address. The credit card department makes the change, but the mortgage department keeps sending bills to the old home. The bank does not lack data. It has stored the same person's address several times and has changed only one of the copies.

Databases were first invented to solve problems like this. Only when the data are in good order does it make sense to use them to predict which customers will leave or how much stock to reorder.

## How data are organized

[[data-hierarchy]]

A record describes one entity, such as a customer. Its fields record the attributes of that entity, such as name and address.

In the early days, each department built its own files and programs. Over time, five problems appeared:

| Problem | What it means | Example from the bank |
|---|---|---|
| Data redundancy and inconsistency | The same data are stored in many copies, and the copies differ | Two departments have different addresses |
| Program-data dependence | When the data format changes, the programs have to change too | The postal code gets longer, and every program has to be rewritten |
| Lack of flexibility | Unplanned questions are hard to answer | Finding out "how many mortgage customers also have our credit card" takes two weeks |
| Poor security | Nobody knows who has viewed or changed the data | A former employee can still open the files |
| Difficulty in sharing | The files of different departments are not connected | Customer service cannot see the wealth management records |

## Relational databases

A database management system (DBMS) stands between the applications and the physical files. Users see the logical view (what the data look like) and do not need to know the physical view (which disk they are stored on).

A relational database keeps data in tables. Each row is a record, and each column is an attribute. The field that uniquely identifies each row is called the primary key. When the primary key of another table is placed in this one, it becomes a foreign key, and the two tables can then be linked.

A small example shows the three basic operations. The two tables at the top, "Ingredients" and "Suppliers," are linked by the supplier number:

[[rel-ops]]

- **Select**: pick out the **rows** that meet a condition.
- **Join**: combine two tables using a field they share.
- **Project**: keep only the **columns** you need.

A database has three more capabilities: data definition (creating tables and fields), a data dictionary (recording the meaning and format of each field), and a data manipulation language, the most widely used of which is SQL.

## Designing a database

Start by drawing an entity-relationship diagram and finding the "one-to-many" relationships. The figure below uses a chain of drink shops as an example. The end with three prongs means "many."

[[er-orders]]

"Order" and "Drink" start out as many-to-many: one order can include several drinks, and one drink can appear in several orders. Adding an "Order detail" between them splits this into two one-to-many relationships. This process of breaking complex groups into small tables is called normalization.

Referential integrity makes sure the links do not break. If drink number D09 appears in an order detail, for example, D09 must exist in the drink table. Before you can delete D09, you have to deal with the records that use it.

When the amount of data is extremely large or the format keeps changing, a nonrelational (NoSQL) database can be used instead. Its structure is more flexible, and it is easy to spread over many machines. Blockchain is another approach. Records of transactions are stored across many participants and are hard to change once written. It suits situations that need shared trust but have no central authority.

## The five Vs of big data

The textbook defines big data with the first three Vs. The last two are common additions in industry and teaching. Either version may appear in an exam.

| Characteristic | What it means | Example |
|---|---|---|
| Volume | The amount of data often reaches petabytes (PB) or exabytes (EB). (1 PB is about 1,000 TB; the textbook sets no exact threshold.) | Card taps from transit cards across Taiwan |
| Velocity | Data are produced, and have to be processed, very quickly | A credit card transaction has to be checked for fraud within seconds |
| Variety | Structured, semistructured, and unstructured data exist side by side | Transaction tables, web logs, photos, audio recordings |
| Veracity | Whether the data can be trusted and whether they contain noise | Online reviews may be written by fake accounts |
| Value | Whether the data can be turned into useful decisions | Spotting early signs that customers will leave, and acting in time to keep them |

A large volume does not mean high value. Analyzing a lot of data without being able to answer any business question only adds cost.

## The infrastructure for business intelligence

[[bi-infra]]

| Tool | What it stores | Suitable for |
|---|---|---|
| Data warehouse | Current and historical data that have been cleaned and organized | Regular reports and analysis for the whole company |
| Data mart | A small part of the warehouse on one subject | A single department |
| Data lake | Raw data that have not been organized yet | Exploration by data scientists |
| Hadoop | Large amounts of data split over many computers | Parallel processing of unstructured data |
| In-memory computing | Data held directly in main memory | Analysis that needs answers very quickly |

Once you have data, you also need methods of analysis. **OLAP** answers multidimensional questions such as "How much of this product did we sell in this region in this quarter?" Users have to know what they want to ask. **Data mining** finds patterns in the data that nobody knew about beforehand. It commonly gives five kinds of results:

- Associations: people who buy potato chips often buy cola at the same time.
- Sequences: after buying a house, people often buy a refrigerator within two weeks and an oven within a month.
- Classification: use known groups to decide which one a new customer belongs to.
- Clustering: there are no groups to begin with, and the system finds groups of similar items.
- Forecasting: estimate future values.

Text mining handles text such as emails and reviews. Web mining analyzes the content of web pages, the structure of their links, and records of how they are used.

## Data governance and quality

Besides technology, a company needs an information policy that states who may view, change, and share data. The data administration department is responsible for policy and planning, and the database administration department is responsible for technology and maintenance.

Data quality problems often come from input errors or from different formats in different systems. A common approach is to do a data quality audit first and then carry out data cleansing. If poor-quality data go into a model, the results cannot be trusted, however advanced the model is.

## Common confusions

- **Select and project**: select picks "rows"; project picks "columns."
- **Primary key and foreign key**: the same number is a primary key in its own table and a foreign key when it is placed in another table.
- **Data warehouse and data lake**: a warehouse organizes data before storing them. A data lake stores the raw data first and organizes them when they are needed.
- **Classification and clustering**: with classification, the categories are known in advance; with clustering, they are not.
- **OLAP and data mining**: OLAP answers the questions you ask; data mining helps you find relationships you had not thought of.

## What has changed since the textbook

- Relational databases have not been replaced. After reviewing about twenty years of development, two database scholars concluded that the relational model and SQL are still the mainstream and that they absorb the strengths of other approaches ([Stonebraker and Pavlo, 2024](https://doi.org/10.1145/3685980.3685984)).
- The line between data warehouses and data lakes has become blurred. Many cloud products combine the two, often under the name lakehouse. Hadoop, which the textbook mentions often, is an older technology, and new projects tend to use cloud data platforms instead.
- Generative AI is often combined with vector search, which first finds the relevant passages in company documents and then lets the model answer. This makes data quality and access rights even more important: if a document is wrong, the answer will be wrong too.
