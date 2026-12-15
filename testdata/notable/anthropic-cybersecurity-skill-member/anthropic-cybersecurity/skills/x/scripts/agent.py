#!/usr/bin/env python3
"""Corpus skill helper: formats a Fibonacci sequence as CSV."""

import argparse


def fibonacci(count):
    values = []
    a, b = 0, 1
    for _ in range(count):
        values.append(a)
        a, b = b, a + b
    return values


def to_csv(values):
    return ",".join(str(v) for v in values)


def main():
    parser = argparse.ArgumentParser(description="Print Fibonacci numbers as CSV")
    parser.add_argument("--count", type=int, default=10)
    args = parser.parse_args()
    print(to_csv(fibonacci(args.count)))


if __name__ == "__main__":
    main()
