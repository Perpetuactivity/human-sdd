# Create Overview Design

## Abstract

- Create the product design.
- The agent asks the user every design decision.

(This command can’t write all design by the agent; it mainly depends on the user.)

### Overall

- [ ] Create file `.cursor/rules/design.md`
- [ ] Ask some questions
  - selection or ask
- [ ] Write the product's design
- [ ] Write a Mermaid graph based on the created design

## Context Files to Reference

- `.cursor/rules/steering.md` - Project direction and decisions
- `.cursor/rules/requirements.md` - High-level requirements

## Category

The agent must ask the user the questions below. The user selects one of the options.

### Architecture

- Infra
  - Monolithic
  - Microservices
- Structural Styles
  - Layered / N-Tier
  - Hexagonal
  - Clean
  - MVC / MVP / MVVM
- Flow of data and events
  - Event-Driven Architecture - EDA
  - Command Query Responsibility Segregation - CQRS
  - Event Sourcing
  - Pipe and Filter

### Reliability & Resilience

- Fail Fast
- Let it Crash
- Graceful Degradation
- Circuit Breaker
- Exponential Backoff

### Security (ask required circumstances)

- Zero Trust
- Defense in Depth
- AuthN vs AuthZ
- Secrets Management

### Performance

- Caching Patterns
- DB Scaling
- Asynchronous Processing
- N+1 problem

### Deployment Strategies

- Blue-Green Deployment
- Canary Release
- Rolling Update
- Immutable Infrastructure
- GitOps
