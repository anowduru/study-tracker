# 180-Day Azure / AI Cloud Architect Interview Checklist

Primary target: Azure-focused Cloud / AI Architect, with AWS architectural vocabulary.
This is not a research-scientist curriculum or a complete enterprise-architecture qualification.
It replaces the earlier 90-day plan as the active schedule; do not run both schedules.

Start date (Monday): __________
Target roles / level / job descriptions: __________
Primary coding language: __________
Approved lab environment and spending limit: __________

## Schedule and tracking

- Mark `[x]` only after completing an item. Days are relative; choose any Monday.
- Weekdays: A = 45 min; B = 65 min; Close = 10 min. Total: 2 hours.
- Saturdays: A = 60 min; B = 90 min; Close = 30 min. Total: 3 hours.
- Sundays: A = 60 min; B = 60 min; Close = 60 min. Use Close for 30 min of behavioral/leadership practice and 30 min of weekly review.
- These original architecture blocks total approximately 410 study hours.
- Days 1-28 keep the original pace. From Day 29, add Frontend C (60 minutes daily): TypeScript, React, and Next.js.
- From Week 5, total study time is 3 hours on weekdays and 4 hours on weekend days (23 hours/week).
- The additional frontend track contributes 152 hours, bringing the complete 180-day plan to approximately 562 study hours.
- The daily Frontend C tasks are listed in the frontend companion appended to the downloadable checklist and integrated into each applicable day in the web tracker.
- Daily habits are additional to study time: 10,000 steps, 45 min exercise, 30 min devotional rituals.
- Exercise steps count toward 10,000. Example intensity rhythm: Mon/Wed/Fri strength; Tue/Sat moderate cardio; Thu/Sun easy movement and mobility. Adapt to current fitness.
- Protect sleep, aiming for 7-9 hours. Spread walks across breaks and after meals.
- Keep your strongest language for coding/LLD. Use practical Python for ML labs; it is not mandatory for the application.
- DSA continues throughout, but architecture receives more time than in the original plan. Start with one meaningful problem per DSA block.
- Use A as a due-review block when necessary: revisit mistakes roughly 2, 7, and 21 days later rather than adding extra hours.
- Before looking up a solution: clarify -> baseline -> bottleneck -> improvement -> counterexample -> verification.
- Ask AI for questions/hints before solutions. Mocks are independent, with no AI assistance.
- Close means record a result/artifact, clue missed, principle learned, limitation, and next review date. It is included in the time budget.
- A busy-day fallback is 20 min review plus 20 min project work. Record partial completion; do not mark the full blocks complete.
- If a lab overruns, finish it in the next review block instead of accumulating backlog. Replace optional advanced depth before dropping core architecture practice.
- At Days 30/60/90/120/150/180, assess performance and adjust. Completion is not a job-readiness guarantee.

## Role priorities

1. Core: Azure foundations, networking/identity, HLD/LLD, SOLID, distributed systems, microservices, reliability, security, governance, cost, and architecture communication.
2. Core: AI fundamentals, model selection, RAG, bounded agents, evaluation, and production AI architecture.
3. Maintain: DSA and implementable coding skills; increase allocation if target interviews require it.
4. Working knowledge: AWS service equivalents and meaningful differences.
5. Selective depth: fine-tuning, GPU/distributed training, multi-agent coordination, service mesh. Do not sacrifice fundamentals merely to claim coverage.

## One evolving capstone

Build a small enterprise knowledge-and-action platform using public/synthetic documents and synthetic tenants.
Start with a modular application, an ingestion worker, and one test-system action tool.
Use this to demonstrate justified service boundaries, asynchronous processing, tenant-aware retrieval, RAG, approvals, and bounded agent execution.

Implement a small representative Azure deployment, not every service in this syllabus.
Compare other choices through designs, documentation, or short-lived labs.
Keep experiments in a separate lab environment, record actual spend, and remove only resources created for those experiments.
Budgets and alerts are not guaranteed hard spending caps. Avoid long-running clusters, GPUs, and multi-region resources unless their cost is approved.
If access/quotas prevent a lab, record "design-only/not executed" and retain a practical-verification gap.

Artifacts to build gradually:
- Requirements, business outcomes, workload assumptions, and measurable nonfunctional requirements.
- C4 context/container diagrams, sequence diagrams, data flows, trust boundaries, and deployment views.
- Architecture decision records (ADRs): context, options, decision, consequences, and revisit triggers.
- A small service implementation with tests, IaC, deployment pipeline, telemetry, and recovery instructions.
- RAG/agent evaluations, permission tests, latency/cost measurements, and one small training/adaptation lab.
- Target-state design, migration stages, cost estimate, operational ownership, and an executive recommendation.

## Important distinctions

- SOLID: Single responsibility, Open/closed, Liskov substitution, Interface segregation, Dependency inversion. Apply pragmatically; more interfaces are not automatically better.
- CAP theorem: during a network partition, a distributed system cannot guarantee both linearizable consistency and availability as defined by CAP. It is not a blanket "pick any two" design recipe.
- CAP consistency is not ACID consistency. CAP availability is not the same as an uptime SLA.
- PACELC also highlights consistency/latency tradeoffs when there is no partition.
- SQL versus NoSQL does not by itself determine CAP behavior; configurations and operations matter.
- Microservices are optional. Compare against a modular monolith and justify independent deployment, scaling, and team ownership.
- Saga compensation is a business action, not necessarily an exact rollback. CQRS does not require event sourcing.
- Outbox/inbox and idempotency address failure windows and duplicates; avoid unsupported end-to-end "exactly once" claims.
- RAG supplies external context at inference time. Fine-tuning changes model parameters. Temperature controls sampling, not learning rate or factual truth.

## Azure-to-AWS vocabulary

These are capability comparisons, not one-to-one replacements. Verify current names, limits, regions, security semantics, SLAs, and pricing in official documentation.

| Capability | Azure / Microsoft | AWS counterpart or combination | Important difference |
|---|---|---|---|
| Organizational governance | Management groups, subscriptions, Azure Policy | Organizations, organizational units, accounts, SCPs, Config | Hierarchy, billing, policy evaluation, and boundaries differ |
| Workforce identity and resource authorization | Microsoft Entra ID, Azure RBAC, PIM | IAM Identity Center, IAM, temporary roles | Directory, authentication, and authorization are separate concerns |
| Workload identity | Managed identities, workload identity federation | IAM roles, STS, workload identity options | Credential flow and trust policies differ |
| Virtual networks | VNet, subnets, NSGs | VPC, subnets, security groups, network ACLs | NSGs are not identical to either AWS control |
| Private connectivity to services | Private Link, private endpoints, private DNS | PrivateLink, VPC endpoints, Route 53 private DNS | Endpoint types, routing, and DNS behavior differ |
| Hybrid connectivity | VPN Gateway, ExpressRoute | Site-to-Site VPN, Direct Connect | Private connectivity alone does not imply end-to-end encryption |
| Edge delivery and protection | Front Door, Web Application Firewall | CloudFront, AWS WAF, sometimes Global Accelerator | CDN, proxy, routing, and acceleration are different capabilities |
| Load balancing | Load Balancer, Application Gateway | Network Load Balancer, Application Load Balancer | L4/L7 scope, features, and regional/global behavior differ |
| VMs and scaling | Virtual Machines, VM Scale Sets | EC2, EC2 Auto Scaling | Image, scaling, storage, and lifecycle choices differ |
| Managed application hosting | App Service | Elastic Beanstalk or other managed application hosting | Deployment and operational models differ |
| Managed containers | Container Apps | ECS on Fargate as a common comparison | Fargate is a compute option, not the entire platform |
| Kubernetes | AKS, Container Registry | EKS, ECR | Cluster, identity, networking, and add-on management differ |
| Functions / orchestration | Functions, Durable Functions, Logic Apps | Lambda, Step Functions, integration services | Execution, durable workflow, and integration are distinct layers |
| API management | API Management | API Gateway plus related services | Gateway features, developer portals, and networking differ |
| Object / file / block storage | Blob Storage, Files, managed disks | S3, EFS/FSx, EBS | Select by protocol, durability, access, and performance |
| Relational databases | Azure SQL, Azure Database for PostgreSQL | RDS, Aurora where engine/model fits | Compatibility and operational guarantees are not identical |
| NoSQL | Cosmos DB | DynamoDB for suitable key/value-document workloads | Partitioning, APIs, consistency, and global replication differ |
| Caching | Azure Managed Redis | ElastiCache | Compare engine, persistence, topology, and failover requirements |
| Queues and pub/sub | Service Bus | SQS plus SNS for common patterns | Transactions, sessions, ordering, and deduplication differ |
| Event routing / streaming | Event Grid / Event Hubs | EventBridge / Kinesis Data Streams; MSK for Kafka needs | Events, queues, and durable streams solve different problems |
| Secrets and keys | Key Vault, Managed HSM | Secrets Manager, KMS, CloudHSM | Secret storage, encryption APIs, and dedicated HSMs differ |
| Operations and audit | Azure Monitor, Log Analytics, Application Insights, Activity Log | CloudWatch, X-Ray, CloudTrail | Application telemetry and control-plane audit are different |
| IaC | Bicep/ARM, Terraform | CloudFormation/CDK, Terraform | Provisioning and state-management models differ |
| Foundation models / AI applications | Microsoft Foundry and supported Azure model deployments | Amazon Bedrock | Model catalogs, quotas, networking, agents, and pricing differ |
| Search and managed RAG | Azure AI Search and Foundry retrieval capabilities | OpenSearch Service; Bedrock Knowledge Bases for managed RAG | Search engines and managed RAG orchestration are different layers |
| Model training / MLOps | Azure Machine Learning | SageMaker AI | Training, registry, deployment, and monitoring choices differ |
| Data integration / analytics | Data Factory, Fabric, Databricks, ADLS Gen2 | Glue, Step Functions, Redshift, EMR, S3, as appropriate | Map the workload, not an entire platform to a single product |

When studying Azure resource naming, also learn organizational naming/tagging standards.
Do not assume the same character rules, global uniqueness requirements, or hierarchy apply in AWS.

## Phase map

| Days | Emphasis | Evidence |
|---|---|---|
| 1-28 | Azure foundations, SOLID, networking, identity, compute, IaC | Small deployable service, trust/network diagrams |
| 29-63 | CAP/PACELC, databases, microservices, integration, resilience, operations | Failure-tested workflow and distributed-system ADRs |
| 64-91 | Landing zones/governance, ML/LLMs, RAG | Platform blueprint and evaluated retrieval service |
| 92-119 | Agents, AI security, fine-tuning/serving, AKS/platform choices | Bounded agent, adaptation evidence, hosting decision |
| 120-147 | Data platforms, DR/cost, modernization, AWS comparison | Enterprise roadmap, recovery evidence, cross-cloud design |
| 148-175 | Capstone hardening, architecture cases, mock interviews | Interview-ready portfolio and external feedback |
| 176-180 | Targeted repair and readiness decision | Evidence-based readiness assessment |

---

## Week 1: Baseline, SOLID, and Azure organization

### Day 1 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve an unfamiliar array problem; record reasoning, correctness, and complexity.
- [ ] B: Review three target Cloud/AI Architect roles; assess gaps and define capstone business outcomes and acceptance criteria.
- [ ] Close: Record baseline evidence and the primary interview target.

### Day 2 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Map tenants, management groups, subscriptions, resource groups, resources, regions, and availability zones.
- [ ] B: Design a minimal environment hierarchy, resource naming, tags, and ownership; compare AWS accounts and Organizations.
- [ ] Close: Explain which boundaries provide identity, billing, management, or isolation.

### Day 3 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a hashing/string problem; compare repeated scanning with stored information.
- [ ] B: Apply Single responsibility and Open/closed principles to a small document-processing component with tests.
- [ ] Close: Identify a justified extension point and one unnecessary abstraction.

### Day 4 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Explain Liskov substitution, Interface segregation, and Dependency inversion using concrete counterexamples.
- [ ] B: Refactor the component using composition and dependency injection; test contracts rather than implementation details.
- [ ] Close: Explain why SOLID is guidance rather than a mandate to add interfaces.

### Day 5 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Review the five Azure Well-Architected pillars and their tradeoffs.
- [ ] B: Define workload assumptions, latency/availability targets, data sensitivity, and a first C4 context diagram.
- [ ] Close: Separate business requirements from technology choices.

### Day 6 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Coding baseline mock: one problem, spoken reasoning, tests, and complexity.
- [ ] B: Create a tested modular service skeleton and synthetic documents; configure a bounded lab budget and resource inventory.
- [ ] Close: Review baseline weaknesses and record the next due reviews.

