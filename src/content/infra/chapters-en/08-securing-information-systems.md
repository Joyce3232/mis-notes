---
subject: infra
order: 8
summary: Systems are damaged by technical weaknesses, human carelessness, and malicious attacks. Protection depends on controls, risk assessment, policies, and technical tools working together.
keyPoints:
  - Weaknesses come from the openness of the Internet and wireless networks, software vulnerabilities, malware, and careless insiders.
  - A virus has to attach itself to a file and be triggered by a person. A worm can spread across a network on its own.
  - General controls cover the whole information environment. Application controls cover the input, processing, and output of a single application.
  - Risk assessment estimates the expected annual loss as "probability × loss" to decide what to protect first.
  - Public key encryption encrypts with the recipient's public key, and only the recipient's private key can decrypt the result.
sections:
  - Why information systems are vulnerable to attack, error, and abuse
  - The business value of security and control
  - An organizational framework for security and control
  - Tools and technologies for protecting information resources
  - How this course relates to careers
terms:
  - Policies, procedures, and technical measures that prevent unauthorized access, tampering, theft, or physical damage.
  - Methods and procedures that keep assets safe, keep records accurate and reliable, and make sure management standards are followed.
  - A general name for malicious programs such as viruses, worms, Trojan horses, ransomware, and spyware.
  - A malicious program that attaches itself to other programs or files in order to run, and usually needs a user's action to spread.
  - A malicious program that runs independently and copies itself across a network.
  - A program that looks harmless but actually does something unexpected.
  - Malware that locks a computer or its files and demands payment to unlock them.
  - Flooding a server with fake requests so that legitimate users cannot get service.
  - A large group of computers infected with malware and controlled remotely, often used to launch distributed attacks.
  - Pretending to be a legitimate organization, through a website or a message, to trick people into giving away confidential personal data.
  - Sending users to a fake website even when they type the correct address.
  - A wireless network that pretends to be a trusted hotspot in order to capture users' data.
  - Using a weakness in a web page's input field to send malicious query commands to the database.
  - Using a false identity or a made-up situation to trick people into handing over passwords or information.
  - A vulnerability that the software's developers do not yet know about and that has no patch.
  - Controls over the design, security, and use of programs across the whole information environment.
  - Controls over the input, processing, and output of a single application.
  - A policy that states how employees may use the company's information resources and equipment.
  - Planning how to restore computing and communications services after an interruption, with a focus on technology.
  - Planning how the company will resume operations after a disaster, with a focus on business processes.
  - Verifying identity in two different ways, such as a password plus a physical security key.
  - Hardware and software that control traffic into and out of a network and block unauthorized access.
  - A method of encrypting and decrypting with a pair of keys, one public and one private.
  - A data file issued by a trusted third party to prove that a public key belongs to a particular person or organization.
---

An accountant receives an email. The sender appears to be the general manager, and the tone is urgent: "Transfer the money to this account before the end of the day. I'm in a meeting, so don't call me yet." The account is fake, and the email address is different by just one letter. The firewall and the antivirus software were both working normally, but the money still went out.

Many security incidents are not mysterious. They take advantage of how people react when they are in a hurry. That is why half of the protection discussed in this chapter is technology, and the other half is rules and habits.

## Where things can go wrong

Data move between clients, networks, servers, and databases, and every part of the path has weaknesses. Clients may be infected or receive wrong input, networks may be tapped, servers may be attacked, and databases may be copied. The cloud and mobile devices add more parts that the company cannot fully control.

### Malware

| | Must it attach to another file? | How it spreads | Features |
|---|---|---|---|
| Virus | Yes | Usually someone has to open a file or run a program | Infects other programs and files |
| Worm | No | Copies itself across the network | Spreads fast and can clog the network |
| Trojan horse | Disguised as normal software | Users install it themselves | Does not copy itself; often opens the door for other malware |
| Ransomware | Not necessarily | Malicious attachments, websites, or vulnerabilities | Encrypts files and demands a ransom |

### Methods of attack

- **Denial of service (DoS)**: flooding a server with fake requests. When many computers attack at the same time, it is called distributed denial of service (DDoS), and there is often a botnet behind it.
- **Phishing**: using fake websites or fake emails to obtain data by deception. A version aimed at a particular target, with more believable content, is called spear phishing.
- **Pharming**: users type the correct address and are still taken to a fake website.
- **Evil twin**: setting up Wi-Fi with a very similar name at an airport and intercepting the data of people who connect.
- **SQL injection**: typing malicious commands into a field on a web page to make the database give up its data.

### Insiders and software vulnerabilities

Insiders know the systems and have access to them, and the risk they bring is often underestimated. Some act with bad intent, but more are simply careless, for example by lending a password to a coworker. As for software, it is almost impossible to make it completely free of errors. Vendors release patches, but there is always a gap between the time a vulnerability becomes public and the time every company has updated.

## Why security is worth paying for

Security does not bring in revenue directly, so it is often seen as a cost. But a system outage stops business, and a data leak leads to compensation claims and a damaged reputation. The law makes demands too. The textbook introduces three US laws: HIPAA covers medical data, the Gramm-Leach-Bliley Act covers customer data at financial institutions, and the Sarbanes-Oxley Act requires public companies to ensure accurate financial information and internal controls.

Electronic evidence is also becoming more important. Computer forensics means collecting, examining, preserving, and analyzing data on storage media in a way that allows them to be used as evidence in court. Deleted files can often still be recovered.

