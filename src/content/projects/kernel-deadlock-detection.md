---
name: "Kernel Deadlock Detection"
description: "Deadlock detection in the xv6-riscv kernel: it walks the lock-ownership chain before a process blocks and warns when waiting would close a cycle."
stack: ["C", "xv6-riscv"]
context: "OS course project · team of 4"
github: "https://github.com/shark1Martin/group-14-OS"
year: "2026"
featured: false
order: 5
visible: true
art: lock-cycle
---

## Overview

An Operating Systems course project, built by a team of four on the xv6-riscv teaching kernel. My part was the deadlock detection. My teammates built an energy-aware scheduler, deadlock recovery and an adaptive timer.

## What I Built

- **The check:** before a process sleeps on a held sleeplock, the kernel follows the chain: who holds this lock, what lock is that process waiting for, who holds that one. If the chain leads back to the first process, waiting would close a cycle. The walk stops after `NPROC` hops, so it always ends.
- **What it needs:** I added a field to each process that records which lock it's waiting for.
- **The report:** the kernel prints which process is waiting, for which lock and who holds it, and counts the reports per process.
- **A way to trigger it:** two system calls let a user program take and release demo locks, and `deadlock_demo` uses them to make two processes grab two locks in opposite order.

## Testing

I tested it with a no-deadlock baseline and with a forced deadlock under load. It caught the deadlock with no false positives.
