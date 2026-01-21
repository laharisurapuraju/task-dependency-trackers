# Design Decisions

This document explains the design choices made while implementing the Task Dependency Tracker, with a focus on handling circular dependencies.

---

## 1. Data Model Design

Each task is represented as a node in a directed graph.

- A task can depend on multiple other tasks
- Dependencies are directional (Task A → Task B means A depends on B)
- Dependencies are stored as relationships between task IDs

This structure naturally maps to a **directed graph**, which is well-suited for detecting cycles.

---

## 2. Circular Dependency Problem

A circular dependency occurs when a task indirectly depends on itself.

Example:
Task A → Task B → Task C → Task A

yaml
Copy code

Such dependencies must be prevented because they make task execution logically impossible.

---

## 3. Chosen Approach: Graph Traversal (DFS)

To detect circular dependencies, a **Depth-First Search (DFS)** approach was used.

### Why DFS?
- Efficient for detecting cycles in directed graphs
- Easy to implement and reason about
- Runs in linear time relative to number of tasks and dependencies

---

## 4. Detection Strategy

When adding a new dependency:

1. The new dependency edge is temporarily considered
2. Starting from the target task, DFS is performed
3. If the original task is encountered again during traversal:
   - A cycle exists
   - The dependency is rejected
4. The API returns a clear error message with the cycle path

This ensures **data integrity** at the backend level.

---

## 5. Why Backend Validation?

Circular dependency detection is handled on the backend instead of the frontend because:

- Backend validation cannot be bypassed
- Ensures consistent behavior across all clients
- Keeps business logic centralized and secure

The frontend only displays error messages returned by the API.

---

## 6. User Feedback

When a circular dependency is detected:
- The API responds with an HTTP 400 error
- The response includes a readable explanation
- The frontend displays this feedback to the user

This improves usability and prevents silent failures.

---

## 7. Visualization Decision

The dependency graph is rendered using an HTML Canvas.

Reasons:
- Lightweight and fast
- Allows full control over node and arrow rendering
- Avoids unnecessary third-party graph libraries

---

## 8. Trade-offs & Future Improvements

### Trade-offs
- DFS is recalculated on each dependency addition
- Suitable for small to medium datasets (as required for this task)

### Future Improvements
- Use topological sorting for advanced scheduling
- Improve graph layout for large task sets
- Add drag-and-drop node positioning

---

## Conclusion

The chosen design balances **clarity, correctness, and simplicity**, ensuring:
- Circular dependencies are always prevented
- The system remains maintainable
- The user experience stays intuitive
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   