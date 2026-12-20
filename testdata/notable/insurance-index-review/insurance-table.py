import csv
insurance = [["policy", "premium"], ["home", 100]]
with open("insurance.csv", "w", newline="") as output:
    csv.writer(output).writerows(insurance)
