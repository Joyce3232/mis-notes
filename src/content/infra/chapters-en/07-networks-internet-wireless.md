---
subject: infra
order: 7
summary: Modern networks rest on client/server computing, packet switching, and TCP/IP. Wireless and sensing technologies have extended networks from computers to everyday objects.
keyPoints:
  - The three key technologies of today's corporate networks are client/server computing, packet switching, and TCP/IP.
  - "TCP/IP has four layers: the application layer, the transport layer, the Internet layer, and the network interface layer."
  - DNS matches domain names that people can read with IP addresses. Its structure looks like an upside-down tree.
  - By range, networks are divided into local area, campus area, metropolitan area, and wide area networks.
  - "Each wireless technology has its own use: Wi-Fi for getting online, Bluetooth for connecting accessories, RFID for tracking items, NFC for contactless taps at close range, and sensor networks for collecting data about the environment."
sections:
  - The parts of a telecommunications network and its key technologies
  - Types of networks
  - How the Internet works and how it supports communication and e-commerce
  - Technology standards for wireless networking, communication, and Internet access
  - How this course relates to careers
terms:
  - A device that connects parts of a network and can send data to a chosen destination on the same network.
  - A communications processor that forwards packets between different networks and sends data on to the right address.
  - Cutting a message into small packets, sending each one along whatever path is free, and putting them back together at the destination.
  - A set of rules for how information travels between two points in a network.
  - The shared set of protocols of the Internet, which lets computers with different hardware and software communicate.
  - A network that covers about 500 meters, such as one office or one floor.
  - A network that covers a large geographic area, such as one that crosses national borders.
  - The range of frequencies a channel can hold; in practice, the word is often used to mean transmission capacity.
  - A company that has a permanent connection to the Internet and sells access to customers.
  - The numeric address of each device on a network.
  - A hierarchical system that matches domain names with IP addresses.
  - The newer version of the protocol, which uses 128-bit addresses to solve the shortage of IPv4 addresses.
  - Sending voice over an IP network by means of packet switching.
  - A secure private connection built over a public network with encryption and tunneling.
  - The view that network operators should treat all lawful traffic equally.
  - Improving the content and structure of a website so that it ranks higher in search results and gets more visitors.
  - Letting a search engine understand what the user really wants to find, beyond just matching keywords.
  - The 802.11 family of standards for wireless local area networks.
  - A standard for small personal area networks within about 10 meters, often used to connect accessories.
  - Using tags that contain a chip and an antenna to send identification data over a short distance.
  - Wireless communication over a distance of only a few centimeters, often used for contactless payment.
  - Large numbers of connected wireless devices that monitor many points in the physical environment.
  - Giving objects sensors and network connections so that they can send and receive data.
---

You type a web address into a browser and press Enter, and the page appears in less than a second. A lot happens in that second. The address is looked up and turned into a string of numbers. Your request is cut into small pieces, each piece travels its own way, and the pieces are put back together at the other end. Then the same process runs again in the opposite direction.

Once you understand this process, you can see why a company chooses fiber optics or wireless, why it sets up a VPN, and why a logistics company puts tags on its boxes.

## What a network is made of

The simplest network has two or more computers, network interfaces, a connection medium, and a network operating system, plus a hub or a switch. A router is needed only to connect to other networks. The difference between the three devices is often tested: a **hub** sends data to every connected device, a **switch** sends data only to the chosen destination, and a **router** forwards data between different networks.

Today's corporate networks are built on three key technologies.

**Client/server computing**: as Chapter 5 explained, clients and servers share the work. The servers also manage the network's resources.

**Packet switching**: the traditional telephone uses circuit switching. During a call, the whole line is reserved for you, and it sits empty even when nobody is speaking. Packet switching cuts data into small packets, and each packet finds its own available path, so the lines can be shared.

[[packet-switch]]

**TCP/IP**: computers of different brands can communicate because they follow common rules. TCP sets up the connection, puts packets in order, and confirms that they arrived. IP delivers the packets to the right address.

[[tcpip]]

When data are sent, they pass down through the four layers. On the receiving computer, they pass up through the layers and are restored to their original form.

## How big a network is

| Type | Range | Examples |
|---|---|---|
| Local area network (LAN) | Within about 500 meters | An office, one floor, one building |
| Campus area network (CAN) | Within about 1,000 meters | A university campus, a factory site |
| Metropolitan area network (MAN) | A city or metropolitan area | A city government linked to its district offices |
| Wide area network (WAN) | A region, several continents, or the whole world | The internal network of a multinational company |

Transmission media include twisted pair wire, coaxial cable, fiber optic cable, and radio waves. Fiber optic cable carries signals as light. It is fast and resists interference, so it is often used for backbone networks, but it costs more to install. Speed is usually given in bits per second (bps). The greater the bandwidth, the more data can be sent.

## How the Internet works

