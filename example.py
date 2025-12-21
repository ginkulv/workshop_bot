#!/usr/bin/env python3

# Simple Python Script Example
# Calculate Fibonacci sequence

def fibonacci(n):
    """Generate the first n Fibonacci numbers"""
    if n <= 0:
        return []
    elif n == 1:
        return [0]
    
    fib_list = [0, 1]
    for i in range(2, n):
        fib_list.append(fib_list[i-1] + fib_list[i-2])
    return fib_list[:n]

# Run the script
result = fibonacci(10)
print(f"First 10 Fibonacci numbers: {result}")
print(f"Sum: {sum(result)}")
