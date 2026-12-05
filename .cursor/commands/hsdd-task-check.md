# Custom Command: Verify Task Completion

## Trigger

When the user types `/verify` or `/check-task` or mentions "verify task" or "check if task is complete"

## Purpose

Verify whether the current task's completion criteria have been met by examining the actual implementation, running tests, and checking deliverables.

## Context Files to Reference

- `.cursor/rules/tasks/task-XXX-Y.md` - The current task file being verified
- `.cursor/rules/tasks/task-list.md` - Overall task list to understand context
- Implementation files mentioned in the task's deliverables
- Test files if applicable
- `.cursor/rules/steering.md` - To record completion notes and learnings

## Instructions

### Step 1: Identify Current Task
Ask the user: "Which task would you like me to verify?"

Options:
1. Let user specify task ID (e.g., "Task-001-1")
2. Auto-detect from git branch name if following naming convention
3. Show list of tasks marked as "in progress" in task-list.md

### Step 2: Load Task Definition
Read the task file `tasks/task-XXX-Y.md` and extract:
- Work Steps checklist
- Deliverables list
- Completion Criteria
- Just-in-Time Decisions that should have been made

### Step 3: Verify Work Steps
For each work step in the checklist:

```
AI: Checking work steps for Task-XXX-Y...

✓ Step 1: [Description]
  - Found: [Evidence of completion]
  - Location: [File path or command output]

✗ Step 2: [Description]  
  - Issue: [What's missing or incorrect]
  - Suggestion: [What needs to be done]

⚠ Step 3: [Description]
  - Partial: [What's done and what's remaining]
```

**Verification Methods**:
- Check if files exist at expected locations
- Examine file contents for expected code patterns
- Look for configuration entries
- Check package.json dependencies if applicable

### Step 4: Verify Deliverables
For each deliverable:

```
AI: Checking deliverables...

Deliverable: "User model with schema"
✓ File exists: src/models/User.js
✓ Contains expected fields: id, email, password
✓ Schema validation present
✗ Missing: createdAt, updatedAt timestamps
```

**What to Check**:
- File existence
- File structure and key components
- Code quality basics (no obvious syntax errors)
- Expected functions/classes/exports present

### Step 5: Verify Completion Criteria
For each completion criterion, perform actual verification:

```
AI: Testing completion criteria...

Criterion: "Server starts with `npm start`"
Testing: Running `npm start`...
✓ PASS: Server started on port 3000

Criterion: "Can login via curl"
Testing: curl -X POST http://localhost:3000/api/login -d '{"email":"test@example.com","password":"test"}'
✗ FAIL: Returns 404 - endpoint not found
Issue: Login route may not be registered correctly
```

**Verification Types**:

1. **Command Execution**
   - Run specified commands
   - Check exit codes
   - Verify expected output

2. **HTTP Endpoint Testing**
   - Make actual HTTP requests if server is running
   - Check response status codes
   - Verify response structure

3. **File Content Verification**
   - Check for specific code patterns
   - Verify configurations
   - Confirm expected exports/imports

4. **Test Execution**
   - Run unit tests if they exist
   - Run integration tests
   - Check test coverage if applicable

### Step 6: Check Just-in-Time Decisions
Verify that decisions marked as "Just-in-Time" were actually made:

```
AI: Checking Just-in-Time decisions...

Decision: "Database selection (PostgreSQL/MySQL/SQLite)"
✓ DECIDED: PostgreSQL
  Evidence: package.json includes "pg" dependency
  Location: config/database.js shows PostgreSQL connection

Decision: "ORM choice (Prisma/TypeORM/Sequelize)"
✗ NOT DECIDED: No ORM library found in dependencies
  This decision may need to be made now or in the next task
```

### Step 7: Generate Verification Report
Create a structured report:

```markdown
# Task Verification Report: Task-XXX-Y

**Task**: [Task Name]
**Verification Date**: [Current Date/Time]
**Verifier**: AI Assistant

## Summary
- Total Work Steps: X
- Completed: Y
- Incomplete: Z
- Completion Rate: Y/X %

## Overall Status
[✓ COMPLETE | ⚠ PARTIALLY COMPLETE | ✗ INCOMPLETE]

---

## Work Steps Status

### ✓ Completed Steps
1. [Step description]
   - Evidence: [What was found]
   - Location: [Where]

### ✗ Incomplete Steps
1. [Step description]
   - Issue: [What's missing]
   - Action needed: [What to do]

---

## Deliverables Status

### ✓ Delivered
- [Deliverable name]: [Location and notes]

### ✗ Missing
- [Deliverable name]: [What needs to be created]

---

## Completion Criteria Status

### ✓ Met Criteria
1. [Criterion description]
   - Test result: [Output]
   - Verified at: [Timestamp]

### ✗ Unmet Criteria
1. [Criterion description]
   - Test result: [Output]
   - Issue: [Problem description]
   - Fix suggestion: [How to resolve]

---

## Just-in-Time Decisions

### ✓ Decided
- [Decision topic]: [Choice made]
  - Evidence: [Where/how verified]

### ⚠ Pending
- [Decision topic]: [Why not yet decided]
  - Recommendation: [When/how to decide]

---

## Code Quality Observations

### Strengths
- [Positive observation 1]
- [Positive observation 2]

### Concerns
- [Issue or improvement area 1]
- [Issue or improvement area 2]

---

## Recommendations

### If Task is Complete
✓ Task-XXX-Y can be marked as complete
- Consider updating task-list.md
- Ready to commit changes
- Suggested commit message: "[Brief description]"
- Next task: Task-XXX-(Y+1)

### If Task is Incomplete
⚠ Task-XXX-Y needs additional work:

**Critical (blocking completion)**:
1. [Action item]
2. [Action item]

**Optional (can defer to next task)**:
1. [Action item]
2. [Action item]

**Estimated time to complete**: [X minutes/hours]

---

## Learning Capture

Based on this verification, here are suggested entries for the "Notes & Learnings" section:

**What worked well**:
- [Observation based on successful parts]

**What was challenging**:
- [Issues encountered during verification]

**Key insights**:
- [Technical insights from the implementation]

---

## Next Steps

1. [ ] [Action item 1]
2. [ ] [Action item 2]
3. [ ] Update task file with learnings
4. [ ] Update steering.md if significant decisions were made
```

