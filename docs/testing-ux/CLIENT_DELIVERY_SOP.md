# Operant Labs — QA & UX Client Delivery SOP

## Purpose
Deliver repeatable, evidence-led manual QA and usability research under a defined client authorization and scope.

## A. Intake and authorization
Collect:
- Client legal/business name and authorized contact.
- Product URL, build/version and environment.
- Written permission to test the named systems and dates.
- In-scope workflows and explicit exclusions.
- Supported browsers, operating systems, devices and viewports.
- Test accounts and synthetic data.
- Data retention, confidentiality and evidence-sharing requirements.
- Target users and participant criteria if research is included.

**Stop condition:** Do not test a production system, authenticated account, payment flow or third-party integration without explicit written authorization and safe test credentials.

## B. Scoping
The SOW must define:
- Objective and test questions.
- Deliverables and format.
- Number of journeys, test cases, environments and devices.
- Whether real participants are included; if yes, recruitment source, screening, consent and incentives.
- Schedule, review rounds and retest allowance.
- Client dependencies and response times.
- Price, payment milestones, change control and acceptance criteria.
- Out-of-scope work: penetration testing, load testing, formal certification, legal compliance opinions and source-code audit unless separately contracted with qualified specialists.

## C. QA execution
For each test case, record:
1. Test case ID and title.
2. Requirement or expected behavior.
3. Preconditions and test data.
4. Environment, build, browser and device.
5. Steps executed.
6. Expected result.
7. Actual result.
8. Pass / fail / blocked.
9. Evidence reference, safely redacted.
10. Tester and execution timestamp.

For each defect, use the standard bug report template. One issue per defect. Confirm reproducibility and check for duplicates before submission.

## D. UX research execution
- Use an approved research plan and neutral task wording.
- Obtain informed consent before recording or quoting participants.
- Avoid collecting unnecessary personal or sensitive data.
- Do not claim a sample is representative unless the recruitment and sample design support that claim.
- Distinguish direct observations, participant statements and analyst interpretations.
- Report sample size, recruitment method, dates, limitations and incentive handling.
- Never fabricate participants, quotes, task completion rates or findings.

## E. Review and release gate
OPS-2 checks:
- All findings are within authorized scope.
- Reproduction steps are sufficient for another person to verify.
- Severity and impact are justified.
- Evidence is readable and contains no secrets or unnecessary personal data.
- Duplicates and speculative findings are removed or clearly labelled.
- UX recommendations are tied to observed evidence.
- Report scope, method and limitations are accurate.

## F. Delivery and closeout
Send:
- Executive summary.
- Scope and methodology.
- Environment matrix.
- Test execution summary.
- Defect log with severity and evidence references.
- UX observations and recommendations where applicable.
- Limitations and retest recommendation.

Hold a readout, record client questions, agree remediation ownership and confirm final acceptance. Collect the outstanding invoice according to the SOW.

## G. Retainer conversion
Offer recurring QA only where the client has ongoing release activity. Define:
- Monthly hours or test-cycle capacity.
- Supported products/environments.
- Weekly or release-based cadence.
- Response and turnaround targets.
- Defect triage and retest limits.
- Monthly reporting and renewal terms.

## H. Incident and confidentiality handling
If a tester encounters exposed credentials, real customer data, payment information or a suspected security issue:
1. Stop the affected test.
2. Do not copy, download, share or further inspect the data.
3. Preserve only the minimum safe incident reference.
4. Notify OPS-1 immediately using the agreed secure channel.
5. OPS-1 escalates to the client's authorized contact and MD.
6. Resume only after written clearance.

Never place secrets, API keys, passwords, session tokens, full payment data or private customer records in GitHub issues or reports.