## Two levels of control

| | General controls | Application controls |
|---|---|---|
| Scope | The whole information environment | A single application, such as the payroll system |
| Types | Software, hardware, computer operations, data security, system implementation, administration | Input, processing, output |
| Examples | Door access to the server room, immediate removal of access when staff leave, separation of duties | Reject the input if hours are over 24; total record counts must match |

Application controls depend on the support of general controls. If anyone can change the payroll program, even the strictest input checks are useless.

## What to protect first: risk assessment

Resources are limited, so a company cannot do everything perfectly. A common calculation is:

**Expected annual loss = probability of occurring within a year × average loss per occurrence**

Take an online store as an example (all the numbers are made up):

[[ale]]

A single phishing incident does not cost the most, but it is very likely to happen, so its expected loss comes first. The company should therefore strengthen training and double-check payments before it considers an expensive backup data center.

This calculation has two limits. Probabilities are hard to estimate accurately. In addition, an event that is extremely rare but could put the company out of business should not be judged by its average alone.

The next step is to write a security policy, which ranks the risks, sets acceptable goals, and explains how to reach them. The acceptable use policy (AUP) is one part of it. Identity and access management sets out who can see which data. For example, a personnel assistant can see basic employee data but cannot see salaries or medical records.

**Disaster recovery** and **business continuity** often appear together. The first deals with technology: where are the backups, and how long will it take to restore the systems? The second deals with the business: when the systems are down, which work should be restored first, and where should employees go to work? Both need regular drills.

Finally, an information systems audit checks whether the controls work, and it lists weaknesses and suggested improvements.

## Technical tools

### Confirming identity

Authentication confirms that "you are who you say you are." Authorization decides "what you are allowed to do." There are three kinds of evidence for authentication: something you know (a password), something you have (a phone, a physical security key, a smart card), and something you are (a fingerprint, a face). Two-factor authentication uses two of these kinds. A password plus a security question still belongs to a single kind, so the protection is limited.

### Keeping intruders out

[[firewall]]

A firewall checks incoming and outgoing traffic against a set of rules. The public web server sits between two firewalls, in an area often called the DMZ. Even if the website is broken into, the attacker still has to get past one more firewall to reach the internal database.

An intrusion detection system constantly watches for suspicious behavior and raises an alarm. Unified threat management (UTM) puts a firewall, VPN, intrusion detection, web filtering, and spam filtering in one set of equipment to lower costs and make management easier. There are products for networks of every size. Wireless networks should use WPA2 or WPA3; the older WEP is easy to break.

### Encryption

In symmetric key encryption, both sides use the same key. It is fast, but the difficulty is how to give the key to the other side safely. Public key encryption solves this problem. Each person has a pair of keys: the public key is open to everyone, and the private key is kept by its owner.

[[public-key]]

So how do you know that the public key on a website really belongs to that bank? This is the job of a digital certificate. A trusted certificate authority (CA) first verifies the owner's identity and then issues a certificate that ties the public key to its owner. The whole arrangement is called public key infrastructure (PKI).

### Keeping systems available

Fault-tolerant systems use duplicate hardware, software, and power supplies to provide service without interruption. Software quality also helps, for example by testing and tracking metrics from the early stages of development. When a company uses the cloud, both sides share the responsibility. The provider protects the infrastructure, but the company is still responsible for protecting its data, and the contract should spell this out.

## Common confusions

- **Viruses and worms**: a virus needs a host file and a human action; a worm can spread by itself.
- **Phishing and pharming**: phishing tricks you into clicking a fake link; pharming can catch you even when you type the correct address.
- **Authentication and authorization**: first confirm identity, then decide on permissions.
- **Which key to encrypt with**: to keep something secret, encrypt with the **recipient's public key**. A digital signature works the other way: sign with the **sender's private key**.
- **Disaster recovery and business continuity**: the first restores systems; the second restores the business.

## What has changed since the textbook

- **SSL is obsolete.** The textbook lists SSL and TLS side by side, but using SSL has not been recommended for a long time. TLS 1.0 and 1.1 were also formally deprecated in 2021, and TLS 1.2 and 1.3 are now the main versions ([RFC 8996](https://www.rfc-editor.org/rfc/rfc8996)). Some people still say "SSL certificate" in conversation, but they actually mean TLS.
- **Post-quantum cryptography**: a powerful enough quantum computer could break the public key algorithms in common use today. In August 2024, NIST in the United States released its first set of quantum-resistant standards, including FIPS 203, 204, and 205 ([NIST](https://csrc.nist.gov/projects/post-quantum-cryptography/pqc-standards)). Companies need to plan for the change.
- **Password policy**: NIST updated its digital identity guidelines in July 2025 ([SP 800-63B-4](https://csrc.nist.gov/pubs/sp/800/63/b/4/final)). The direction is to value length and to check passwords against lists of leaked ones, instead of forcing people to mix in different symbols.
- **Supply chain risk**: in July 2024, a faulty update from a security company caused about 8.5 million Windows devices to fail ([TechCrunch](https://techcrunch.com/2024/07/20/microsoft-says-8-5m-windows-devices-were-affected-by-crowdstrike-outage/)). No hackers were involved. The incident reminds companies that a protective tool can itself become a single point of failure.
- **Generative AI** makes the wording of phishing messages more natural, and it can also imitate voices and video. For the money transfer at the start of this chapter, the most effective protection is still to confirm the request through a different channel.