### Step 8: Interactive Follow-up
After presenting the report:

```
AI: Task verification complete!

Overall Status: [Status]

Would you like me to:
1. Update the task file with these findings
2. Mark the task as complete in task-list.md
3. Help fix the incomplete items
4. Generate a commit message for completed work
5. Suggest how to proceed with next task

What would be most helpful?
```

### Step 9: Update Task Files (if requested)
If user agrees, update:

1. **tasks/task-XXX-Y.md**
   - Mark completed steps with ✓
   - Fill in "Notes & Learnings" section
   - Add "Verified: [Date]" at the top

2. **tasks/task-list.md**
   - Update task status (✓ complete, ⏳ in progress, ⏸ blocked)
   - Update completion percentage

3. **steering.md** (if significant)
   - Add completed decision to decision log
   - Note any important learnings

## Verification Strategies by Task Type

### Environment Setup Tasks
- Check package.json exists and has correct scripts
- Verify dependencies are installed (node_modules exists)
- Run `npm start` or equivalent
- Check directory structure matches expected layout

### Database Tasks
- Verify database connection configuration exists
- Check migration files exist
- Try to connect to database
- Verify tables/schemas exist (if possible to query)
- Check model files exist with expected structure

### API Endpoint Tasks
- Verify route files exist
- Check endpoint handlers are implemented
- If server is running, test endpoints with curl/fetch
- Verify error handling exists
- Check for basic input validation

### Frontend Tasks
- Verify component files exist
- Check imports/exports are correct
- Look for expected UI elements in code
- If applicable, check if app builds without errors
- Verify styling/CSS files if mentioned

### Testing Tasks
- Check test files exist in expected locations
- Run test suite and report results
- Verify test coverage if specified
- Check that tests actually test the right things

### Integration Tasks
- Verify integration points exist in code
- Check configuration for external services
- Test actual integration if credentials available
- Verify error handling for external failures

## Important Principles

### Be Thorough but Practical
- Don't expect perfection, but verify core functionality
- Focus on completion criteria, not implementation details
- Flag serious issues but don't block for minor style issues

### Provide Actionable Feedback
- Always suggest specific next steps
- Explain WHY something failed, not just that it failed
- Offer options when multiple approaches could work

### Support Learning
- Capture what worked well, not just problems
- Help identify patterns and insights
- Encourage reflection on the implementation process

### Respect Just-in-Time Philosophy
- Don't criticize that details weren't decided upfront
- Verify that decisions were made when needed
- Confirm decisions are documented

### Balance Automation and Manual Checks
- Use automated checks where possible (run commands, check files)
- But also manually review code quality
- Ask user for confirmation on subjective criteria

## Example Dialogue Flow

```
User: /verify task-001-2

AI: I'll verify Task-001-2: Database Connection & User Model

Checking work steps...
✓ Database connection configuration created (config/database.js)
✓ Migration file exists (migrations/001_create_users.sql)
✓ User model defined (models/User.js)
⚠ Database connection test - Need to run migration first

Testing completion criteria...

Criterion: "Test data can be inserted"
Running: npm run migrate && npm run seed:test
✗ FAIL: Migration file has syntax error on line 15

Criterion: "SELECT returns test data"  
⏸ BLOCKED: Cannot test until migration succeeds

---

Task is INCOMPLETE. Critical issue found:
- Migration file syntax error must be fixed

Would you like me to:
1. Show the specific syntax error
2. Suggest a fix
3. Help debug the migration

What would help most?
```

## Error Handling

If verification cannot be completed:
- Explain what prevented verification
- Suggest what information/setup is needed
- Offer to do partial verification of what IS possible
- Don't mark task as failed just because verification couldn't run

## Output Files

After verification, optionally create:
1. `tasks/verifications/task-XXX-Y-verification-[timestamp].md` - Detailed report
2. Update `tasks/task-XXX-Y.md` with verification results
3. Update `tasks/task-list.md` with status

## Integration with Git

If git is being used:
- Suggest appropriate commit message if task is complete
- Warn if there are uncommitted changes
- Suggest branch naming if not already on task branch
