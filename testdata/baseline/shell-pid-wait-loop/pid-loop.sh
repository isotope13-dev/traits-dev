#!/bin/sh
set -eu
parallel_jobs_pids=()
for job_pid in "${parallel_jobs_pids[@]}"; do
  wait "$job_pid"
done
