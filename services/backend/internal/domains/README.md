# Backend domain boundaries

The following logical domains live in this single Go module:

- OpenCore: shared business context and approved business knowledge.
- OpenStore: catalog and core business operations.
- OpenID: customer identity and relationships.
- OpenPilot: business reasoning, recommendations, and campaign planning.
- OpenWorker: durable background execution contracts.
- OpenFront: public digital presence and customer acquisition capabilities.
- OpenFin: payment and financial capabilities.

These are package and ownership boundaries, not independently deployed services. Cross-domain writes must use explicit application contracts. A domain must not write another domain's tables directly.
