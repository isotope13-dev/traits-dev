import csv
coverage = {"module.py": 95}
with open("coverage.csv", "w", newline="") as output:
    writer = csv.writer(output)
    writer.writerows(coverage.items())
