### BEWARE: From now the bi-weekly meetings are on Tuesdays 17hrs CET, 8 AM PT and 9 AM MT.

Topics:

* Action points [Aug 29](https://github.com/keri-foundation/market-community/wiki/KFMCA-Meeting-Aug-29-2024-%E2%80%90-report-&-action-points), still open:
 - KIPS; not urgent, not important

* Action points [Sept 12](https://github.com/keri-foundation/market-community/wiki/KFMCA-Meeting-Sept-12-2024)

### Daniel Hardman's X509 enhancement idea

Daniel responded to an e-mail of Henk: He has not yet written an article about it. He plans to do this. 

Ed Eykholt mentioned that the metaphore "horsepower" for describing the strength of cars a century ago, might be too blunt to describe how X509 compares to KERI. Henk wants to wrap the new world (KERI) in a understandable coating for most people (X509). Ed thinks that Daniel wants to help bridge X509-based credentials with the help of LEI and vLEI validation.


* Who wants to organize the first KERI-only satellite meeting attached to a bigger event somewhere?
  - [x] Action: Randy thinks of events in the Telecom sector that we could use to attach KERI-specific sub-meetings.
        Mobile World Congress (you would sit on a panel first). Henk mentions leaning on to a bigger congress but organizing a meeting away from the venue (in a certain hotel) before, after, or in the evening (people are tired?)
Erwin says first has to be clear which business processes you are going to solve specifically/uniquely with KERI. Henk mentions that this list of issues solvable is a way to attract people to a sub-meeting.

Think of IIW or DICE and then 1 day or 1/2 day attached to this event.

Ed Eykholt thinks that Cyber security events are more appropriate than Identity & Access Management events. He also thinks of industry verticals where there is unmet? pain. Could get a stand there?

* Value proposition independent of the industry - [last meeting worked out](https://github.com/keri-foundation/market-community/wiki/KFMCA-Meeting-Sept-12-2024)

 - [X] Action: Ed Eykholt and Henk van Cann compare their approaches to the general value proposition around the KERI Suite. These are value propositions independent of an industry. 

* Value proposition _specific to_ a certain industry

### Discuss Programming languages for the future: migration cost RUST versus MOJO
Sam Smith: There are two main reasons to choose a certain programming language: a. features and b. performance. Python13 has an optional just-in-time compiler. In Python 14 this will not be optional anymore.
You have various migration tools for Python. Numba and MOJO, both JIT compilers, for example. The first one is focused on performance optimization. The second one is an AI assistant. Programming will be totally different in 5 years from now. You get MOJO for free, no extra migration costs.
Through MOJO, all other languages besides Python will evaporate, according to Sam. It will be very performant but never as performant as RUST itself. There are tools like Trioxide that can port to/fro languages. It won't be much of a deal in the future.
  
Randy Warsaw adds another reason: c. security. He mentions that European banks do not want to work with Python-based software. Randy argues that whatever logic is used (faulty or just) KERI has a problem being accepted by these parties.

Sam Smith responds to this by acknowledging this fact. It's FUD, according to Sam. If you're using cryptographic libraries, your security is not dependent on the programming language but instead on the security of the library itself.

Sam is proponent of a Staged Migration Approach to get non-core features of KERI out of the core code. Think of ACDC, TEL, agent, contact module.

The language discussion evolves into a discussion about the timing of migration to/fro another language.

### Standardization & naming conventions.

The HCF RUST implementation has its own naming convention in API and code. This is a missed chance. Instead of porting to another language as soon as the reference code (Python) is ready, they chose to go their own way too early, which is a waste of energy and it doesn't help KERI at all. It slows KERI down. Rip & Replace of reference code is generally not good for KERI.


Why do we report this? Because in the 5Ws, we need to prevent this in the future.
Why are standardization and naming convention important?: much cleaner implementation in the future.
How? -> Within the Web API effort we need to provide:

- A. Staged Migration Approach
- B. Naming conventions and further code standardization over programming languages

### Proposals for sectors
Do you have specific proposals for sectors and want to provide them with examples for use cases? We will then work them out for the next <span class="kerific-match">session as a start/set-up for specific value propositions.

- [ ] Action: Erwin Overstegen & Henk van Cann: Report Value proposition _specific to certain industries
Healthcare
Banking
...
