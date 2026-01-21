def detect_cycle(start, graph):
    visited = set()
    stack = []

    def dfs(node):
        if node in stack:
            return stack[stack.index(node):] + [node]

        if node in visited:
            return None

        visited.add(node)
        stack.append(node)

        for neighbor in graph.get(node, []):
            cycle = dfs(neighbor)
            if cycle:
                return cycle

        stack.pop()
        return None

    return dfs(start)
