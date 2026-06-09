# @n8n-dev/n8n-nodes-amazonaws-elasticbeanstalk

![amazonaws-elasticbeanstalk Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-amazonaws-elasticbeanstalk.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-amazonaws-elasticbeanstalk)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing amazonaws-elasticbeanstalk API integrations by hand.**

Every time you connect n8n to amazonaws-elasticbeanstalk, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to amazonaws-elasticbeanstalk took 5 minutes, not half a day?**

This node gives you **1+ resources** out of the box: **Default**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-amazonaws-elasticbeanstalk
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-amazonaws-elasticbeanstalk`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **amazonaws-elasticbeanstalk API** → paste your API key
3. Drag the **amazonaws-elasticbeanstalk** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Default</b> (94 operations)</summary>

- Get Abort Environment Update
- Post Abort Environment Update
- Get Apply Environment Managed Action
- Post Apply Environment Managed Action
- Get Associate Environment Operations Role
- Post Associate Environment Operations Role
- Get Check DNS Availability
- Post Check DNS Availability
- Get Compose Environments
- Post Compose Environments
- Get Create Application
- Post Create Application
- Get Create Application Version
- Post Create Application Version
- Get Create Configuration Template
- Post Create Configuration Template
- Get Create Environment
- Post Create Environment
- Get Create Platform Version
- Post Create Platform Version
- Get Create Storage Location
- Post Create Storage Location
- Get Delete Application
- Post Delete Application
- Get Delete Application Version
- Post Delete Application Version
- Get Delete Configuration Template
- Post Delete Configuration Template
- Get Delete Environment Configuration
- Post Delete Environment Configuration
- Get Delete Platform Version
- Post Delete Platform Version
- Get Describe Account Attributes
- Post Describe Account Attributes
- Get Describe Application Versions
- Post Describe Application Versions
- Get Describe Applications
- Post Describe Applications
- Get Describe Configuration Options
- Post Describe Configuration Options
- Get Describe Configuration Settings
- Post Describe Configuration Settings
- Get Describe Environment Health
- Post Describe Environment Health
- Get Describe Environment Managed Action History
- Post Describe Environment Managed Action History
- Get Describe Environment Managed Actions
- Post Describe Environment Managed Actions
- Get Describe Environment Resources
- Post Describe Environment Resources
- Get Describe Environments
- Post Describe Environments
- Get Describe Events
- Post Describe Events
- Get Describe Instances Health
- Post Describe Instances Health
- Get Describe Platform Version
- Post Describe Platform Version
- Get Disassociate Environment Operations Role
- Post Disassociate Environment Operations Role
- Get List Available Solution Stacks
- Post List Available Solution Stacks
- Get List Platform Branches
- Post List Platform Branches
- Get List Platform Versions
- Post List Platform Versions
- Get List Tags For Resource
- Post List Tags For Resource
- Get Rebuild Environment
- Post Rebuild Environment
- Get Request Environment Info
- Post Request Environment Info
- Get Restart App Server
- Post Restart App Server
- Get Retrieve Environment Info
- Post Retrieve Environment Info
- Get Swap Environment CNAM Es
- Post Swap Environment CNAM Es
- Get Terminate Environment
- Post Terminate Environment
- Get Update Application
- Post Update Application
- Get Update Application Resource Lifecycle
- Post Update Application Resource Lifecycle
- Get Update Application Version
- Post Update Application Version
- Get Update Configuration Template
- Post Update Configuration Template
- Get Update Environment
- Post Update Environment
- Get Update Tags For Resource
- Post Update Tags For Resource
- Get Validate Configuration Settings
- Post Validate Configuration Settings

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from amazonaws-elasticbeanstalk docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official amazonaws-elasticbeanstalk OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **amazonaws-elasticbeanstalk** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the amazonaws-elasticbeanstalk API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