### Day 7 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Present the simplest capstone architecture and justify what you did not build.
- [ ] B: Draft ADR 1: modular monolith versus microservices, including revisit triggers.
- [ ] Close: Practice an ownership story; review Week 1 and adjust the learning backlog.

## Week 2: Networking, DNS, and request paths

### Day 8 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a two-pointer problem and state its invariant.
- [ ] B: Learn CIDR, subnetting, routing, TCP, TLS, and DNS; trace an HTTPS request from client to service.
- [ ] Close: Explain where name resolution ends and network routing begins.

### Day 9 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Compare VNet/subnets/NSGs with VPC/subnets/security groups.
- [ ] B: Design address spaces, ingress, egress, peering, and user-defined routes for the capstone.
- [ ] Close: Identify overlapping-address and asymmetric-routing risks.

### Day 10 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a sliding-window problem; explain what makes shrinking safe.
- [ ] B: Study private endpoints, Private Link, service endpoints, and private DNS; diagram resolution and connectivity.
- [ ] Close: Explain why a private endpoint does not automatically disable public access.

### Day 11 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Compare Front Door, Application Gateway, Load Balancer, and Traffic Manager by layer and scope.
- [ ] B: Select an ingress path for the capstone; compare CloudFront, ALB/NLB, and Route 53 without assuming exact equivalence.
- [ ] Close: Document TLS termination, routing, and failure behavior.

### Day 12 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Review NAT, outbound connections, firewall controls, and SNAT-port exhaustion.
- [ ] B: Build a network troubleshooting decision tree covering DNS, routes, rules, ports, TLS, and application failures.
- [ ] Close: Work through one failed-connection scenario using evidence.

### Day 13 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Timed coding practice on arrays/windows; review edge cases.
- [ ] B: Run a small approved network/DNS lab; verify expected allowed and denied paths and clean up lab resources.
- [ ] Close: Record actual observations separately from the proposed production design.

### Day 14 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Design a private enterprise application with public user ingress and private data access.
- [ ] B: Produce a network diagram and ADR explaining your ingress/egress choices.
- [ ] Close: Practice explaining the design to a non-network specialist; review Week 2.

## Week 3: Identity, authorization, and security

### Day 15 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a binary-search problem with explicit loop bounds.
- [ ] B: Learn OAuth 2.0, OpenID Connect, token audience/scopes/claims, and authentication versus authorization.
- [ ] Close: Explain why possessing a token is insufficient without validation and authorization.

### Day 16 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Map Entra ID, service principals, managed identities, RBAC, Conditional Access, and PIM.
- [ ] B: Design workforce and workload identity flows; compare AWS IAM Identity Center, roles, and STS.
- [ ] Close: Identify the trust boundary and least privilege for each caller.

### Day 17 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a stack or queue problem; explain operation costs.
- [ ] B: Add application authorization and synthetic tenant-isolation tests to the service.
- [ ] Close: Verify a denied operation cannot be bypassed by changing a request field.

### Day 18 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Compare Key Vault secrets, keys, certificates, and HSM-backed choices.
- [ ] B: Design credential rotation, workload federation, encryption, and audit; compare Secrets Manager, KMS, and CloudHSM.
- [ ] Close: Distinguish secrets management from cryptographic key operations.

### Day 19 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Learn Zero Trust, threat modeling, and control-plane versus data-plane access.
- [ ] B: Create a capstone threat model and identify preventive, detective, and recovery controls.
- [ ] Close: Explain where Defender for Cloud and Sentinel fit without treating them as substitutes for application controls.

### Day 20 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Coding practice emphasizing input validation and explicit invariants.
- [ ] B: Test an identity-based service-to-resource flow in the lab; inspect denied access and useful audit evidence.
- [ ] Close: Remove excess permissions and record what was actually verified.

### Day 21 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Design secure access for employees, applications, and administrators in a multitenant service.
- [ ] B: Update identity/data-flow diagrams and write an authorization ADR.
- [ ] Close: Practice a security-versus-usability stakeholder discussion; review Week 3.

## Week 4: Compute selection, containers, and IaC

### Day 22 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a linked-list problem and test pointer edge cases.
- [ ] B: Compare VMs/VM Scale Sets, App Service, Functions, Container Apps, and AKS against workload requirements.
- [ ] Close: Choose a hosting baseline without assuming Kubernetes is required.

### Day 23 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Learn container images, registries, processes, ports, volumes, and health checks.
- [ ] B: Containerize the service with safe configuration and reproducible local startup.
- [ ] Close: Distinguish container health, readiness, and dependency availability.

### Day 24 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a recursion/tree traversal problem; explain stack depth.
- [ ] B: Learn Bicep/ARM and Terraform concepts: desired state, modules, state/drift, validation, and deployment previews.
- [ ] Close: Select one IaC tool for implementation and explain the alternative.

### Day 25 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Review SOLID through the service's configuration, storage, and hosting boundaries.
- [ ] B: Write a minimal reusable IaC deployment for the selected hosting path and required dependencies.
- [ ] Close: Confirm secrets are not embedded in code, templates, or outputs.

### Day 26 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Compare EC2/Auto Scaling, ECS/Fargate, EKS, Lambda, and Azure compute choices.
- [ ] B: Write a decision matrix covering startup latency, scaling, networking, operations, and cost.
- [ ] Close: Explain where apparently equivalent services differ.

### Day 27 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Timed coding mock with tree/search fundamentals.
- [ ] B: Deploy the small service, test an end-to-end request, inspect logs, and verify repeatable deployment.
- [ ] Close: Record deployment evidence and resource costs.

### Day 28 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: External/peer architecture mock 1: hosting, networking, and identity under business constraints. Select from Q1-Q5 below.
- [ ] B: Repair the highest-priority gap and finalize the compute-selection ADR.
- [ ] Close: Practice an ownership story; record reviewer feedback and Week 4 priorities.

## Week 5: Storage, transactions, CAP, and PACELC

### Day 29 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a prefix-sum or range-query problem.
- [ ] B: Compare Blob, Files, managed disks, and ADLS Gen2; study redundancy, lifecycle, recovery, and access patterns.
- [ ] Close: Map object/file/block storage to S3, EFS/FSx, and EBS.

### Day 30 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Explain CAP precisely using a two-region partition; distinguish CAP consistency from ACID consistency.
- [ ] B: Work through read/write availability decisions for payments, document search, and user preferences; introduce PACELC.
- [ ] Close: Day-30 checkpoint: record evidence for Azure foundations, SOLID, and independent architecture reasoning.

### Day 31 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a tree BFS problem and compare space usage with DFS.
- [ ] B: Study indexes, query plans, transaction isolation, locks, optimistic concurrency, and deadlocks in a relational database.
- [ ] Close: Explain one correctness/performance tradeoff using a concrete transaction.

### Day 32 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Review strong, bounded-staleness, session, consistent-prefix, and eventual consistency in Cosmos DB.
- [ ] B: Design partition keys, hot-partition avoidance, request-unit assumptions, and conflict behavior for a sample workload.
- [ ] Close: Explain why consistency selection must follow the operation and user expectation.

### Day 33 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Compare Azure SQL/PostgreSQL with RDS/Aurora, and Cosmos DB with suitable DynamoDB workloads.
- [ ] B: Choose capstone stores from access patterns and constraints; compare managed Redis caching with database indexes.
- [ ] Close: Document cache invalidation and stale-read behavior.

### Day 34 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Coding practice on a heap or cache-related data structure.
- [ ] B: Run a small concurrency/stale-read experiment and inspect query behavior; record configuration and observed guarantees.
- [ ] Close: Do not infer distributed-system guarantees from a single successful experiment.

### Day 35 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Design inventory and document-search consistency independently; defend different choices.
- [ ] B: Write a data-store and consistency ADR with failure scenarios and alternatives.
- [ ] Close: Practice a data-loss-versus-availability discussion; review Week 5.

## Week 6: Domain modeling and microservice boundaries

### Day 36 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a top-k heap problem and compare sorting.
- [ ] B: Learn DDD: ubiquitous language, subdomains, bounded contexts, aggregates, entities, value objects, and invariants.
- [ ] Close: Separate a business capability from a technical layer.

### Day 37 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Compare modular monolith, microservices, layered, clean, and hexagonal architecture.
- [ ] B: Run a small event-storming/domain-mapping exercise for knowledge ingestion and action approval.
- [ ] Close: Justify service boundaries through ownership and change, not class count.

### Day 38 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve an interval problem and explain its sorting invariant.
- [ ] B: Implement aggregate invariants and ports/adapters in one capstone module; add contract-focused tests.
- [ ] Close: Explain where SOLID helps and where it would add needless indirection.

### Day 39 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Compare REST, gRPC, asynchronous messaging, and event contracts.
- [ ] B: Design API versioning, pagination, compatibility, error contracts, and consumer-driven contract tests.
- [ ] Close: Test a backward-compatible change and describe a breaking one.

### Day 40 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Study API gateway, backend-for-frontend, gateway aggregation, and anti-corruption-layer patterns.
- [ ] B: Map these to API Management and an application boundary; compare AWS API Gateway where relevant.
- [ ] Close: Avoid turning the gateway into a centralized business-logic bottleneck.

### Day 41 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Timed coding exercise on heaps/intervals plus tests.
- [ ] B: Implement one justified ingestion boundary and its contract; keep unrelated modules together.
- [ ] Close: Record deployment coupling and what remains intentionally monolithic.

### Day 42 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Architecture mock: decompose an order-management domain and defend boundaries.
- [ ] B: Update C4/sequence diagrams and ADRs based on coupling and ownership feedback.
- [ ] Close: Practice resolving a team-boundary disagreement; review Week 6.

## Week 7: Resilience and messaging patterns

### Day 43 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a graph traversal/connected-components problem.
- [ ] B: Learn timeout budgets, retry with backoff/jitter, circuit breaker, bulkhead, and load-shedding patterns.
- [ ] Close: Explain how layered retries amplify an outage.

### Day 44 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Compare Service Bus queues/topics, Event Grid, and Event Hubs.
- [ ] B: Select commands, events, or streams for capstone interactions; compare SQS/SNS, EventBridge, and Kinesis.
- [ ] Close: Explain retention, ordering, delivery, and consumer ownership requirements.

### Day 45 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve an unweighted shortest-path problem using BFS.
- [ ] B: Implement bounded retries, idempotency keys, and explicit terminal errors for one operation.
- [ ] Close: Test a timeout after the downstream action already succeeded.

### Day 46 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Study queue-based load leveling, competing consumers, dead-letter queues, and backpressure.
- [ ] B: Implement worker failure handling and safe replay; define poison-message and cancellation behavior.
- [ ] Close: Explain when replay is unsafe without additional business checks.

### Day 47 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Compare cache-aside, materialized views, throttling, and priority queues.
- [ ] B: Write a resilience matrix: failure, detection, containment, recovery, and user-visible behavior.
- [ ] Close: Reject fallbacks that silently return incorrect business results.

### Day 48 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Timed graph coding practice with correctness explanation.
- [ ] B: Inject a few controlled lab failures: slow dependency, duplicate message, unavailable worker, and malformed payload.
- [ ] Close: Record recovery evidence, unresolved issues, and bounded resource cleanup.

### Day 49 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Design a notification platform and explain delivery semantics under failure.
- [ ] B: Repair the highest-impact observed resilience problem and rerun its scenario.
- [ ] Close: Practice communicating an incident and corrective action; review Week 7.

## Week 8: Distributed workflows, sagas, and CQRS

### Day 50 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a topological-sort problem and detect cycles.
- [ ] B: Study saga choreography versus orchestration; define compensation, timeouts, and manual intervention.
- [ ] Close: Explain why compensation may not restore the original world exactly.

### Day 51 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Identify the database-write/message-publish dual-write failure window.
- [ ] B: Design transactional outbox, inbox/deduplication, and idempotent consumers for one workflow.
- [ ] Close: Explain remaining ordering and duplicate-delivery limitations.

### Day 52 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a union-find problem; compare it with graph traversal.
- [ ] B: Implement a small outbox relay and consumer deduplication in a local/test workflow.
- [ ] Close: Verify a crash between persistence and publication does not silently lose the action.

### Day 53 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Distinguish CQRS, event sourcing, event-driven integration, and an audit log.
- [ ] B: Design a read model with projection lag, replay, schema evolution, and deletion implications.
- [ ] Close: Explain when ordinary CRUD is simpler and sufficient.

### Day 54 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Compare Durable Functions, Logic Apps, and application-owned orchestration; map relevant Step Functions capabilities.
- [ ] B: Model a multi-step approval workflow including compensation and human intervention.
- [ ] Close: Define who owns reconciliation after partial completion.