### Addresses and names

Every device on the Internet has an IP address. IPv4 uses 32 bits and can produce only about 4.3 billion addresses, which stopped being enough long ago. IPv6 uses 128 bits, and its addresses will almost never run out.

Numbers are hard to remember, so we have the Domain Name System (DNS). It is like an upside-down tree. The root domain is at the top, followed by top-level domains and second-level domains, with hosts at the very bottom.

[[dns-tree]]

Read a web address from right to left. `tw` is the top-level domain, and as you move left through `example.com.tw`, each level narrows the range.

### Who is in charge

Nobody owns the Internet. However, several organizations set policies and standards: the IAB defines the overall architecture, ICANN manages the Domain Name System, and the W3C sets standards for web pages.

Net neutrality is a dispute discussed in the textbook: may operators charge different fees and offer different speeds for different content? Supporters of neutrality worry that large companies could buy a "fast lane" and that small websites would suffer. Opponents think that heavy users should pay more, so that operators have the money to upgrade their equipment.

### How businesses use it

| Service | Use | Benefit to the business |
|---|---|---|
| Email and instant messaging | Written communication | Fast, and leaves a record |
| VoIP | Sending voice over an IP network | Saves long-distance charges; voice and data share one network |
| Unified communications | Bringing voice, messaging, and video conferencing together | Less switching between tools |
| VPN | Building an encrypted tunnel over a public network | Staff can connect safely to the company from outside, at a lower cost than a private line |

### Web pages and search

Web pages are written in HTML, sent over HTTP, and located by URL. A search engine first uses programs to crawl web pages and build an index, and then ranks the pages by relevance. Google's best-known early method was PageRank: if many important pages link to you, you are more important too.

This is why companies care about search engine optimization (SEO). Web 2.0 refers to interactive web pages where users can create content, such as blogs, wikis, and social networking sites.

## The wireless world

| Technology | Approximate range | Typical uses |
|---|---|---|
| Cellular networks (4G/5G) | Wide, depending on base stations | Mobile Internet, connected cars |
| Wi-Fi (802.11) | Tens of meters | Homes, offices, coffee shops |
| Bluetooth | About 10 meters | Earphones, keyboards, watches |
| RFID | A few centimeters to tens of meters | Tracking boxes, door access, libraries |
| NFC | A few centimeters | Contactless payment, transit cards |
| Wireless sensor networks | Depends on nodes passing data along | Monitoring bridges, farmland, and air quality |

There are two kinds of RFID tags. **Active** tags carry their own battery; they can be read from farther away but cost more. **Passive** tags have no battery and are powered by the reader's radio waves; they are small and cheap. Compared with bar codes, RFID does not need to be lined up with a reader, can read many items at once, and can hold more data. It also costs more, so the tags are often put on pallets or valuable goods.

When these sensing technologies are connected to the Internet, they become the Internet of Things (IoT). A refrigerated truck that reports its temperature every minute and alerts the driver as soon as it goes over the limit is turning the state of the physical world into input for an information system.

## Common confusions

- **Switches and routers**: use a switch within one network and a router between networks.
- **The Internet and the World Wide Web**: the Internet is the underlying network, and the World Wide Web (the Web) is one service that runs on it. Email also runs on the Internet, but it is not part of the Web.
- **Which way DNS works**: the user types a domain name, and DNS finds the matching IP address.
- **RFID and NFC**: NFC is based on RFID technology. Its range is shorter, and two devices can exchange data in both directions.
- **Bandwidth and speed**: bandwidth is the capacity of the channel. Actual speed also depends on congestion, the signal, and the server.

## What has changed since the textbook

- **5G is now in commercial use.** When the textbook was written, 5G was still being developed. The International Telecommunication Union estimates that in 2025, 5G covers 55% of the world's population. The figure is 84% in high-income countries and only 4% in low-income countries ([ITU, 2025](https://www.itu.int/en/mediacentre/Pages/PR-2025-11-17-Facts-and-Figures.aspx)).
- **Wi-Fi 7**: the Wi-Fi Alliance began certification in January 2024. It uses the 2.4, 5, and 6 GHz bands ([Wi-Fi Alliance](https://wi-fi.org/news-events/newsroom/wi-fi-alliance-introduces-wi-fi-certified-7)).
- **Net neutrality**: the rules that the US FCC restored in 2024 were struck down by a federal appeals court in January 2025 ([NPR](https://www.npr.org/2025/01/03/nx-s1-5247840/net-neutrality-fcc-struck)).
- **Search**: PageRank has since gone through many changes, and Google still lists it among its core ranking systems ([Google's explanation](https://developers.google.com/search/docs/appearance/ranking-systems-guide)). Search results have also begun to show AI summaries directly. Users may not click through to a website, so the practice of SEO is affected.
- Twitter, which the textbook mentions many times, was renamed X in 2023.
