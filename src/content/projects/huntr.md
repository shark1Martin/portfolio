---
name: "huntr"
description: "A job-posting monitor on AWS. It reads 484 companies' job boards four times a day, filters for internships that fit, and emails only the new ones."
stack: ["Python", "AWS Lambda", "DynamoDB", "Terraform", "React", "GitHub Actions"]
context: "Personal project · solo"
year: "2026"
featured: true
order: 1
visible: true
image:
  src: "/projects/huntr/jobs.jpg"
  width: 1400
  height: 957
  alt: "huntr's jobs list with a new posting open beside it"
  caption: "The jobs screen, from the demo on huntr's sign-in page. The companies and postings are made up."
flow:
  caption: "A failed email isn't marked as seen, so those postings go out with the next check."
  lanes:
    - title: "The check, four times a day"
      steps:
        - label: "EventBridge"
          note: "8:00, 12:00, 16:00, 20:00"
        - label: "Watcher Lambda"
          note: "Reads 484 boards in parallel"
        - label: "Filters"
          note: "Term, field, region, age"
        - label: "DynamoDB"
          note: "What's been seen"
        - label: "Email"
          note: "Only new postings"
    - title: "The site"
      steps:
        - label: "React on Amplify"
          note: "Jobs, settings, status"
        - label: "Cognito"
          note: "Invite-only sign-in"
        - label: "API Lambda"
          note: "Every route checks the token"
        - label: "DynamoDB and S3"
          note: "Settings, postings, files"
---

## Overview

Internship postings are spread across hundreds of company sites, and each runs on one of about 20 different job systems. huntr reads them directly, sorts what it finds by term, field and region, and emails me what's new. It started as a script on my PC's task scheduler. I moved it to AWS in December 2026 so it runs when the PC is off, and I've since added a web app that people I invite can use with their own filters.

AWS costs stay under a dollar a month, and a budget alert emails me if they don't.

## Problems worth explaining

### It ran out of memory, but only in the cloud

After I went from about 145 companies to more than 460, the first scheduled run died at Lambda's 512 MB limit. The same run peaked under 300 MB on my PC. The difference was Linux: its memory allocator gives each thread its own heap, and 24 threads holding large job lists fragmented well past what Python was using. I capped the number of heaps, dropped to 16 readers and raised the limit.

Nothing had warned me, so every check now records its memory, run time and stored data size, and huntr emails me when one gets close to a limit.

### One slow company held up everyone

Some checks took 13 minutes instead of 3, close to Lambda's 15-minute limit. More threads wouldn't help: each company's pages are read one after another to be polite to its server, and one company alone was taking 11 minutes. I narrowed that search from about 150 requests to 4, started the slowest boards first, and capped each company at 4 minutes. A timed run went from 230 seconds to 135.

### Never email the same posting twice

A posting counts as seen only after its email is sent. If a board fails, what was already seen on it is kept, so its postings don't come back as new. When I add a company, its existing postings are recorded quietly, so they don't all arrive as new.

### Deploying without stored keys

Merging a pull request runs the tests, applies the Terraform and checks the live site. GitHub signs in to AWS with a short-lived token that only works from the main branch, and the deploy role can't change its own permissions. Tables and buckets that hold data are protected, so a deploy that would delete one fails.

## Also in it

- **Tailored drafts:** huntr can draft a resume for a posting with the Claude API. It can only use facts I've reviewed, and code rejects any bullet that doesn't cite one or that adds a number.
- **Blocked sites stay blocked:** if a site refuses automated readers, huntr lists it for me to check by hand and doesn't work around it.
- **Tests:** about 350 across Python and the web app, run on every pull request. One checks that the site's filters and the watcher's always agree.

The repo is private, but I'm happy to walk through the code.