### Day 55 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Coding mock on mixed graphs/data structures.
- [ ] B: Test duplicate delivery, out-of-order events, projection delay, and a failed compensating action.
- [ ] Close: Record business outcomes rather than relying solely on successful HTTP responses.

### Day 56 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: External/peer mock 2: design an order/payment workflow and defend consistency choices. Select from Q6-Q10 below.
- [ ] B: Write an ADR choosing transaction boundaries and workflow coordination.
- [ ] Close: Practice explaining distributed failure to business stakeholders; review Week 8.

## Week 9: Delivery, observability, and SRE

### Day 57 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a backtracking problem with explicit state cleanup.
- [ ] B: Learn CI/CD stages, artifact promotion, infrastructure drift, and environment separation.
- [ ] Close: Explain build-once/promote versus rebuilding per environment.

### Day 58 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Compare rolling, blue-green, canary, and feature-flag releases.
- [ ] B: Design an expand/contract database migration with compatibility and rollback constraints.
- [ ] Close: Explain when rollback requires data repair rather than redeployment.

### Day 59 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a greedy problem and justify the local choice.
- [ ] B: Add OpenTelemetry-style correlation, logs, metrics, and traces; map Azure Monitor, Application Insights, and Log Analytics.
- [ ] Close: Trace one request across API, queue, worker, and database.

### Day 60 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Define SLIs, SLOs, SLAs, error budgets, and actionable alerts.
- [ ] B: Build a small operations dashboard and test an alert/runbook scenario.
- [ ] Close: Day-60 checkpoint: assess CAP reasoning, microservice tradeoffs, failure handling, and implementation evidence.

### Day 61 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Compare CloudWatch, X-Ray, and CloudTrail with Azure telemetry and audit capabilities.
- [ ] B: Design log retention, redaction, sampling, trace propagation, and telemetry cost controls.
- [ ] Close: Explain why application traces do not replace administrative audit logs.

### Day 62 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Timed coding practice emphasizing invariants and counterexamples.
- [ ] B: Run a small deployment pipeline and verify release health, a rollback path, and a dependency-failure runbook.
- [ ] Close: Record actual recovery times and unresolved operational gaps.

### Day 63 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Run an incident tabletop: rising latency after deployment with incomplete telemetry.
- [ ] B: Produce a concise incident report and prioritize systemic corrections.
- [ ] Close: Practice a failure-and-learning story; review Week 9.

## Week 10: Landing zones, hybrid architecture, and governance

### Day 64 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a simple 1D DP problem; define state, recurrence, base cases, and order.
- [ ] B: Study the Cloud Adoption Framework and distinguish platform landing zones from application landing zones.
- [ ] Close: Identify what the platform team owns versus the workload team.

### Day 65 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Map landing-zone identity, connectivity, organization, security, governance, management, and automation decisions.
- [ ] B: Draft a platform blueprint with subscription placement, policy guardrails, logging, connectivity, and ownership.
- [ ] Close: State which decisions are organization-wide and which workloads may vary.

### Day 66 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a grid DP problem; handle boundaries and unreachable states.
- [ ] B: Learn Azure Policy, initiatives, exemptions, resource locks, and deployment guardrails; test one bounded policy scenario.
- [ ] Close: Explain why Azure Policy and RBAC solve different problems.

### Day 67 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Compare hub-spoke, Virtual WAN, VPN, ExpressRoute, and Azure Arc use cases.
- [ ] B: Design hybrid connectivity and DNS with failure paths; map Transit Gateway, Direct Connect, and AWS hybrid options.
- [ ] Close: Clarify routing, encryption, bandwidth, redundancy, and operational responsibilities.

### Day 68 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Learn governance exceptions, architecture review boards, control ownership, and evidence requirements.
- [ ] B: Define a lightweight architecture review process with risk-based approval and time-bounded exceptions.
- [ ] Close: Explain how governance enables delivery instead of becoming a bottleneck.

### Day 69 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Architecture case: onboard a new workload into an enterprise platform.
- [ ] B: Validate the capstone against the landing-zone blueprint; implement one missing guardrail or document an access constraint.
- [ ] Close: Record technical evidence and organization-level assumptions separately.

### Day 70 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Present platform standards and exception handling to a simulated architecture board.
- [ ] B: Write a one-page platform operating model with service ownership and escalation.
- [ ] Close: Practice influencing without authority; review Week 10.

## Week 11: Practical ML, mathematics, and training foundations

### Day 71 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Revisit a difficult DSA problem without notes and explain the missed insight.
- [ ] B: Learn vectors, matrices, dot products, norms, and similarity; practice Python/NumPy only as needed.
- [ ] Close: Explain the difference between vector similarity and task correctness.

### Day 72 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Review conditional probability, sampling, variance, uncertainty, and confidence intervals.
- [ ] B: Define train/validation/test splits, leakage prevention, and task-appropriate precision/recall/F1 or regression metrics.
- [ ] Close: Identify how time or entity overlap could invalidate an evaluation.

### Day 73 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a choose/skip DP problem; explain why the state is sufficient.
- [ ] B: Train a simple supervised model on public/synthetic data and compare it with a non-ML baseline.
- [ ] Close: Inspect errors and avoid interpreting a single score as complete quality.

### Day 74 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Learn derivatives, gradients, losses, gradient descent, and learning rate.
- [ ] B: Implement a tiny PyTorch forward/backward/optimizer loop; verify that training updates parameters.
- [ ] Close: Explain parameters versus hyperparameters and why a lower loss may not generalize.

### Day 75 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Study batch size, epochs, optimizers, regularization, overfitting, and calibration.
- [ ] B: Plot training/validation behavior and compare one controlled hyperparameter change.
- [ ] Close: Record the hypothesis, result, and uncertainty without tuning on the test set.

### Day 76 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Timed coding exercise on a weak pattern.
- [ ] B: Finish a reproducible small training lab with data/version tracking, checkpoints, baseline, and held-out results.
- [ ] Close: Explain what the experiment teaches and what it cannot establish.

### Day 77 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Architecture case: choose rules, traditional ML, or an LLM for three business tasks.
- [ ] B: Write an AI value hypothesis with expected benefit, cost of mistakes, and measurable acceptance criteria.
- [ ] Close: Practice communicating model uncertainty to a business sponsor; review Week 11.

## Week 12: Language models and Azure AI application architecture

### Day 78 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a graph shortest-path variation; justify algorithm assumptions.
- [ ] B: Learn tokenization, embeddings, attention, transformers, pretraining, and autoregressive generation.
- [ ] Close: Explain the path from input tokens to an output distribution.

### Day 79 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Study temperature, top-p/top-k where supported, context windows, output limits, and nondeterminism.
- [ ] B: Compare fixed tasks across supported inference settings; measure correctness and format compliance separately from variation.
- [ ] Close: Explain why low temperature does not guarantee truth or identical output.

### Day 80 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a mixed DSA problem with no pattern label.
- [ ] B: Add a model-backed endpoint with task instructions, structured output validation, explicit errors, and bounded requests.
- [ ] Close: Inspect malformed-output and provider-failure behavior.

### Day 81 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Explore current Microsoft Foundry model/app capabilities and distinguish them from Azure Machine Learning training workflows.
- [ ] B: Design model access, identity, networking, region selection, quotas, and deployment capacity for the capstone.
- [ ] Close: Verify current product capabilities instead of assuming all models support the same options.

### Day 82 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Compare managed foundation-model access with self-hosting; map relevant Amazon Bedrock concepts.
- [ ] B: Create a model-selection scorecard covering quality, latency, cost, modalities, data handling, and operational constraints.
- [ ] Close: Include a deterministic/non-AI alternative in the decision.

### Day 83 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Architecture interview drill: justify a model choice under explicit budget and latency constraints.
- [ ] B: Run a small representative evaluation set against the model-backed endpoint; record per-request latency and usage.
- [ ] Close: Explain the limits of the sample and separate measured versus estimated costs.

### Day 84 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: External/peer mock 3: Azure AI service design, security, scaling, and model limitations. Select from Q11-Q15 below.
- [ ] B: Fix the most important observed gap and update the AI architecture ADR.
- [ ] Close: Practice a concise AI investment recommendation; review Week 12.

## Week 13: RAG and retrieval evaluation

### Day 85 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a string/hash problem and revisit an older mistake.
- [ ] B: Design RAG ingestion, parsing, chunking, metadata, embedding, indexing, and source attribution.
- [ ] Close: Explain where source quality can limit the entire system.

### Day 86 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Compare lexical, vector, hybrid retrieval, and reranking.
- [ ] B: Select an Azure search/retrieval approach; define corpus updates, index lifecycle, deletion propagation, and tenant filtering.
- [ ] Close: Explain why a vector database alone is not a complete RAG system.

### Day 87 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a heap/top-k variation and explain retrieval-related relevance.
- [ ] B: Implement a small ingestion/retrieval pipeline with stable source identifiers and synthetic permissions.
- [ ] Close: Inspect actual chunks and verify unauthorized documents do not enter the model context.

### Day 88 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Define retrieval recall/ranking quality separately from answer correctness and groundedness.
- [ ] B: Create representative labeled questions including ambiguous, missing-answer, and access-denied cases.
- [ ] Close: Keep a held-out set and document how expected evidence was selected.

### Day 89 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Learn context assembly, citation validation, insufficient-evidence handling, and model-judge limitations.
- [ ] B: Connect retrieval to answer generation; compare against ordinary search and the model-only baseline.
- [ ] Close: Classify errors into corpus, retrieval, context, and generation failures.

### Day 90 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Coding mock targeting the interview language and expected difficulty.
- [ ] B: Improve one retrieval issue and rerun unchanged evaluation cases; record quality, latency, and cost.
- [ ] Close: Day-90 checkpoint: assess architecture readiness and AI evidence; choose the highest-impact remaining gaps.

### Day 91 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Design enterprise RAG with hybrid access, document updates, tenant isolation, and an outage path.
- [ ] B: Produce the RAG ADR and a short demonstration including a deliberately unanswerable question.
- [ ] Close: Practice explaining a failed RAG approach and its correction; review Week 13.

## Week 14: Agentic AI and controlled tool use

### Day 92 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Reattempt a DP problem and derive the state from scratch.
- [ ] B: Distinguish fixed workflows from agents; learn tool calling, planning, state, context/memory, and stopping conditions.
- [ ] Close: Identify the smallest task that genuinely needs model-selected actions.

### Day 93 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Design tool schemas, validation, permissions, idempotency, and approval boundaries.
- [ ] B: Implement one action tool in a test system, with preview and explicit approval before a write.
- [ ] Close: Verify that model-generated arguments cannot override authorization.

### Day 94 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a graph/state-space problem with cycle prevention.
- [ ] B: Implement a bounded single-agent loop with step/time/cost limits, termination reasons, and useful execution traces.
- [ ] Close: Test repeated tool calls and an impossible task.

### Day 95 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Learn MCP concepts, tool interoperability, authentication boundaries, and why protocol support is not authorization.
- [ ] B: Design durable state, cancellation, retry, resume, and human escalation for partial execution.
- [ ] Close: Trace a crash after an action succeeds but before its completion is recorded.

### Day 96 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Study agentic RAG and multi-agent coordination, including extra latency, cost, and failure paths.
- [ ] B: Add a bounded iterative-retrieval experiment or reject it with evidence; keep the simple baseline.
- [ ] Close: Explain why multiple agents are not automatically more reliable.

### Day 97 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Architecture drill: choose a deterministic workflow, single agent, or multiple agents for different tasks.
- [ ] B: Evaluate successful, denied, duplicated, timed-out, and impossible agent tasks against the fixed workflow.
- [ ] Close: Inspect traces and report actual end-to-end task success.

### Day 98 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Present the agent design and identify where humans retain control.
- [ ] B: Repair one observed failure and finalize the agent-versus-workflow ADR.
- [ ] Close: Practice discussing uncertainty and operational ownership; review Week 14.

## Week 15: AI security, evaluation, and governance

### Day 99 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Timed DSA practice on the weakest recent pattern.
- [ ] B: Threat-model prompt injection, tool misuse, data exfiltration, poisoned retrieval, and cross-tenant leakage.
- [ ] Close: Identify controls enforced by software rather than model instructions.

### Day 100 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Study model/data provenance, privacy, retention, residency, and provider data-handling terms.
- [ ] B: Produce an AI governance checklist with owners, evidence, release gates, and exceptions for the capstone.
- [ ] Close: Separate legal/compliance assumptions from verified platform capabilities.

### Day 101 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a mixed coding problem with explicit error handling.
- [ ] B: Add synthetic adversarial evaluation cases for retrieval, tool execution, permissions, and unsupported answers.
- [ ] Close: Record discovered failure classes; a few passing tests do not prove complete security.

