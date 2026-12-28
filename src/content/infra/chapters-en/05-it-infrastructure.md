---
subject: infra
order: 5
summary: IT infrastructure is the technology platform that a whole company shares. It has evolved from mainframes to the cloud, and managing it is mainly about flexibility, cost, and governance.
keyPoints:
  - Infrastructure can be seen as a set of technologies or as a set of services. The second view does more to explain its business value.
  - The five stages of evolution are mainframes and minicomputers, personal computers, client/server architecture, enterprise computing, and cloud and mobile computing.
  - The forces driving this evolution are Moore's Law, the Law of Mass Digital Storage, Metcalfe's Law, falling communication costs, and technology standards.
  - Cloud services are divided into IaaS, PaaS, and SaaS. They can be deployed as public, private, or hybrid clouds.
  - Total cost of ownership (TCO) is far higher than the purchase price. Training, maintenance, and downtime all have to be counted.
sections:
  - What IT infrastructure is, how it evolved, and what drives it
  - The components of IT infrastructure
  - Trends in computer hardware platforms
  - Trends in computer software platforms
  - Challenges of managing IT infrastructure, and how to solve them
  - How this course relates to careers
terms:
  - Splitting computing work between clients and servers that are connected by a network.
  - An arrangement that spreads work over several levels of servers according to the kind of service.
  - The observation that the number of components that fit on a chip doubles at regular intervals.
  - The claim that the value of a network grows with the square of the number of its users.
  - Old transaction processing systems that are still in use, most of them built on mainframes.
  - Employees using their own mobile devices to do company work.
  - Using the principles of quantum physics to represent and process data, with the ability to be in more than one state at the same time.
  - Making computing resources available without the limits of their physical setup, for example by running several virtual machines on one server.
  - Using shared, virtualized computing resources over a network and paying according to use.
  - Renting processing, storage, and network resources from a cloud provider and installing your own software on them.
  - Using the environment and tools supplied by a cloud provider to develop your own applications.
  - Using applications hosted by a provider directly over the network.
  - Keeping core work on the company's own equipment and using a public cloud for the rest or for peak demand.
  - Processing some of the data close to where they are produced, to reduce delay and the amount sent over the network.
  - Designing, using, and disposing of equipment in ways that harm the environment as little as possible.
  - Software developed by a community, whose source code anyone can obtain and modify for free.
  - Building application systems from a set of independent services that can communicate with one another.
  - Combining two or more online applications to create a new service that is worth more than the originals.
  - A formal contract between a customer and a service provider that states their responsibilities and the level of service.
  - The ability of a system to serve more users without breaking down.
  - The full cost of owning technology resources, including purchase, training, maintenance, downtime, and space and energy.
---

On New Year's Eve, a ticketing website that normally has only a few thousand users online is hit by several hundred thousand at the moment tickets go on sale. If the company buys servers for the highest peak, they sit idle for 364 days a year. If it buys for normal traffic, the site is sure to crash on the day of the sale.

This is a typical infrastructure problem: how much to spend, how much capacity to prepare, and whether to buy it or rent it from someone else. This chapter first looks at how infrastructure developed into what it is today, and then at how to make these decisions.

## What is infrastructure?

There are two ways to look at infrastructure. The first treats it as a list of hardware and software. The second treats it as services provided to the whole company, including computing platforms, telecommunications, data management, application software, facilities management, IT management, standards, education and training, and research and development.

The textbook prefers the second. On a list, a computer that costs NT$30,000 shows no obvious value. Seen as a service, it lets a salesperson check stock and quote prices at any time, and the value becomes clear.

## Five stages of evolution

[[infra-eras]]

These stages overlap. When a new stage appears, the old one does not vanish. Many banks still run their core accounts on mainframes. Systems like these are called legacy systems, and replacing them is both risky and expensive.

Client/server architecture splits the work between clients and servers. With only two tiers, the client connects directly to one server. Large websites use more tiers, each responsible for one kind of work, so that machines can be added to a single tier when it gets too busy.

[[n-tier]]

## The forces behind the evolution

| Force | What it says | Effect on businesses |
|---|---|---|
| Moore's Law | The number of components on a chip doubles at regular intervals | The same money buys more computing power |
| Law of Mass Digital Storage | The amount of data that 1 US dollar can store doubles about every 15 months | Companies can "afford to keep" data, which makes big data possible |
| Metcalfe's Law | The value of a network grows with the square of the number of users | The more users there are, the more worthwhile it is to join |
| Falling communication costs | The cost of going online and sending data drops quickly | Systems can reach beyond the company and connect to the outside |
| Technology standards | Rules for how products work together | Products of different brands can work together, and prices fall |

Moore's Law is often stated as "computer speed doubles every 18 months" or "prices halve every 18 months." The textbook makes a point of warning that Moore himself never said any of the popular versions. What he discussed in 1965 was the number of components on a chip. He first estimated that it would double about every year, and in 1975 he changed this to about every two years.

## Seven components

Infrastructure is made up of seven parts, and they need to fit together when you buy and maintain them: computer hardware platforms, operating system platforms, enterprise software applications, data management and storage, networking and telecommunications platforms, Internet platforms, and consulting and system integration services.

