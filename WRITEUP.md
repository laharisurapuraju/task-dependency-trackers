# Brief Write-up

## 1. Circular Dependency Detection Algorithm and Time Complexity

Tasks are modeled as nodes in a directed graph, where each dependency represents a directed edge between tasks.

To detect circular dependencies, a Depth-First Search (DFS) algorithm is used whenever a new dependency is added.

**Process:**
- When a dependency is requested, DFS starts from the dependent task
- The traversal checks if the original task is reachable again
- If reachable, a cycle exists and the dependency is rejected

**Time Complexity:**
- O(V + E)
  - V = number of tasks
  - E = number of dependencies

This approach is efficient and suitable for the expected scale of the application.

---

## 2. Most Challenging Part and Solution

The most challenging part was correctly detecting indirect circular dependencies (multi-level cycles) without blocking valid dependency chains.

This was solved by:
- Representing tasks as a directed graph
- Performing backend validation before saving dependencies
- Returning clear error responses when cycles were detected

Handling this logic on the backend ensured consistency and prevented invalid data states.

---

## 3. Improvements Given More Time

If given more time, the following enhancements could be made:
- Implement topological sorting to determine task execution order
- Improve graph layout for large numbers of tasks
- Add drag-and-drop support for dependency creation
- Introduce authentication and user-specific task management