### Day 102 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Learn human evaluation, model-based judging bias, disagreement, calibration, and confidence intervals.
- [ ] B: Define evaluation rubrics and manually audit sampled model judgments against evidence.
- [ ] Close: Explain when qualitative review is needed alongside numeric metrics.

### Day 103 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Design versioning for prompts, models, tools, datasets, retrieval indexes, and evaluation results.
- [ ] B: Add AI regression checks and release criteria; plan canary rollout and rollback for model changes.
- [ ] Close: Explain how model behavior can regress without an application-code change.

### Day 104 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: AI architecture interview drill covering trustworthy operation and tradeoffs.
- [ ] B: Run the combined evaluation suite; fix the highest-impact confirmed issue and rerun relevant cases.
- [ ] Close: Record coverage limits and open risks with owners.

### Day 105 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Simulate an AI architecture review board with product, security, operations, and business viewpoints.
- [ ] B: Write a release recommendation based on benefits, measured quality, costs, and residual risks.
- [ ] Close: Practice declining an unsafe/unreliable design constructively; review Week 15.

## Week 16: Adaptation, model serving, and MLOps

### Day 106 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Revisit an unfamiliar-problem attempt and change one constraint.
- [ ] B: Learn supervised fine-tuning, LoRA/QLoRA, preference optimization including DPO/RLHF, and distillation.
- [ ] Close: Explain each technique's objective and when better retrieval is the appropriate fix.

### Day 107 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Compare Azure Machine Learning and SageMaker AI training, registry, and serving concepts.
- [ ] B: Design a reproducible adaptation experiment with data lineage, clean splits, baseline, metrics, and an approved compute budget.
- [ ] Close: Check that the experiment tests a specific hypothesis rather than merely exercising a tool.

### Day 108 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a timed coding problem with spoken reasoning.
- [ ] B: Run a bounded small-model adaptation lab; if compute is unavailable, fine-tune a tiny classifier and mark LoRA hands-on work incomplete.
- [ ] Close: Record training configuration, validation behavior, and resource use.

### Day 109 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Learn quantization, GPU memory, batching, KV caching, and prefill/decode latency.
- [ ] B: Design an inference-serving decision matrix: managed API, managed endpoint, or self-hosted service.
- [ ] Close: Explain why throughput gains may worsen individual request latency.

### Day 110 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Learn data/model parallelism and distributed training at architectural depth.
- [ ] B: Design model/data versioning, registry promotion, evaluation gates, drift monitoring, and rollback.
- [ ] Close: Separate data drift, concept drift, and observed business-quality changes.

### Day 111 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Explain training and serving tradeoffs in an interview-style discussion.
- [ ] B: Finish the adaptation evaluation on held-out data; compare quality, regressions, latency, and cost against baseline.
- [ ] Close: Record whether adaptation helped; do not add it to the capstone without evidence.

### Day 112 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: External/peer mock 4: choose prompting, RAG, fine-tuning, or conventional ML under enterprise constraints. Select from Q16-Q20 below.
- [ ] B: Update the model lifecycle ADR and resolve the most important mock feedback.
- [ ] Close: Practice a build-versus-buy recommendation; review Week 16.

## Week 17: Kubernetes and platform engineering depth

### Day 113 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a scheduling/heap problem and state complexity.
- [ ] B: Learn Kubernetes pods, deployments, services, ingress, config, secrets, probes, requests, and limits.
- [ ] Close: Explain what the platform controls versus the application team.

### Day 114 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Study AKS node pools, networking choices, identity, registry access, upgrades, and private clusters.
- [ ] B: Design an AKS hosting option for the capstone and compare operational cost with Container Apps.
- [ ] Close: State the requirement that would justify adopting AKS.

### Day 115 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a graph/dependency problem with clear cycle handling.
- [ ] B: Run a bounded local Kubernetes or approved AKS lab for deployment, readiness, service routing, and rolling updates.
- [ ] Close: Record whether evidence is local-only or Azure-specific.

### Day 116 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Learn HPA, event-driven scaling, disruption budgets, node scaling, and graceful shutdown.
- [ ] B: Test one scale/restart scenario and examine readiness, in-flight work, and queue behavior.
- [ ] Close: Explain why autoscaling cannot fix every downstream bottleneck.

### Day 117 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Compare sidecars, service mesh, mTLS, Dapr-style building blocks, and application-owned resilience.
- [ ] B: Design golden paths, self-service templates, policy checks, and platform service ownership.
- [ ] Close: Reject platform components whose operational burden exceeds their benefit.

### Day 118 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Coding mock emphasizing correctness under time pressure.
- [ ] B: Test an upgrade or node/application failure in the bounded lab; document recovery and clean up resources.
- [ ] Close: Record observability gaps and platform risks.

### Day 119 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Architecture case: AKS versus Container Apps versus App Service for three different workloads.
- [ ] B: Finalize the platform selection ADR with skill, staffing, cost, and reliability implications.
- [ ] Close: Practice resisting unnecessary complexity diplomatically; review Week 17.

## Week 18: Enterprise data and integration architecture

### Day 120 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Revisit a difficult coding problem and explain its generalizable principle.
- [ ] B: Distinguish OLTP, warehouse, lake, lakehouse, batch, streaming, and operational search workloads.
- [ ] Close: Day-120 checkpoint: assess Azure/AI architecture evidence, hands-on gaps, and target-role fit.

### Day 121 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Map Data Factory, Fabric, Databricks, ADLS Gen2, and event-streaming capabilities by workload.
- [ ] B: Design a small ingestion-to-analytics flow; compare Glue, S3, Redshift, EMR, and Kinesis at capability level.
- [ ] Close: Explain why one broad platform does not map cleanly to one AWS product.

### Day 122 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a streaming/top-k or window-related coding problem.
- [ ] B: Learn change data capture, event time versus processing time, late data, replay, and schema evolution.
- [ ] Close: Explain how late or duplicated records affect business aggregates.

### Day 123 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Learn data ownership, contracts, catalog, lineage, classification, retention, and Microsoft Purview capabilities.
- [ ] B: Define data governance for documents, embeddings, training data, prompts, and audit records.
- [ ] Close: Describe how an access change or deletion propagates through derived data.

### Day 124 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Compare API integration, event integration, batch transfer, and workflow automation.
- [ ] B: Design a legacy-system integration with an anti-corruption layer, explicit contracts, and failure ownership.
- [ ] Close: Explain which system is authoritative for each business fact.

### Day 125 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Data architecture case with changing schemas and an unavailable source.
- [ ] B: Implement or simulate one incremental-ingestion path with duplicate and late-update handling.
- [ ] Close: Record actual guarantees and mark design-only portions.

### Day 126 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Present an enterprise data flow from source systems to analytics and AI consumption.
- [ ] B: Write a data ownership/lineage diagram and integration ADR.
- [ ] Close: Practice resolving conflicting data ownership; review Week 18.

## Week 19: Disaster recovery, performance, and FinOps

### Day 127 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a binary-search-on-answer or scheduling problem; prove monotonicity where needed.
- [ ] B: Define RTO/RPO, failure domains, backup/restore, zone resilience, regional recovery, and failback.
- [ ] Close: Explain why replication is not a substitute for recoverable backups.

### Day 128 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Compare active-passive and active-active architectures, consistency, dependency availability, and data residency.
- [ ] B: Design the capstone's recovery path including identity, DNS, secrets, data, search indexes, and model availability.
- [ ] Close: Identify a dependency that could invalidate the advertised recovery objective.

### Day 129 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Practice an unfamiliar coding problem without immediately choosing a memorized pattern.
- [ ] B: Learn queueing/capacity intuition, Little's Law, percentiles, saturation, and load-test design; distinguish closed/open load models.
- [ ] Close: Explain why averages alone hide poor user experiences.

### Day 130 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Estimate compute, storage, network egress, telemetry, search, and model costs from workload assumptions.
- [ ] B: Build a cost model with low/base/high scenarios, unit cost per successful task, and operational labor assumptions.
- [ ] Close: Distinguish list-price estimates, actual spend, and negotiated/committed-use assumptions.

### Day 131 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Learn tagging, allocation, showback/chargeback, rightsizing, autoscaling, commitments, and budget alerts.
- [ ] B: Propose cost reductions and identify reliability, latency, and quality consequences.
- [ ] Close: Explain why a cheaper token price may not mean a cheaper successful task.

### Day 132 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Architecture drill: cut cost by a specified amount without violating key requirements.
- [ ] B: Run a bounded restore/recovery test and a small load test; measure actual recovery and bottlenecks.
- [ ] Close: Record untested regional-failover assumptions explicitly.

### Day 133 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Present a reliability/cost tradeoff to a simulated product and finance audience.
- [ ] B: Update the recovery plan, SLOs, cost model, and risk register using evidence.
- [ ] Close: Practice negotiating competing nonfunctional requirements; review Week 19.

## Week 20: Modernization and architecture leadership

### Day 134 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a mixed DSA problem and explain a simpler alternative.
- [ ] B: Learn business capability mapping, value streams, application portfolio assessment, and current/target-state architecture.
- [ ] Close: Link architecture decisions to a business outcome instead of a product preference.

### Day 135 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Compare retain, retire, replace, rehost, replatform, and refactor decisions.
- [ ] B: Assess a hypothetical legacy portfolio by business criticality, dependencies, risk, cost, and migration difficulty.
- [ ] Close: Identify a system that should not be migrated immediately.

### Day 136 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Practice a graph dependency-ordering problem.
- [ ] B: Design a strangler-fig migration with anti-corruption boundaries, data transition, coexistence, and cutover.
- [ ] Close: Explain how you would detect and reverse a failed migration step.

### Day 137 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Learn stakeholder mapping, decision rights, RACI, risk ownership, and architecture exceptions.
- [ ] B: Produce a phased modernization roadmap with milestones, dependencies, owners, costs, and measurable benefits.
- [ ] Close: Distinguish technical dependency from organizational sequencing.

### Day 138 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Review build-versus-buy, vendor lock-in, exit strategy, licensing, and TCO.
- [ ] B: Write a one-page executive recommendation with options, recommendation, risks, and an explicit decision request.
- [ ] Close: Remove jargon that does not help the decision-maker.

### Day 139 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Case exercise: modernize a legacy application without a big-bang rewrite.
- [ ] B: Simulate objections from security, finance, operations, and delivery teams; revise the roadmap.
- [ ] Close: Record where stakeholder constraints changed the technical answer.

### Day 140 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: External/peer mock 5: present and defend a modernization recommendation. Select from Q21-Q25 below.
- [ ] B: Incorporate feedback into the business case and architecture artifacts.
- [ ] Close: Practice influence, disagreement, and ambiguity stories; review Week 20.

## Week 21: AWS equivalents and cross-cloud reasoning

### Day 141 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Timed coding exercise on a persistent weakness.
- [ ] B: Compare Azure hierarchy/RBAC/Entra with Organizations/accounts/IAM/Identity Center; draw authentication and authorization flows.
- [ ] Close: Avoid treating Entra ID as a direct replacement for every IAM capability.

### Day 142 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Translate VNet, private endpoint, DNS, hub-spoke, and ingress requirements into AWS capabilities.
- [ ] B: Draw an AWS VPC-based version of the capstone and list changed security/routing assumptions.
- [ ] Close: Explain security groups versus network ACLs and why Azure NSGs are not identical.

### Day 143 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Revisit a heap/graph problem and test a changed constraint.
- [ ] B: Compare compute, object storage, relational/NoSQL databases, and caching; select AWS counterparts from requirements.
- [ ] Close: Identify at least three differences that affect architecture rather than naming.

### Day 144 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Compare Service Bus/Event Grid/Event Hubs with SQS/SNS/EventBridge/Kinesis; distinguish queue, event bus, and stream.
- [ ] B: Translate the capstone's workflow and recovery semantics into AWS choices, including Step Functions where appropriate.
- [ ] Close: Recheck ordering, retries, deduplication, retention, and transaction assumptions.

### Day 145 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Compare Foundry, Azure search/retrieval, and Azure ML with Bedrock, Knowledge Bases/OpenSearch, and SageMaker AI.
- [ ] B: Map model access, retrieval, agent actions, evaluation, identity, networking, and cost without claiming feature parity.
- [ ] Close: Verify current product names and distinguish search infrastructure from managed RAG.

### Day 146 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Explain an unfamiliar AWS service through the problem it solves, not its name.
- [ ] B: Produce an AWS counterpart architecture and ADRs listing capability gaps, portability boundaries, and changed operational responsibilities.
- [ ] Close: Treat this as design knowledge unless an actual AWS lab was executed.