The last item is easy to overlook. A new system has to be connected to legacy systems, and this usually takes outside consultants to help with integration and training.

## Hardware trends: from owning to renting

**Virtualization** lets one physical server run several virtual machines at the same time. Without it, servers often use only 10% to 20% of their capacity. Virtualization is also the technical foundation of cloud computing.

**Cloud computing** has five characteristics: users serve themselves, resources can be reached over the network from anywhere, resources are pooled and shared, capacity can grow or shrink quickly, and charges depend on use. The ticketing website at the start of the chapter is a good match: it can add machines an hour before the sale and give them back when it is over.

[[cloud-models]]

| | Public cloud | Private cloud | Hybrid cloud |
|---|---|---|---|
| Who manages it | The cloud provider | The company itself, or a dedicated hosting provider | Both are used |
| Main advantages | Nothing to buy, very flexible | More control, easier to comply with regulations | The core stays in-house, and peaks go to the public cloud |
| Main concerns | Data security, dependence on the provider | High initial investment | Integration and management are more complicated |
| Suitable for | Start-ups, demand that changes a lot | Highly regulated organizations such as banks and hospitals | Large companies |

**Edge computing** processes data where they are produced. Factory cameras generate a large number of images every second, and sending them all to a distant cloud is too slow and too expensive. The factory therefore checks for abnormal images on site first and uploads only the results.

Other trends include the mobile platform, the consumerization of IT and bring your own device (BYOD), quantum computing, energy-saving green computing, and high-performance and power-saving processors (multicore processors, for example). Together with virtualization, cloud computing, and edge computing, the textbook lists eight hardware trends in all. BYOD is convenient for employees, but it makes security harder for the information systems department to control.

## Software trends

- **Open source**: Linux is the best-known example. The software can be obtained for free, but maintenance and support still cost money.
- **Web technologies**: Java, HTML5, JavaScript, Python, and others let programs run on different platforms.
- **Web services and service-oriented architecture**: common standards such as XML let the systems of different companies work together. This is how a travel website can show fares from several airlines at once.
- **Software outsourcing and cloud services**: there are three sources, namely software packages, outsourced development, and cloud-based software services.

When a company uses an outside service, it should sign a service level agreement (SLA) that clearly states availability, response time, responsibility for security, and how the contract can be ended.

## Management: spending money the right way

**Scalability**: a system must be able to grow with demand, without interrupting service.

**Governance**: should purchasing be centralized, or should each unit decide for itself? How should the costs be shared? These questions belong to IT governance, covered in Chapter 2.

**Total cost of ownership (TCO)**: buying the hardware and software usually accounts for only about 20%. The other 80% comes from installation, training, support, maintenance, infrastructure, downtime, and space and energy.

Here is an invented example. A company spends NT$3 million on the hardware and software for a system. If the purchase is only 20% of the TCO, the total cost over the whole period of use is about NT$15 million. The textbook also mentions that for a single personal computer, the TCO can be as much as three times the purchase price. To save money, then, look first at how to reduce support and downtime. This may work better than bargaining for a lower price.

**How much to invest**: the textbook suggests considering six factors: market demand for your services, the company's strategy, its IT strategy and current costs, an assessment of new technologies, the services competitors offer, and competitors' investment in infrastructure.

## Common confusions

- **IaaS, PaaS, and SaaS**: look at what the user still has to manage. Renting machines and installing your own software is IaaS, writing programs on a platform is PaaS, and opening a browser and starting work is SaaS.
- **Virtualization and the cloud**: virtualization is a technology; the cloud is a way of providing services with that technology. A company can use virtualization without moving to the cloud.
- **Cloud computing and edge computing**: the two are often used together. The edge handles real-time processing, and the cloud handles central storage and analysis.
- **How Metcalfe's Law is worded**: the textbook describes the growth as "exponential," but the original claim is that value is proportional to the square of the number of users. In mathematics, that is not an exponential function. In an exam, you can write "square."
- **Purchase cost and TCO**: cheap equipment does not always mean a low total cost.

## What has changed since the textbook

- Shrinking transistors is getting harder and harder. Some researchers believe that future gains in performance will have to depend more on software, algorithms, and specialized hardware ([Leiserson et al., 2020](https://doi.org/10.1126/science.aam9744)). The graphics processing units (GPUs) used to train AI are an example of specialized hardware.
- The electricity used by data centers has become a new management issue. The International Energy Agency estimates that data centers around the world used about 415 terawatt-hours (TWh) in 2024, or about 1.5% of global electricity use. In its base case, the figure reaches about 945 TWh in 2030 ([IEA, 2025](https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai)).
- The risk of depending on the cloud is getting more attention. In July 2024, a faulty update from one security company caused about 8.5 million Windows devices to fail, affecting airlines, hospitals, and banks ([TechCrunch](https://techcrunch.com/2024/07/20/microsoft-says-8-5m-windows-devices-were-affected-by-crowdstrike-outage/)). When you evaluate suppliers, count heavy dependence on one of them as a risk too.
