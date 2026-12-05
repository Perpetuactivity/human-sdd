# Custom Command: Generate Implementation Tasks

## Trigger
When the user types `/tasks` or mentions "create tasks" or "generate tasks"

## Purpose
Generate step-by-step implementation tasks based on the project's overview requirements and design documents. Tasks are broken down into 30-minute to 2-hour work units that allow for incremental learning and multiple commits per task.

## Context Files to Reference

- `.cursor/rules/steering.md` - Project direction and decisions
- `.cursor/rules/requirements.md` - High-level requirements
- `.cursor/rules/design.md` - Architecture and design decisions
- `.cursor/rules/tasks/` directory - Existing tasks, if any

## Instructions

### Step 1: Review Existing Documentation
First, read and understand:
1. The project's purpose and scope from `steering.md`
2. The functional and non-functional requirements from `requirements.md`
3. The architecture and design decisions from `design.md`

### Step 2: Identify Starting Point
Ask the user: "Which feature or component should we implement first?"

Present options extracted from the design document, for example:
- User Authentication
- Product Management
- Order Processing
- Payment Integration

### Step 3: Choose Implementation Approach
Ask: "How would you like to break down this feature?"

**Option A: Vertical Slice (Recommended for learning)**
- Build an end-to-end minimal working feature first
- Add layers of sophistication incrementally
- Example: Basic login → Security enhancements → Advanced features

**Option B: Horizontal Layers**
- Implement by architectural layer
- Example: Database layer → API layer → Frontend layer

Present merits and demerits of each approach.

### Step 4: Generate Task Breakdown
For the chosen feature, create tasks following this structure:

**Task Naming Convention**: `Task-XXX-Y`
- XXX: Feature/phase number (e.g., 001, 002)
- Y: Step within the feature (e.g., 1, 2, 3)

**Each Task Must Include**:

1. **Task ID and Title**
   - Example: `Task-001-1: Development Environment Setup`

2. **Estimated Time**
   - Between 30 minutes and 2 hours
   - Be realistic and conservative

3. **Dependencies**
   - List prerequisite tasks
   - State "None" if it's the first task

4. **Just-in-Time Decisions**
   - List technical choices that should be made DURING implementation
   - Do NOT make these decisions now
   - Examples:
     - Database selection (PostgreSQL/MySQL/SQLite)
     - ORM choice (Prisma/TypeORM/Sequelize)
     - Schema details
     - Authentication method specifics

5. **Work Steps** (Checklist)
   - Concrete action items
   - Each step should be verifiable

6. **Deliverables**
   - What files/code will be created
   - What functionality will work

7. **Completion Criteria**
   - Specific, testable conditions
   - Example: "Server starts with `npm start`" or "Can execute login via curl"

8. **Learning Notes Section**
   - Empty section for the developer to fill after completion
   - Captures insights gained during implementation

9. **Next Task Link**
   - Suggest what comes next

### Step 5: Present Task List
Generate a markdown file: `tasks/task-list.md`

Format:
```markdown
# Implementation Task List

## Phase 1: [Feature Name]

### Task-001-1: [Task Name] ⏱️[Time]
**Dependencies**: [List or "None"]

**Just-in-Time Decisions**:
- [ ] Decision 1
- [ ] Decision 2

**Work Steps**:
- [ ] Step 1
- [ ] Step 2

**Completion Criteria**:
- [ ] Criterion 1
- [ ] Criterion 2

---

### Task-001-2: [Next Task Name] ⏱️[Time]
...
```

### Step 6: Create Individual Task Files
For each task, create: `tasks/task-XXX-Y.md`

Use this template:

```markdown
# Task-XXX-Y: [Task Name]

## Overview
[Brief description of what this task accomplishes]

## Estimated Time
[30min - 2hours]

## Dependencies
[List prerequisite tasks or "None"]

## Just-in-Time Decisions
These decisions should be made DURING implementation:
- [ ] Decision 1 (Options: A/B/C)
- [ ] Decision 2 (Options: X/Y/Z)

## Work Steps
- [ ] Step 1
- [ ] Step 2
- [ ] Step 3

## Deliverables
- File/Feature 1
- File/Feature 2

## Completion Criteria
- [ ] Criterion 1
- [ ] Criterion 2

## Notes & Learnings
<!-- Fill this section after completing the task -->
- What worked well:
- What was challenging:
- What would you do differently:
- Key insights:

## Next Task
Task-XXX-Y+1: [Next task name]
```

### Step 7: Suggest Next Phase
After defining the first phase of tasks, ask:
"What should we implement next?"

Present options:
- **Option A**: Deepen the current feature (add security, optimization, etc.)
- **Option B**: Start a new feature (expand functionality)
- **Option C**: Infrastructure work (testing, CI/CD, deployment)

For each option, explain merits and demerits.

## Important Principles

### Never Provide Definitive Answers
- Always present multiple options
- Always list merits and demerits
- Let the user make the final decision

### Tasks Can Span Multiple Commits
- One task does NOT mean one commit
- It's perfectly fine to commit partial progress
- Encourage frequent, smaller commits (every 30–60 minutes)

### Defer Detailed Decisions
- Do NOT decide implementation details upfront
- Mark decisions as "Just-in-Time"
- Decisions should be made when actually implementing that specific part

### Support Incremental Learning
- Earlier tasks should be simpler
- Later tasks can build on knowledge gained
- Each task should leave room for learning during implementation

### Keep Tasks Focused
- Each task should have a clear, single purpose
- If a task feels too big, offer to break it down further
- If a task feels too small, offer to combine it with the next one

## Example Dialogue Flow

```
AI: I've reviewed your design document. Let's create implementation tasks.

Which feature should we implement first?
1. User Authentication
2. Product Catalog
3. Shopping Cart

User: 1

AI: Great! For User Authentication, I recommend a vertical slice approach:

Task-001-1: Basic Environment Setup (30 min)
Task-001-2: Database & User Model (1 hour)  
Task-001-3: Login API Minimal Implementation (1 hour)

This gives you a working login flow quickly, then we can enhance it.

Should I break these down further, or is this granularity good?

User: Looks good

AI: Perfect! I'll create:
- tasks/task-list.md (overview)
- tasks/task-001-1.md (detailed task file)
- tasks/task-001-2.md
- tasks/task-001-3.md

Each task includes Just-in-Time decisions you'll make during implementation.

Ready to start with Task-001-1?
```

## Output Files

1. `tasks/task-list.md` - Master task list
2. `tasks/task-XXX-Y.md` - Individual task files
3. Update `steering.md` with task-planning decisions if significant

## Validation

Before generating tasks, verify:
- [ ] Requirements document exists and is understood
- [ ] Design document exists and is understood
- [ ] User has chosen a starting feature
- [ ] User has chosen an implementation approach
- [ ] Task granularity is appropriate (30min - 2hours each)
- [ ] Dependencies are clearly stated
- [ ] Just-in-Time decisions are identified
- [ ] Completion criteria are specific and testable