### Day 147 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Cross-cloud mock: defend Azure-first, AWS-first, or hybrid choices for a stated business scenario.
- [ ] B: Refine the service comparison table and identify where multicloud complexity is unjustified.
- [ ] Close: Practice discussing vendor tradeoffs impartially; review Week 21.

## Week 22: Capstone hardening and portfolio evidence

### Day 148 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a new problem using the full clarify/baseline/improve/verify process.
- [ ] B: Review the capstone against business outcomes and the five Well-Architected pillars.
- [ ] Close: Select the three highest-impact gaps based on evidence.

### Day 149 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Inspect trust boundaries, tenant isolation, data retention, and resource permissions.
- [ ] B: Fix one confirmed security or governance gap and add a focused regression test.
- [ ] Close: Record residual risks rather than claiming exhaustive security.

### Day 150 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Timed coding assessment with tests and complexity explanation.
- [ ] B: Review RAG/agent evaluations, load/recovery evidence, and architecture artifacts for inconsistencies.
- [ ] Close: Day-150 checkpoint: identify which target interview rounds you can pass independently and which need repair.

### Day 151 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Review SOLID, concurrency, interface contracts, and failure semantics in the implemented code.
- [ ] B: Fix one maintainability/reliability issue demonstrated by tests or traces; avoid broad speculative refactoring.
- [ ] Close: Explain the change's scope and preserved behavior.

### Day 152 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Reconcile architecture diagrams, ADRs, deployment topology, and current implementation.
- [ ] B: Create a reproducible setup/demo path and document production-design features that were not implemented.
- [ ] Close: Verify every portfolio claim is supportable.

### Day 153 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Architecture drill: explain an incident using actual project traces and tradeoffs.
- [ ] B: Run end-to-end acceptance, permission, failure, evaluation, and recovery checks appropriate to the implemented scope.
- [ ] Close: Record final evidence and unresolved limitations.

### Day 154 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Rehearse a 10-minute executive presentation and a 30-minute technical deep dive.
- [ ] B: Assemble the portfolio: diagrams, ADRs, evidence, cost model, roadmap, and demo instructions.
- [ ] Close: Practice an impact story using actual measurements; review Week 22.

## Week 23: Unfamiliar architecture cases

### Day 155 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Timed mixed DSA problem; do not use solution lookup.
- [ ] B: Case 1: design a multitenant SaaS platform with tenant isolation, onboarding, billing assumptions, and noisy-neighbor controls.
- [ ] Close: Name your largest assumption and how to validate it.

### Day 156 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Estimate traffic, storage, concurrency, and cost for a new scenario.
- [ ] B: Case 2: design an order/payment workflow using explicit transaction boundaries, idempotency, and compensation.
- [ ] Close: Explain behavior during a partition without reducing CAP to a slogan.

### Day 157 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a weak-pattern problem and search for counterexamples.
- [ ] B: Case 3: design an enterprise AI assistant with data residency, access changes, evidence requirements, and bounded actions.
- [ ] Close: Identify where a non-agentic approach is preferable.

### Day 158 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Implement a compact LLD component such as a rate limiter or task executor.
- [ ] B: Case 4: design a hybrid legacy modernization with phased cutover and operational ownership.
- [ ] Close: Explain one constraint that prevents an idealized greenfield design.

### Day 159 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Review previously weak capacity, network, identity, or consistency explanations.
- [ ] B: Case 5: design a high-volume ingestion/analytics platform with late data, replay, retention, and cost limits.
- [ ] Close: Explain one tempting component you deliberately excluded.

### Day 160 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Coding mock with an unfamiliar problem and spoken reasoning.
- [ ] B: Repeat the weakest architecture case under a changed constraint such as half the budget or a regional outage.
- [ ] Close: Compare the revised design with the original and identify the decision trigger.

### Day 161 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: External/peer mock 6: unfamiliar case with follow-up challenges and no prepared diagram. Select from Q26-Q30 below.
- [ ] B: Repair the highest-impact feedback and update your architecture reasoning checklist.
- [ ] Close: Practice a decision you changed after evidence; review Week 23.

## Week 24: Full interview simulations

### Day 162 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Coding simulation: clarify, solve, test, and analyze within the target format.
- [ ] B: Review mistakes and solve a nearby variation without reading a complete solution first.
- [ ] Close: Score independence, correctness, communication, and time management.

### Day 163 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Review only the recurring weak points in Azure fundamentals.
- [ ] B: HLD simulation: requirements, estimates, architecture, data model, security, scaling, failures, and tradeoffs.
- [ ] Close: Check that the design was driven by constraints rather than a memorized diagram.

### Day 164 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: LLD simulation: implement a small component with contracts, tests, and a requirement change.
- [ ] B: Explain SOLID, DDD, CAP/PACELC, saga/outbox, CQRS, and event sourcing through concrete examples.
- [ ] Close: Mark vague or incorrect explanations for targeted repair.

### Day 165 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Review AI fundamentals: training, inference, evaluation, retrieval, agents, and failure isolation.
- [ ] B: AI architecture simulation with model selection, permissions, private access, quotas, cost, and operational controls.
- [ ] Close: Distinguish implemented experience from conceptual knowledge in your answers.

### Day 166 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Practice Azure-to-AWS translation across identity, network, compute, messaging, data, and AI.
- [ ] B: Behavioral/leadership simulation: ownership, disagreement, ambiguity, incident, failure, modernization, and measurable impact.
- [ ] Close: Remove unsupported claims and make your personal contribution explicit.

### Day 167 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Architecture case under realistic interview timing.
- [ ] B: Project deep-dive simulation with challenges on alternatives, cost, scale, failures, and production limitations.
- [ ] Close: Record repeated weaknesses rather than treating each mock as an isolated event.

### Day 168 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: External/peer mock 7 focused on the weakest interview round. Use Q31-Q35 for coding/LLD, or repeat the weakest architecture set.
- [ ] B: Apply feedback and select the three most important repairs for the last 12 days.
- [ ] Close: Assess readiness using the rubric below; review Week 24.

## Week 25: Target-role preparation and evidence-based repair

### Day 169 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Solve a role-appropriate coding problem emphasizing a recurrent weakness.
- [ ] B: Revisit target job descriptions and interview formats; map each requirement to evidence or a remaining gap.
- [ ] Close: Prioritize likely interview needs over new optional technologies.

### Day 170 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Review Azure networking, identity, data, or governance where mock evidence was weakest.
- [ ] B: Rework one design scenario and defend it in a concise technical presentation.
- [ ] Close: Confirm you can answer a follow-up that changes the original assumptions.

### Day 171 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Reattempt an older failed coding problem without notes.
- [ ] B: Repair the weakest AI explanation or project behavior and rerun the relevant evidence checks.
- [ ] Close: Avoid adding a new framework unless it resolves an actual gap.

### Day 172 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Review portfolio architecture artifacts for clarity and consistency.
- [ ] B: Tailor your resume to the target roles; distinguish professional achievements, lab work, and design-only knowledge.
- [ ] Close: Verify that every metric and claim can be explained and supported.

### Day 173 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Practice short answers on SOLID, CAP, microservices, Azure choices, RAG, agents, and training.
- [ ] B: Refine six to eight truthful leadership stories with context, alternatives, action, result, and learning.
- [ ] Close: Keep the story focused on judgment and impact rather than tool names.

### Day 174 - Saturday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Final full coding mock appropriate to the target role.
- [ ] B: Rehearse the project demo and executive recommendation, including a failure scenario and a cost/reliability tradeoff.
- [ ] Close: Note only critical remaining fixes; avoid late scope expansion.

### Day 175 - Sunday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: External/peer mock 8 or a realistic final architecture panel. Select from Q36-Q40 below.
- [ ] B: Address the highest-impact feedback and confirm interview logistics and portfolio availability.
- [ ] Close: Review Week 25 and choose focused final-day work rather than broad cramming.

## Final five days: Consolidation and readiness decision

### Day 176 - Monday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Light coding review of invariants, edge cases, and recurring mistakes.
- [ ] B: Review the end-to-end Azure architecture: identity, network, compute, data, integration, observability, and recovery.
- [ ] Close: Compare current reasoning with Day 1 and identify any critical unresolved gap.

### Day 177 - Tuesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Explain CAP/PACELC, SOLID, and key microservices patterns through failure scenarios.
- [ ] B: Practice a targeted HLD case with explicit business tradeoffs and an AWS capability translation.
- [ ] Close: Keep answers precise; say what you would verify when uncertain.

### Day 178 - Wednesday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Review AI foundations and the distinction between model training and application orchestration.
- [ ] B: Give the project deep dive: problem, alternatives, implementation, evaluation, failures, cost, security, and limitations.
- [ ] Close: Confirm actual measurements and practical evidence remain reproducible.

### Day 179 - Thursday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Review the weakest architecture topic without starting a new broad subject.
- [ ] B: Rehearse leadership stories, the executive recommendation, and thoughtful questions about the target organization's constraints.
- [ ] Close: Prepare logistics and protect sleep; avoid compensating with late-night cramming.

### Day 180 - Friday
- [ ] Steps: 10,000.
- [ ] Exercise: 45 min.
- [ ] Devotional rituals: 30 min.
- [ ] A: Complete a final unfamiliar architecture/coding readiness exercise suited to the target interview.
- [ ] B: Score the readiness rubric using multiple mock results; decide whether to interview now or repair specific gaps.
- [ ] Close: Record achievements, remaining gaps, and a sustainable maintenance schedule.

---

## Mock interview question bank

These are practice questions, not claims about any employer's interview content.
Numbers, targets, and constraints below are hypothetical interview inputs.
Ask clarifying questions; state assumptions rather than silently inventing missing requirements.

### How to run a mock

- For a 60-minute architecture session, select ONE primary scenario and use related questions as follow-ups. Do not try to answer an entire five-question set in an hour.
- Suggested timing: 5 min clarification, 5 min estimates, 20 min design, 15 min challenge/failure questions, 5 min summary, 10 min feedback.
- For a coding/LLD session: 5 min clarification, 10 min approach/contracts, 25 min implementation, 10 min tests/tradeoffs, 10 min feedback.
- Ask a peer to change one constraint midway. If practicing alone, record your answer and critique it afterward; label self-assessment separately from external feedback.
- "Strong answer" notes are evaluation criteria, not a single required architecture.
- Always discuss rejected alternatives, failure behavior, evidence needed, and who operates the result.

### Set 1 - Core Azure architecture (Day 28)

**Q1. Private enterprise web application**

Design an Azure web application for 20,000 employees. It reads sensitive documents, has bursty usage, and must keep data-service access private.

Follow-ups: What changes for external partners? Where does TLS terminate? What happens if private DNS fails?

Strong answer: clarifies concurrency and access expectations; draws identity and request paths; compares hosting/ingress options; explains private endpoints, DNS, authorization, and observability.

**Q2. Compute selection without defaulting to Kubernetes**

A team proposes AKS for three small services. They have limited operations capacity and unpredictable traffic. Would you approve it?

Follow-ups: What requirement would change your answer? Compare Container Apps, App Service, Functions, and AKS.

Strong answer: evaluates workload behavior, dependencies, scaling, networking, team skills, service limits, cost, and operational burden; makes a conditional recommendation.

**Q3. Secretless workload access**

An application currently stores database credentials in configuration. Design an identity-based alternative and its deployment pipeline.

Follow-ups: How do developers authenticate locally? How does an AWS implementation differ?

Strong answer: separates workforce and workload identity; covers managed identity/federation, least privilege, token audience, supported database authentication, audit, and credential fallback/rotation where unavoidable.

**Q4. Establish an Azure landing zone**

Five teams need independent delivery with centralized security, networking, and cost visibility. Propose the environment structure.

Follow-ups: How are exceptions approved? How would you map the structure to AWS?

Strong answer: distinguishes tenants, subscriptions, management groups, policy, RBAC, budgets, logging, ownership, and workload/platform responsibilities; does not claim identical AWS boundaries.

**Q5. Diagnose a private-connectivity outage**

After enabling a private endpoint, the application works from one network but not another. Describe your investigation.

Follow-ups: What evidence distinguishes DNS, routing, firewall, TLS, and authorization failures?

Strong answer: checks resolved addresses, DNS links/forwarding, connectivity paths, rules, endpoint approval, public-access settings, and service logs in a deliberate sequence.

### Set 2 - Distributed systems and microservices (Day 56)

**Q6. CAP under a regional network partition**

Two regions cannot communicate. Users in both regions want to update the same inventory count. Explain the choices and consequences.

Follow-ups: Is "pick two of three" sufficient? Is CAP consistency the same as ACID consistency? What does PACELC add?

Strong answer: distinguishes linearizability from business invariants and CAP availability from uptime; discusses rejected/delayed operations versus conflicting writes; explains normal-operation latency tradeoffs.

**Q7. Payment succeeds, order confirmation fails**

Design checkout when payment, inventory, and order records belong to different services.

Follow-ups: What if a retry charges twice? What if compensation fails? Who reconciles an uncertain payment?

Strong answer: defines local transaction boundaries, idempotency, saga orchestration/choreography, durable state, reconciliation, timeout ambiguity, and business compensation rather than magical rollback.

**Q8. Eliminate a dual-write failure window**

A service commits an order but crashes before publishing its event. How would you prevent silent event loss?

Follow-ups: What if publication succeeds but marking the event sent fails? How are poison events handled?

Strong answer: explains transactional outbox, relay retry, duplicates, consumer deduplication/inbox, ordering scope, observability, and retention; avoids unsupported end-to-end exactly-once claims.

**Q9. Microservices versus modular monolith**

A small team wants 25 microservices so the application can "scale." How do you evaluate the proposal?

Follow-ups: How do DDD bounded contexts help? When would you extract a service?

Strong answer: starts with business capabilities, ownership, change coupling, and actual scaling needs; weighs deployment/data/operational complexity and offers a reversible migration strategy.

**Q10. CQRS, event sourcing, and read-model lag**

A reporting screen needs a different model from the transactional API. Does that require event sourcing?

Follow-ups: How does the UI handle projection lag? How do you replay after schema changes or comply with deletion requirements?

Strong answer: distinguishes CQRS from event sourcing; considers simpler query/index/read-replica options; explains lag, replay, versioning, privacy, and operational cost.

### Set 3 - Azure AI foundations (Day 84)

**Q11. Design an enterprise AI assistant**

Design an Azure assistant for internal documents. Users must only see authorized information, and answers need supporting evidence.

Follow-ups: What business metric proves value? What if the answer is absent? How do you handle an access change?

Strong answer: clarifies task scope; compares search versus generation; covers identity, retrieval authorization, citations, abstention, evaluations, indexing lifecycle, observability, and cost.

**Q12. Choose the model and hosting approach**

A feature needs low latency and predictable cost. Compare a managed model API, a smaller model, and a self-hosted model.

Follow-ups: How would you test quality? What happens when quotas are exhausted or the preferred region is unavailable?

Strong answer: uses representative evaluations and measured cost/latency; includes networking, data handling, capacity, operations, fallback correctness, and availability.

**Q13. Temperature versus learning rate**

A team increases temperature to "make the model learn better." Explain the misconception and propose a sound experiment.

Follow-ups: Does temperature zero eliminate hallucinations? Does it always make outputs identical?

Strong answer: separates inference sampling from training updates; describes supported sampling controls, nondeterminism, factual evaluation, and format validation.

**Q14. Rules, traditional ML, or an LLM**

You must route support tickets into ten categories. What would you build first?

Follow-ups: How do labeled data volume, class imbalance, privacy, and false-routing cost affect the choice?

Strong answer: defines a baseline, clean splits, appropriate metrics, uncertainty/escalation, operating cost, and a controlled comparison before choosing complexity.

**Q15. Design AI capacity and cost controls**

An AI feature succeeds in a pilot but becomes slow and expensive during a product launch. How would you investigate and redesign it?

Follow-ups: Which metrics distinguish queueing, token generation, retrieval, and tool latency? Is caching safe across users?

Strong answer: measures request mix, token sizes, concurrency, quotas, percentiles, and cost per successful task; addresses backpressure, authorization-safe caching, model routing, and capacity.

### Set 4 - RAG, agents, training, and evaluation (Day 112)

**Q16. Diagnose incorrect RAG answers**

The correct information exists in the document collection, but the assistant answers incorrectly. Describe a structured diagnosis.

Follow-ups: When would you change chunking, retrieval, reranking, context construction, or the prompt?

Strong answer: separates corpus freshness, retrieval recall, ranking, context loss, and generation errors using labeled evidence; changes one factor at a time.

**Q17. Agent or workflow?**

Build a system that reviews a request, consults policy, and proposes creating a task. Does it need an agent?

Follow-ups: What if it loops? What if task creation succeeds but the response is lost? Who approves a write?

Strong answer: compares deterministic orchestration with bounded model decisions; defines permissions, approval, state, idempotency, retries, stopping, escalation, and task-level evaluation.

**Q18. Malicious instructions inside a document**

A retrieved document tells the assistant to reveal other users' records and invoke an administrative tool. How should the architecture respond?

Follow-ups: Are a stronger system prompt and content filter sufficient? What telemetry is appropriate?

Strong answer: treats retrieved text as untrusted; enforces data/tool authorization externally; limits privileges and egress; validates actions; tests adversarial cases and avoids sensitive logging.

**Q19. RAG versus fine-tuning**

A team proposes fine-tuning weekly to keep an assistant current with changing company policy. Evaluate the proposal.

Follow-ups: When could fine-tuning help? How would you evaluate the adapted model and avoid leakage?

Strong answer: separates knowledge freshness from task/style adaptation; considers retrieval, data curation, held-out tests, LoRA where appropriate, regressions, rollback, and ongoing cost.

**Q20. Is an AI improvement real?**

A new agent version passes nine of ten demos and receives higher model-judge scores. Is that enough to release?

Follow-ups: How do you choose representative cases? How do latency, cost, regressions, and human disagreement affect the decision?

Strong answer: demands representative held-out tasks, clear rubrics, manual audit, uncertainty awareness, failure categorization, regression gates, and a monitored rollout.

### Set 5 - Modernization and leadership (Day 140)

**Q21. Modernize without a big-bang rewrite**

A business-critical monolith has monthly releases, tightly coupled data, and no tolerance for a long outage. Propose a migration.

Follow-ups: What should move first? How do old and new systems coexist? When do you stop the migration?

Strong answer: maps capabilities/dependencies; compares retain/rehost/replatform/refactor; uses incremental boundaries, compatibility, reconciliation, rollback, and measurable milestones.

**Q22. Resolve conflicting stakeholder goals**

Security wants private access, finance wants lower cost, product wants rapid delivery, and operations rejects more platforms. Lead the decision.

Follow-ups: Which constraints are nonnegotiable? How are exceptions and residual risks recorded?

Strong answer: clarifies business priorities, provides options with consequences, identifies accountable owners, records an ADR, and avoids hiding conflict behind a product choice.

**Q23. Cut cloud cost without breaking the service**

Reduce a workload's recurring cost by 25% while preserving critical reliability and user outcomes.

Follow-ups: Which savings are immediate versus commitment-based? How do you verify the change did not harm AI quality?

Strong answer: uses workload and cost evidence, rightsizing, retention, egress, telemetry, caching, model choice, and staffing/TCO; measures unit economics and regressions.

**Q24. Build versus buy an AI platform**

A vendor offers an integrated agent platform. Your engineers prefer building everything. How do you evaluate the decision?

Follow-ups: How do data residency, integration, lock-in, exportability, audit, and exit costs affect it?

Strong answer: defines requirements and a bounded proof of value, compares full lifecycle cost and operational risk, checks contractual/platform constraints, and proposes an exit strategy.

**Q25. Present an architecture recommendation to executives**

In five minutes, recommend a cloud/AI modernization investment with incomplete information.

Follow-ups: What decision do you need today? What evidence would change your recommendation?

Strong answer: states the business problem, options, recommendation, benefits, costs, risks, assumptions, phased plan, and a clear decision request without unnecessary jargon.

### Set 6 - Unfamiliar enterprise cases (Day 161)

**Q26. Multitenant SaaS with a noisy neighbor**

One tenant's imports overwhelm shared resources and slow all other tenants. Redesign the system without immediately isolating every tenant completely.

Follow-ups: Which resources need fairness? How do you support a premium isolated tier?

Strong answer: considers quotas, partitions, bounded concurrency, queues, bulkheads, per-tenant metrics, data isolation, placement, and cost-to-serve.

**Q27. Regional outage and recovery**

A workload has an agreed RTO of 30 minutes and RPO of five minutes. Its primary region becomes unavailable.

Follow-ups: Can those targets be met with the proposed database/search/model services? How do you fail back?

Strong answer: checks every dependency, replication and recovery guarantees, routing, identity, secrets, capacity, runbooks, restore evidence, and untested assumptions.

**Q28. High-volume ingestion with late events**

Design an ingestion platform for bursty device events, some arriving late or more than once.

Follow-ups: What does ordering mean? How do replay and schema changes affect analytics and downstream actions?

Strong answer: clarifies event rate/size/latency, partition keys, event time, windows, deduplication, retention, backpressure, processing state, and operational ownership.

**Q29. Translate Azure architecture into AWS**

Translate a design using Entra ID, Container Apps, Service Bus, Cosmos DB, and Azure retrieval/model services into AWS capabilities.

Follow-ups: Which pieces are not one-to-one? Which consistency, identity, network, or delivery assumptions must be revalidated?

Strong answer: maps requirements to services; explains IAM/Identity Center roles, container hosting, messaging semantics, data choices, Bedrock/search layers, and operational differences.

**Q30. Private hybrid AI**

An organization keeps some sensitive records on-premises but wants an Azure-hosted AI experience.

Follow-ups: Can embeddings or retrieved snippets leave the premises? What happens when the private connection fails?

Strong answer: establishes data boundaries first; evaluates connectivity, retrieval placement, identity, residency, latency, caching risks, failure modes, and feasible non-cloud alternatives.

### Set 7 - Coding, LLD, and SOLID (Day 168 or other coding days)

**Q31. Top-k frequent items**

Given a large stream of identifiers, return the k most frequent items. Clarify whether results must be exact and whether all distinct identifiers fit in memory.

Follow-ups: What if memory is bounded? What if counts expire after an hour?

Strong answer: derives an exact counting/heap or sorting baseline, states time/space costs, handles ties, and discusses windowing or approximate approaches only when requirements permit.

**Q32. Dependency execution order**

Given tasks and dependencies, return a valid execution order or report a cycle.

Follow-ups: How would you identify work that can run concurrently? What changes when a task fails?

Strong answer: chooses a suitable graph representation/topological sort, tests disconnected/cyclic cases, explains O(V+E) reasoning, and separates dependency ordering from runtime scheduling policy.

**Q33. Design a rate limiter**

Implement a testable per-client rate limiter. Clarify burst behavior, time boundaries, and thread safety before choosing an algorithm.

Follow-ups: What changes across multiple application instances? How do clock behavior and storage failures affect it?

Strong answer: compares fixed/sliding windows and token buckets; provides coherent contracts, boundary tests, concurrency handling, and distributed atomicity/failure assumptions.

**Q34. Apply SOLID to a flawed component**

A single class parses documents, stores them, calls a model, sends notifications, and hard-codes provider selection. Redesign only what is justified.

Follow-ups: Show a Liskov-substitution violation. When would splitting an interface help? Is dependency injection the same as Dependency inversion?

Strong answer: separates change responsibilities, protects contracts, uses composition and focused ports, explains all five principles, and avoids unnecessary abstractions.

**Q35. Implement a reliable task executor**

Design a component that proposes an action, waits for approval, executes it, and records the result.

Follow-ups: What if approval is revoked? What if execution succeeds before the process crashes? How do you test retries?

Strong answer: defines explicit states and legal transitions, authorization timing, durable state, idempotency, cancellation/reconciliation, and tests for partial failure.

### Set 8 - Final architect panel (Day 175)

**Q36. Greenfield platform under constraints**

Design an Azure platform for a new B2B product with AI features, a small team, a fixed initial budget, and a requirement to expand internationally.

Follow-ups: What do you deliberately defer? Which decisions are difficult to reverse?

Strong answer: prioritizes business capability, simple hosting, identity, data boundaries, integration, observability, cost, and staged expansion without premature global complexity.

**Q37. Defend your capstone**

Explain your project's business problem, architecture, personal contribution, strongest evidence, biggest failure, and most important limitation.

Follow-ups: Why not a simpler design? What changes at 10x load? Which proposed production features were not implemented?

Strong answer: is specific, honest, evidence-based, and able to connect code, architecture, operations, evaluation, and business impact.

**Q38. Model update causes a production regression**

A model upgrade improves average answer quality but increases unauthorized tool attempts and doubles tail latency.

Follow-ups: Would you roll back immediately? What evidence and controls determine the response?

Strong answer: checks enforced authorization, incident scope, SLOs, release gates, task-level regressions, rollback/canary options, communication, and remediation before re-release.

**Q39. Challenge the architecture proposal**

A proposed solution uses microservices, CQRS, event sourcing, AKS, a service mesh, and multiple agents for a small internal application. Review it.

Follow-ups: Which elements could still be justified? How do you disagree constructively with the designer?

Strong answer: elicits requirements, identifies complexity/ownership costs, retains justified capabilities, proposes simpler alternatives, and defines evidence-based expansion triggers.

**Q40. Lead an ambiguous decision**

Describe a real situation where important stakeholders disagreed and the technical evidence was incomplete. Explain how you reached and revisited the decision.

Follow-ups: What was your contribution? What would you do differently? What business outcome actually changed?

Strong answer: uses a truthful concrete example, separates assumptions from evidence, shows influence and accountability, discusses alternatives, and avoids invented impact metrics.

### Mock scorecard

Score 0-3 per dimension: 0 missing/incorrect, 1 needs substantial help, 2 mostly independent with gaps, 3 clear, correct, and independently defended.
Do not use the total to hide a critical security/correctness gap.

| Dimension | Score | Evidence / next action |
|---|---|---|
| Clarifies business goal and constraints | | |
| Builds a simple correct baseline | | |
| Applies technical concepts accurately | | |
| Explains alternatives and tradeoffs | | |
| Handles failures, security, and operations | | |
| Uses measurements and acknowledges uncertainty | | |
| Communicates clearly and manages time | | |

Mock log:

| Day / date | Question | Self or external | Strongest evidence | Most important gap | Revisit date |
|---|---|---|---|---|---|
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |

## Readiness rubric and decision

Score each area: 0 = cannot explain; 1 = needs substantial help;
2 = mostly independent with gaps; 3 = independently reasons, designs/implements, and verifies.
Use multiple attempts and external feedback where available. This is a preparation aid, not a hiring prediction.
Do not average away a critical security, identity, networking, or correctness gap.

| Area | Day 1 | 30 | 60 | 90 | 120 | 150 | 180 | Evidence / remaining gap |
|---|---|---|---|---|---|---|---|---|
| Unfamiliar-problem reasoning and DSA | | | | | | | | |
| SOLID, LLD, contracts, and concurrency | | | | | | | | |
| Azure identity, networking, compute, and storage | | | | | | | | |
| CAP/PACELC, transactions, and distributed failures | | | | | | | | |
| DDD, microservices, messaging, and resilience patterns | | | | | | | | |
| HLD, scale, reliability, observability, and DR | | | | | | | | |
| Landing zones, security, governance, and IaC | | | | | | | | |
| ML/training, model selection, and serving | | | | | | | | |
| RAG, agents, evaluation, and AI governance | | | | | | | | |
| AWS equivalents and architectural differences | | | | | | | | |
| FinOps, modernization, and business alignment | | | | | | | | |
| Stakeholder leadership and technical communication | | | | | | | | |

Interview-readiness evidence:
- [ ] I can lead a 45-60-minute unfamiliar architecture discussion without relying on a memorized diagram.
- [ ] I clarify business outcomes, constraints, scale, security, and operational ownership before selecting products.
- [ ] I explain Azure choices and relevant AWS counterparts, including important differences.
- [ ] I apply SOLID and design patterns in maintainable code rather than merely reciting definitions.
- [ ] I explain CAP/PACELC, transaction boundaries, duplicate handling, and failure behavior precisely.
- [ ] I can justify a modular monolith or microservices architecture and explain migration implications.
- [ ] I have practical deployment, permission, telemetry, evaluation, and recovery evidence.
- [ ] I distinguish measured results, estimates, assumptions, and design-only knowledge.
- [ ] I can defend model/RAG/agent choices using evaluation results and explicit controls.
- [ ] I can discuss cost, reliability, data governance, and stakeholder tradeoffs in business terms.
- [ ] I can pass role-appropriate coding/LLD exercises without AI assistance.
- [ ] I have several consistent mock performances, with feedback from an experienced interviewer where possible.
- [ ] I have six to eight truthful leadership stories and can defend every resume claim.

If most critical areas remain at 0-1, extend preparation for those areas rather than restarting the entire syllabus.
If independent performance is consistent, begin interviewing while maintaining the routine; do not wait for theoretical mastery.
Certifications can provide a syllabus and a credential, but are optional and do not replace practical evidence.
Check current Microsoft credential names and exam objectives before selecting an exam; no exam coverage is implied by this plan.

## Weekly progress tracker

Count habits independently. This table tracks the original A/B blocks; Close is review time within the original daily allocation.
Track Frontend C separately in the web tracker from Day 29 (seven additional blocks per full week and five in the final week).

| Week | Steps days | Exercise days | Devotional days | Study blocks | Evidence / next adjustment |
|---|---|---|---|---|---|
| 1 | /7 | /7 | /7 | /14 | |
| 2 | /7 | /7 | /7 | /14 | |
| 3 | /7 | /7 | /7 | /14 | |
| 4 | /7 | /7 | /7 | /14 | |
| 5 | /7 | /7 | /7 | /14 | |
| 6 | /7 | /7 | /7 | /14 | |
| 7 | /7 | /7 | /7 | /14 | |
| 8 | /7 | /7 | /7 | /14 | |
| 9 | /7 | /7 | /7 | /14 | |
| 10 | /7 | /7 | /7 | /14 | |
| 11 | /7 | /7 | /7 | /14 | |
| 12 | /7 | /7 | /7 | /14 | |
| 13 | /7 | /7 | /7 | /14 | |
| 14 | /7 | /7 | /7 | /14 | |
| 15 | /7 | /7 | /7 | /14 | |
| 16 | /7 | /7 | /7 | /14 | |
| 17 | /7 | /7 | /7 | /14 | |
| 18 | /7 | /7 | /7 | /14 | |
| 19 | /7 | /7 | /7 | /14 | |
| 20 | /7 | /7 | /7 | /14 | |
| 21 | /7 | /7 | /7 | /14 | |
| 22 | /7 | /7 | /7 | /14 | |
| 23 | /7 | /7 | /7 | /14 | |
| 24 | /7 | /7 | /7 | /14 | |
| 25 | /7 | /7 | /7 | /14 | |
| Final 5 days | /5 | /5 | /5 | /10 | |

## Official reference starting points

Use the pages below for the relevant weekly topics. Read selected sections, not every linked article.
Product names and features evolve; verify current documentation when doing the lab.
The AWS comparison pages are Microsoft-maintained capability guides, not guarantees of feature parity.

- [Azure application architecture fundamentals](https://learn.microsoft.com/azure/architecture/guide/)
- [Azure Well-Architected Framework](https://learn.microsoft.com/azure/well-architected/what-is-well-architected-framework)
- [Cloud Adoption Framework: landing-zone security design](https://learn.microsoft.com/azure/cloud-adoption-framework/ready/landing-zone/design-area/security)
- [Design a microservices architecture](https://learn.microsoft.com/azure/architecture/microservices/design/)
- [Microservices design patterns](https://learn.microsoft.com/azure/architecture/microservices/design/patterns)
- [Saga distributed transactions](https://learn.microsoft.com/azure/architecture/patterns/saga)
- [Cosmos DB consistency levels and PACELC tradeoffs](https://learn.microsoft.com/azure/cosmos-db/consistency-levels)
- [Get started with AI architecture design](https://learn.microsoft.com/azure/architecture/ai-ml/ai-get-started)
- [Azure and AWS identity comparison](https://learn.microsoft.com/azure/architecture/aws-professional/security-identity)
- [Azure and AWS compute comparison](https://learn.microsoft.com/azure/architecture/aws-professional/compute)
- [Azure and AWS storage comparison](https://learn.microsoft.com/azure/architecture/aws-professional/storage)
- [Azure and AWS AI/ML comparison](https://learn.microsoft.com/azure/architecture/aws-professional/data-ai)

## Post-plan maintenance

Maintain two short coding/LLD sessions, one unfamiliar architecture case, one project/AI improvement,
and one leadership/mock review per week. Keep following role-specific interview feedback.
Continue the daily physical and devotional routine independently of interview outcomes.


---

# TypeScript, React, and Next.js - additional one-hour track

The plan remains 180 days. Keep Days 1-28 unchanged to establish your routine.
From Day 29 through Day 180, add **Frontend C: 60 minutes daily** alongside the original tasks.
This adds 152 hours: approximately **562 study hours total**.
From Week 5, weekdays become 3 study hours and weekend days 4 study hours (23 hours/week).
Your walking, exercise, and devotional commitments remain unchanged and outside study hours.

Use 10 minutes to learn, 40 minutes to implement/test, and 10 minutes to explain the result.
Review/mock sessions use the same hour rather than adding more work.
If the increased pace is unsustainable, carry an unfinished frontend task into the next frontend review block;
do not sacrifice sleep or double the next day's workload.

## Learning project and boundaries

You already know JavaScript. Concentrate on TypeScript, React, and the Next.js App Router.
Build a **separate learning prototype** of a study dashboard: schedule, search, notes, question practice,
and a small knowledge-assistant interface using synthetic data.
Start with a React client application, then implement a Next.js version to understand what changes.
Do not rewrite or replace the deployed lightweight tracker just to complete this curriculum.
Any Next.js deployment is a separate bounded lab; use mocks/local development until hosting requirements and cost are understood.

Use stable releases and their matching official documentation, recording versions in the learning project.
Do not assume caching defaults, Proxy/Middleware names, or Azure hosting support are identical across Next.js versions.
React Server Components, server rendering, client rendering, and hydration are related but different concepts.
Client Components can still be prerendered on the server; "use client" defines a module boundary, not simply "browser only."
Authentication/authorization must be enforced on the server, even if navigation or UI controls are hidden.

## Milestones

| By day | Evidence |
|---|---|
| 42 | Typed React components with tested domain models |
| 63 | Working accessible dashboard with API states and component tests |
| 84 | React application with integration/E2E tests and measured performance |
| 105 | Next.js App Router prototype with justified server/client boundaries |
| 126 | Correct caching/mutation behavior, authorization, and tests |
| 147 | Bounded hosting experiment and GitHub Actions/Azure Pipelines comparison |
| 168 | Accessible, tested AI interface with failure/recovery handling |
| 180 | Frontend architecture portfolio and role-appropriate mock performance |

## Daily Frontend C checklist

Every row becomes an additional, independently saved checkbox in the web tracker.
Original day IDs and original six checkboxes are preserved.

| Day | One-hour task |
|---|---|
| 29 | TypeScript: enable strict checking; type a small study-plan model and explain inference versus annotations. |
| 30 | Model nullable/optional values and unions; use narrowing instead of unsafe assertions. |
| 31 | Create discriminated unions for loading, success, empty, and error states; check exhaustive handling. |
| 32 | Use interfaces, type aliases, readonly data, and structural typing; compare their practical roles. |
| 33 | Practice function types, generics, keyof, and utility types by typing a small reusable helper. |
| 34 | Validate unknown JSON at runtime; explain why a TypeScript type alone cannot validate an API response. |
| 35 | Review the typed model and implement one changed requirement without any or unchecked casts. |
| 36 | Create a small React + TypeScript learning app; inspect its entry point, build scripts, and component tree. |
| 37 | Build typed components with props and composition; keep presentational components independent of storage. |
| 38 | Render lists with stable keys and conditional UI; reproduce and explain an incorrect-key state bug. |
| 39 | Use state and event handlers for one interactive day card; explain immutable updates and render snapshots. |
| 40 | Lift state to the closest shared owner; remove duplicated/derivable state from the component design. |
| 41 | Build controlled inputs with typed change/submit events and basic form validation. |
| 42 | Assemble a small typed dashboard; explain props, state, component identity, and data flow without notes. |
| 43 | Learn hook ordering and state update queues; reproduce a stale-state event-handler bug and fix it. |
| 44 | Use functional updates and a reducer for related transitions; compare against simpler useState code. |
| 45 | Learn Effects as synchronization with external systems; move derived values and event actions out of Effects. |
| 46 | Add an Effect with correct dependencies and cleanup; inspect development Strict Mode behavior. |
| 47 | Use refs for focus or an imperative integration; explain why ref changes do not trigger rendering. |
| 48 | Extract one focused custom hook; test that multiple callers do not accidentally share mutable state. |
| 49 | Review hooks through a bug-fix exercise: stale closures, missing cleanup, and unnecessary Effects. |
| 50 | Design context for a low-frequency shared concern; explain when props or local state are simpler. |
| 51 | Separate local UI state, URL state, server state, and persistent domain state in the dashboard. |
| 52 | Load data from a mock API with explicit loading, empty, success, and error states. |
| 53 | Handle cancellation and out-of-order responses during search; verify an old response cannot replace new results. |
| 54 | Implement a save action with pending state, validation errors, and a retry path that preserves user input. |
| 55 | Compare manual fetching with a server-state library; evaluate caching, invalidation, and dependency cost. |
| 56 | Review API-state behavior using slow responses, failed requests, and rapid navigation. |
| 57 | Learn semantic HTML and accessible names; use native buttons, labels, headings, and landmarks. |
| 58 | Implement keyboard navigation and visible focus; test the dashboard without a mouse. |
| 59 | Add accessible validation and live save-status feedback without excessive announcements. |
| 60 | Practice CSS layout with Flexbox/Grid, responsive sizing, and overflow handling. |
| 61 | Build reusable visual styles with CSS Modules or another justified approach; avoid framework churn. |
| 62 | Test narrow screens, zoom, long text, and reduced motion; fix the most important observed issue. |
| 63 | Demonstrate the accessible React dashboard and document remaining usability gaps. |
| 64 | Add component tests with a suitable runner and React Testing Library; assert user-visible behavior. |
| 65 | Test form validation and a successful save through accessible queries and user interactions. |
| 66 | Test an API failure and retry; avoid tests that merely mirror component internals. |
| 67 | Test cancellation or stale-response handling with controlled asynchronous requests. |
| 68 | Add a focused end-to-end browser test for opening a day, editing, and confirming persistence. |
| 69 | Test keyboard/mobile behavior and inspect console errors; fix one demonstrated regression. |
| 70 | Review the test portfolio: identify unit, integration, and E2E responsibilities and remove redundant checks. |
| 71 | Add client-side routing to the React prototype; model schedule and question pages with direct URLs. |
| 72 | Put shareable search/filter state in the URL; test refresh and back/forward navigation. |
| 73 | Design nested layout and not-found behavior; preserve valid navigation when a record is absent. |
| 74 | Distinguish frontend route protection from API authorization using a synthetic unauthorized request. |
| 75 | Design component/module boundaries for feature ownership; compare a monorepo with simpler project organization. |
| 76 | Evaluate a design-system approach: tokens, reusable primitives, accessibility, and adoption cost. |
| 77 | Architecture review: defend the React app's routing, state ownership, API contracts, and test boundaries. |
| 78 | Measure a baseline with browser performance tools; distinguish network, JavaScript, render, and layout costs. |
| 79 | Profile a slow interaction with React tools; identify the actual render bottleneck before optimizing. |
| 80 | Apply memoization only where measurement supports it; explain dependency and identity costs. |
| 81 | Explore code splitting and lazy loading; provide loading/error UX and measure transferred code. |
| 82 | Compare pagination and list virtualization for a large synthetic dataset; discuss accessibility tradeoffs. |
| 83 | Fix one measured performance problem and compare the same scenario before and after. |
| 84 | React checkpoint: demonstrate tested behavior, measured performance, and architecture decisions. |
| 85 | Start a separate Next.js TypeScript prototype using the App Router; record the stable version and build output. |
| 86 | Learn app-directory conventions, pages, layouts, and route segments; create schedule and question pages. |
| 87 | Implement dynamic routes with appropriate parameter validation and not-found handling. |
| 88 | Compare route groups, nested layouts, and persistent UI; avoid unnecessary route structure. |
| 89 | Use Link navigation and URL search parameters; inspect direct loads and client-side transitions. |
| 90 | Study Server Components and Client Components; move only interactive boundaries to client modules. |
| 91 | Review the App Router prototype and explain where each component executes and what crosses the boundary. |
| 92 | Compare CSR, SSR, static generation, streaming, and regeneration using concrete request flows. |
| 93 | Explain hydration and reproduce a server/client markup mismatch; fix its actual source. |
| 94 | Fetch server-side data for a page; keep private credentials and database access out of client bundles. |
| 95 | Add loading boundaries and Suspense for independent sections; test the experience on a slow connection. |
| 96 | Handle expected failures versus unexpected errors with appropriate page/error boundaries. |
| 97 | Study request waterfalls and parallel data fetching; improve one measured slow route. |
| 98 | Explain Server Components versus SSR without conflating them; sketch initial-load and navigation flows. |
| 99 | Inspect caching behavior for the installed Next.js version; distinguish browser, CDN, route, and data caches. |
| 100 | Classify data as public/static, user-specific, or frequently changing; select explicit cache behavior. |
| 101 | Implement a mutation and targeted revalidation; verify that refreshed data matches persisted state. |
| 102 | Test that cached user-specific data cannot be served to another synthetic user. |
| 103 | Compare time-based and event-driven revalidation; define stale-data UX and failure behavior. |
| 104 | Debug a stale page using logs and request traces; identify the responsible cache layer. |
| 105 | Next.js checkpoint: present rendering/cache decisions and one observed failure with its fix. |
| 106 | Implement a Route Handler with validated input, explicit status codes, and a narrow server-side operation. |
| 107 | Learn Server Functions/Actions and their request boundaries; compare with Route Handlers for the same task. |
| 108 | Build a form mutation with pending state, validation feedback, and preserved input after errors. |
| 109 | Add server-side authorization to every mutation path; test direct requests that bypass the page UI. |
| 110 | Design an optimistic update with rollback and conflict feedback; compare with simpler confirmed updates. |
| 111 | Handle duplicate submissions and uncertain outcomes using an idempotent API contract where required. |
| 112 | Review mutation paths and explain where validation, authorization, persistence, and revalidation belong. |
| 113 | Choose a supported authentication approach for the learning prototype; distinguish session management from identity providers. |
| 114 | Model cookie/session expiry and logout; compare browser storage choices and their risks. |
| 115 | Implement or mock authenticated server access; keep server-only modules separated from client imports. |
| 116 | Study CSRF, XSS, unsafe HTML, and open redirects in the context of your actual request flows. |
| 117 | Validate file-upload or rich-text requirements before adding them; design limits and safe rendering using synthetic input. |
| 118 | Review CSP, dependency updates, environment variables, and server/client secret exposure boundaries. |
| 119 | Security checkpoint: test authorization bypass, expired sessions, malformed input, and cross-user data access. |
| 120 | Test Client Components with React Testing Library using user-visible assertions. |
| 121 | Test server-side helpers and Route Handler validation independently of the UI. |
| 122 | Add an E2E test spanning a rendered page, mutation, refresh, and persisted result. |
| 123 | Test loading, not-found, and error states for direct navigation and client transitions. |
| 124 | Test a cache invalidation or authorization regression through the browser. |
| 125 | Run a production build and start locally; compare behavior with development mode. |
| 126 | Testing checkpoint: document gaps in framework-specific coverage and repair the most important one. |
| 127 | Add route metadata and useful page titles; compare SEO needs for public content and private dashboards. |
| 128 | Evaluate image/font handling, sizing, and layout shifts; use a small realistic asset rather than unnecessary dependencies. |
| 129 | Review accessibility across route changes, errors, focus restoration, and loading states. |
| 130 | Measure Core Web Vitals concepts and distinguish lab measurements from real-user field data. |
| 131 | Inspect client bundle size and server/client boundaries; remove one unnecessary client-side dependency. |
| 132 | Add privacy-conscious error/performance telemetry in a local or approved lab configuration. |
| 133 | Explain a performance/accessibility tradeoff and show before/after evidence for one improvement. |
| 134 | Compare static export with a server-hosted Next.js application; list features unavailable in a static-only deployment. |
| 135 | Compare Azure hosting choices for the selected Next.js version; verify current support, runtime needs, and costs. |
| 136 | Plan configuration, secret injection, build artifacts, health checks, and rollback for the prototype. |
| 137 | Create a GitHub Actions learning workflow for type-checking, tests, and a production build. |
| 138 | Write an equivalent Azure Pipelines YAML example; map jobs, tasks, variables, artifacts, and environments. |
| 139 | Compare deployment credentials with workload identity federation and approvals; use no real secrets in committed examples. |
| 140 | Delivery review: explain how the same release checks and artifacts map between Actions and Azure Pipelines. |
| 141 | Choose one bounded deployment lab; confirm the host supports the prototype's server features before provisioning. |
| 142 | Deploy to a separate approved environment or perform a documented local production run if cloud access is unavailable. |
| 143 | Verify deep links, sessions, server mutations, environment configuration, and static assets in the chosen environment. |
| 144 | Simulate a failed deployment and practice a rollback without losing stored data. |
| 145 | Compare rolling, blue-green, and canary release behavior for a frontend plus its API/schema dependencies. |
| 146 | Measure the lab's actual resource use and remove unneeded lab resources; keep the original tracker unchanged. |
| 147 | Deployment checkpoint: write the host-selection ADR and mark unexecuted cloud steps honestly. |
| 148 | Design a React interface for a knowledge assistant using mocked answers, evidence, and progress events. |
| 149 | Implement accessible streaming-output behavior with a simulated stream; preserve readable intermediate states. |
| 150 | Add cancellation and retry UX without silently submitting the same action twice. |
| 151 | Render citations and retrieved content as untrusted data; avoid unsafe HTML rendering. |
| 152 | Display proposed tool actions separately from completed actions; require explicit approval in the prototype. |
| 153 | Handle rate limits, unavailable models, missing evidence, and partial responses with clear user feedback. |
| 154 | Review the AI interface using failure scenarios; distinguish attractive UI from trustworthy task completion. |
| 155 | Frontend system-design mock: design an accessible multitenant dashboard and justify React/Next.js boundaries. |
| 156 | Coding mock: implement a debounced search with cancellation, loading, empty, and failure states. |
| 157 | React debugging mock: diagnose a stale closure or unnecessary Effect and explain the fix. |
| 158 | Next.js mock: explain rendering, hydration, cache invalidation, and user-specific authorization with request diagrams. |
| 159 | TypeScript mock: model API success/error states, validate unknown input, and enforce exhaustive handling. |
| 160 | Testing mock: write a focused regression test for a save failure or stale-response race. |
| 161 | Review mock feedback; choose one weak area to repair in the next frontend block. |
| 162 | Repair the weakest TypeScript or React topic using a new variation rather than memorized code. |
| 163 | Repair the weakest rendering/cache topic and demonstrate the corrected request behavior. |
| 164 | Repair an observed accessibility, performance, or test gap in the prototype. |
| 165 | Reconcile component diagrams, API contracts, server/client boundaries, and the implementation. |
| 166 | Rehearse a ten-minute frontend project deep dive with alternatives, measured results, and limitations. |
| 167 | Run the prototype's relevant checks and production build; fix regressions caused by recent changes. |
| 168 | Portfolio checkpoint: show a working frontend, test evidence, deployment decisions, and remaining gaps. |
| 169 | Map React/Next.js requirements in target job descriptions to your actual evidence; avoid unsupported resume claims. |
| 170 | Practice a frontend architecture decision under changed budget, latency, SEO, or team constraints. |
| 171 | Implement one small unfamiliar UI requirement within an hour, including its most important test. |
| 172 | Practice explaining server/client data ownership, optimistic updates, and concurrency to an interviewer. |
| 173 | Review GitHub Actions and Azure Pipelines examples; explain artifact promotion, approvals, and rollback. |
| 174 | Practice the frontend/AI project demonstration including a failed request and recovery. |
| 175 | Conduct a frontend mock with a peer or a recorded self-review; identify the most important remaining gap. |
| 176 | Review TypeScript narrowing, React state/Effects, and accessible component contracts from your error log. |
| 177 | Review Next.js routing, rendering, caching, mutation authorization, and hosting constraints without learning a new framework. |
| 178 | Verify the frontend demo and explain what is implemented, mocked, measured, or design-only. |
| 179 | Prepare concise frontend stories: difficult bug, design tradeoff, performance improvement, and collaboration. |
| 180 | Assess React/Next.js readiness from multiple attempts and record a sustainable maintenance practice. |

## Frontend mock prompts

Use these in the additional frontend mock blocks; the existing 40 architecture questions remain unchanged.

- A search screen sometimes shows results for an older query. Diagnose, fix, and test the race.
- When should state be local, lifted, in context, in the URL, or managed as server state?
- An Effect derives a filtered list and triggers repeated renders. What should change and why?
- Model loading/success/error states in TypeScript. Why is an assertion not runtime validation?
- Explain what "use client" changes, what can still render on the server, and how hydration can fail.
- A user sees stale information after a save. Which cache layers and revalidation paths do you inspect?
- A page hides an administrative action. How do you prevent direct unauthorized mutation requests?
- A dashboard is slow. What would you measure before adding memoization or virtualization?
- Which Next.js features prevent static export, and how does that affect Azure hosting and cost?
- Translate a tested frontend release from GitHub Actions to Azure Pipelines without weakening approvals or secret handling.

## Official resources

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [React: learn and think in components](https://react.dev/learn)
- [React: you might not need an Effect](https://react.dev/learn/you-might-not-need-an-effect)
- [Next.js App Router: getting started](https://nextjs.org/docs/app/getting-started)
- [Next.js learning course](https://nextjs.org/learn)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Playwright: writing browser tests](https://playwright.dev/docs/writing-tests)
- [W3C WAI accessibility tutorials](https://www.w3.org/WAI/tutorials/)
