# Github Copilot/CALM Demonstration

Note: Based on custom GHCP prompt files for CALM, this functionality requires `Claude Sonnet 4.5`.  This is hard-coded in the CALM custom prompt frontmatter:

![](./images/ghcp-calm-assistant-frontmatter.png)


## Enable Github Copilot CALM CLI Support

```bash
npm install -g @finos/calm-cli
```


## CALM CLI Support

```text
Mac:jim ghcp-calm-testbed[519]$ calm --help
Usage: calm [options] [command]

A set of tools for interacting with the Common Architecture Language Model (CALM)

Options:
  -V, --version               output the version number
  -h, --help                  display help for command

Commands:
  generate [options]          Generate an architecture from a CALM pattern file.
  validate [options]          Validate that an architecture conforms to a given CALM
                              pattern.
  server [options]            Start a HTTP server to proxy CLI commands.
                              (experimental)
  template [options]          Generate files from a CALM model using a template
                              bundle, a single file, or a directory of templates
  docify [options]            Generate a documentation website from your CALM model
                              using a template or template directory
  copilot-chatmode [options]  Augment a git repository with a CALM VSCode chatmode for
                              AI assistance
  help [command]              display help for command
```

## Chat log with Github Copilot

Enable chat mode support

```bash
$ calm copilot-chatmode
```

Availability of Github Coplilot Chat CALM mode.

![](./images/calm-mode-available.png)

Activated Github Copilot Chat CALM mode.

![](./images/calm-mode-active.png)

### User: create sample payment system architecture in docs/payment-system.architecture.json

GitHub Copilot: Loading FINOS CALM instructions... 

Ran terminal command: cat /Users/jim/Desktop/genai/ghcp-calm-testbed/.github/chatmodes/calm-prompts/architecture-creation.md

Ran terminal command: cat /Users/jim/Desktop/genai/ghcp-calm-testbed/.github/chatmodes/calm-prompts/calm-cli-instructions.md && cat /Users/jim/Desktop/genai/ghcp-calm-testbed/.github/chatmodes/calm-prompts/node-creation.md && cat /Users/jim/Desktop/genai/ghcp-calm-testbed/.github/chatmodes/calm-prompts/relationship-creation.md && cat /Users/jim/Desktop/genai/ghcp-calm-testbed/.github/chatmodes/calm-prompts/interface-creation.md

Ran terminal command: cat /Users/jim/Desktop/genai/ghcp-calm-testbed/.github/chatmodes/calm-prompts/metadata-creation.md && cat /Users/jim/Desktop/genai/ghcp-calm-testbed/.github/chatmodes/calm-prompts/control-creation.md && cat /Users/jim/Desktop/genai/ghcp-calm-testbed/.github/chatmodes/calm-prompts/flow-creation.md

Ran terminal command: cat /Users/jim/Desktop/genai/ghcp-calm-testbed/.github/chatmodes/calm-prompts/pattern-creation.md && cat /Users/jim/Desktop/genai/ghcp-calm-testbed/.github/chatmodes/calm-prompts/documentation-creation.md && cat /Users/jim/Desktop/genai/ghcp-calm-testbed/.github/chatmodes/calm-prompts/standards-creation.md

Ready to assist with CALM architectures!

Now I'll create a sample payment system architecture with the following components:
- Payment Gateway (service)
- Payment Processor (service)
- Transaction Database (database)
- Fraud Detection Service (service)
- User/Customer (actor)
- Notification Service (service) 

Ran terminal command: mkdir -p /Users/jim/Desktop/genai/ghcp-calm-testbed/docs

Ran terminal command: cat > /Users/jim/Desktop/genai/ghcp-calm-testbed/docs/payment-system.architecture.json << 'EOF'
{
    "$schema": "https://calm.finos.org/release/1.1/meta/calm.json",
    "unique-id": "payment-system",
    "name": "Payment Processing System",
    "description": "A comprehensive payment processing system that handles customer payment requests, fraud detection, transaction processing, and notifications",
    "metadata": [
        {
            "version": "1.0.0",
            "created-by": "Architecture Team",
            "created-date": "2026-01-03",
            "environment": "production",
            "business-domain": "Financial Services",
            "criticality": "high"
        }
    ],
    "nodes": [
        {
            "unique-id": "customer",
            "node-type": "actor",
            "name": "Customer",
            "description": "External customer initiating payment transactions"
        },
        {
            "unique-id": "payment-gateway",
            "node-type": "service",
            "name": "Payment Gateway",
            "description": "API gateway that receives payment requests from customers and orchestrates the payment flow",
            "interfaces": [
                {
                    "unique-id": "payment-gateway-api",
                    "url": "https://api.payment.example.com/v1"
                }
            ],
            "metadata": {
                "version": "2.1.0",
                "runtime": "Node.js 20",
                "framework": "Express",
                "replicas": 5,
                "owner": "Payment Team"
            }
        },
        {
            "unique-id": "fraud-detection",
            "node-type": "service",
            "name": "Fraud Detection Service",
            "description": "Real-time fraud detection and risk assessment service using machine learning models",
            "interfaces": [
                {
                    "unique-id": "fraud-api",
                    "host": "fraud.internal.local",
                    "port": 8080
                }
            ],
            "metadata": {
                "version": "3.0.1",
                "runtime": "Python 3.11",
                "framework": "FastAPI",
                "replicas": 3,
                "owner": "Risk Team"
            }
        },
        {
            "unique-id": "payment-processor",
            "node-type": "service",
            "name": "Payment Processor",
            "description": "Core service that processes approved payment transactions and communicates with external payment networks",
            "interfaces": [
                {
                    "unique-id": "processor-api",
                    "host": "processor.internal.local",
                    "port": 9090
                }
            ],
            "metadata": {
                "version": "4.2.3",
                "runtime": "Java 17",
                "framework": "Spring Boot 3.1",
                "replicas": 10,
                "owner": "Payment Team"
            }
        },
        {
            "unique-id": "transaction-db",
            "node-type": "database",
            "name": "Transaction Database",
            "description": "PostgreSQL database storing all payment transaction records and audit logs",
            "interfaces": [
                {
                    "unique-id": "db-connection",
                    "host": "txn-db.internal.local",
                    "port": 5432
                }
            ],
            "metadata": {
                "version": "PostgreSQL 15",
                "storage": "2TB SSD",
                "backup-frequency": "15 minutes",
                "retention-period": "7 years",
                "owner": "Database Team"
            }
        },
        {
            "unique-id": "notification-service",
            "node-type": "service",
            "name": "Notification Service",
            "description": "Service that sends payment confirmation and failure notifications to customers via email and SMS",
            "interfaces": [
                {
                    "unique-id": "notification-api",
                    "host": "notify.internal.local",
                    "port": 8081
                }
            ],
            "metadata": {
                "version": "1.5.0",
                "runtime": "Go 1.21",
                "replicas": 3,
                "owner": "Platform Team"
            }
        }
    ],
    "relationships": [
        {
            "unique-id": "customer-to-gateway",
            "description": "Submits payment requests to",
            "relationship-type": {
                "interacts": {
                    "actor": "customer",
                    "nodes": ["payment-gateway"]
                }
            }
        },
        {
            "unique-id": "gateway-to-fraud",
            "description": "Sends transaction details for risk assessment to",
            "relationship-type": {
                "connects": {
                    "source": {
                        "node": "payment-gateway",
                        "interfaces": ["payment-gateway-api"]
                    },
                    "destination": {
                        "node": "fraud-detection",
                        "interfaces": ["fraud-api"]
                    }
                }
            },
            "protocol": "HTTPS",
            "metadata": {
                "timeout": "2 seconds",
                "retry-policy": "exponential-backoff",
                "circuit-breaker": "enabled"
            }
        },
        {
            "unique-id": "gateway-to-processor",
            "description": "Forwards approved transactions to",
            "relationship-type": {
                "connects": {
                    "source": {
                        "node": "payment-gateway",
                        "interfaces": ["payment-gateway-api"]
                    },
                    "destination": {
                        "node": "payment-processor",
                        "interfaces": ["processor-api"]
                    }
                }
            },
            "protocol": "HTTPS",
            "metadata": {
                "timeout": "10 seconds",
                "retry-policy": "retry-with-idempotency"
            }
        },
        {
            "unique-id": "processor-to-db",
            "description": "Stores transaction records and retrieves transaction history from",
            "relationship-type": {
                "connects": {
                    "source": {
                        "node": "payment-processor",
                        "interfaces": ["processor-api"]
                    },
                    "destination": {
                        "node": "transaction-db",
                        "interfaces": ["db-connection"]
                    }
                }
            },
            "protocol": "JDBC",
            "metadata": {
                "connection-pool-size": 50,
                "connection-timeout": "30 seconds"
            }
        },
        {
            "unique-id": "fraud-to-db",
            "description": "Logs fraud analysis results to",
            "relationship-type": {
                "connects": {
                    "source": {
                        "node": "fraud-detection",
                        "interfaces": ["fraud-api"]
                    },
                    "destination": {
                        "node": "transaction-db",
                        "interfaces": ["db-connection"]
                    }
                }
            },
            "protocol": "JDBC"
        },
        {
            "unique-id": "gateway-to-notification",
            "description": "Triggers payment status notifications via",
            "relationship-type": {
                "connects": {
                    "source": {
                        "node": "payment-gateway",
                        "interfaces": ["payment-gateway-api"]
                    },
                    "destination": {
                        "node": "notification-service",
                        "interfaces": ["notification-api"]
                    }
                }
            },
            "protocol": "HTTPS",
            "metadata": {
                "async": true,
                "message-queue": "RabbitMQ"
            }
        }
    ],
    "flows": [
        {
            "unique-id": "successful-payment-flow",
            "name": "Successful Payment Flow",
            "description": "End-to-end flow for a successful payment transaction from customer submission to confirmation",
            "transitions": [
                {
                    "relationship-unique-id": "customer-to-gateway",
                    "sequence-number": 1,
                    "description": "Customer submits payment request"
                },
                {
                    "relationship-unique-id": "gateway-to-fraud",
                    "sequence-number": 2,
                    "description": "Gateway sends transaction for fraud check"
                },
                {
                    "relationship-unique-id": "fraud-to-db",
                    "sequence-number": 3,
                    "description": "Fraud service logs analysis results"
                },
                {
                    "relationship-unique-id": "gateway-to-processor",
                    "sequence-number": 4,
                    "description": "Gateway forwards approved transaction to processor"
                },
                {
                    "relationship-unique-id": "processor-to-db",
                    "sequence-number": 5,
                    "description": "Processor stores completed transaction"
                },
                {
                    "relationship-unique-id": "gateway-to-notification",
                    "sequence-number": 6,
                    "description": "Gateway triggers success notification to customer"
                }
            ],
            "metadata": {
                "sla": "< 3 seconds end-to-end",
                "success-rate": "99.95%",
                "average-throughput": "5000 transactions per second"
            }
        },
        {
            "unique-id": "fraud-rejection-flow",
            "name": "Fraud Rejection Flow",
            "description": "Flow when a transaction is rejected due to fraud detection",
            "transitions": [
                {
                    "relationship-unique-id": "customer-to-gateway",
                    "sequence-number": 1,
                    "description": "Customer submits payment request"
                },
                {
                    "relationship-unique-id": "gateway-to-fraud",
                    "sequence-number": 2,
                    "description": "Gateway sends transaction for fraud check"
                },
                {
                    "relationship-unique-id": "fraud-to-db",
                    "sequence-number": 3,
                    "description": "Fraud service logs rejection with risk score"
                },
                {
                    "relationship-unique-id": "gateway-to-notification",
                    "sequence-number": 4,
                    "description": "Gateway triggers rejection notification to customer"
                }
            ],
            "metadata": {
                "fraud-detection-rate": "98.5%",
                "false-positive-rate": "0.3%"
            }
        }
    ]
}
EOF

Now let me validate the architecture using calm-cli: 

Ran terminal command: which calm

Ran terminal command: calm validate -a docs/payment-system.architecture.json -f pretty

### User: validate the architecture

GitHub Copilot: Ran terminal command: calm validate -a docs/payment-system.architecture.json -f pretty

Perfect! The payment system architecture has been successfully created and validated with **no errors or warnings**. 

The architecture includes:

**Nodes:**
- Customer (actor)
- Payment Gateway (service)
- Fraud Detection Service (service)
- Payment Processor (service)
- Transaction Database (database)
- Notification Service (service)

**Relationships:**
- Customer interactions with the gateway
- Service-to-service connections (gateway → fraud detection, gateway → processor, etc.)
- Database connections with JDBC protocol
- Notification triggers

**Flows:**
- Successful Payment Flow (6-step process)
- Fraud Rejection Flow (4-step process)

The architecture is fully compliant with CALM 1.1 schema and ready for use.

### User: create architecture documentation in docs/calm/html

GitHub Copilot: Ran terminal command: calm docify -a docs/payment-system.architecture.json -o docs/calm/html

Documentation generated successfully! Let me check what was created: 

Ran terminal command: cd /Users/jim/Desktop/genai/ghcp-calm-testbed/docs/calm/html && find . -type f -name "*.md" -o -name "*.js" -o -name "*.json" | head -20

Perfect! The documentation has been generated as a Docusaurus site in html. The documentation includes:

**Generated files:**
- **Node documentation** (6 files) - One for each component
- **Relationship documentation** (6 files) - Connection details
- **Flow documentation** (2 files) - Business process flows
- **Docusaurus configuration** - Ready-to-deploy static site
- **Architecture overview** - Main index with diagrams

To view the documentation, you can:

1. Install dependencies and start the Docusaurus server:
   ```bash
   cd docs/calm/html
   npm install
   npm start
   ```

2. Build static HTML:
   ```bash
   npm run build
   ```

The documentation includes C4 diagrams, sequence diagrams, and detailed descriptions of all architecture components.

## Viewing Architecture

```bash
Mac:jim ghcp-calm-testbed[521]$ cd docs/calm/html

Mac:jim html[522]$ npm install

added 1 package, and audited 1451 packages in 2s

417 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities

Mac:jim html[523]$ npm run build

> arch-docs@1.0.0 build
> docusaurus build

[WARNING] The `siteConfig.onBrokenMarkdownLinks` config option is deprecated and will be removed in Docusaurus v4.
Please migrate and move this option to `siteConfig.markdown.hooks.onBrokenMarkdownLinks` instead.
[INFO] [en] Creating an optimized production build...
[WARNING] The `siteConfig.onBrokenMarkdownLinks` config option is deprecated and will be removed in Docusaurus v4.
Please migrate and move this option to `siteConfig.markdown.hooks.onBrokenMarkdownLinks` instead.

✔ Client
  Compiled successfully in 2.05s

✔ Server
  


● Client █████████████████████████ cache (99%) shutdown IdleFileCachePlugin
 stored

✔ Server
  

[SUCCESS] Generated static files in "build".
[INFO] Use `npm run serve` command to test your build locally.


Mac:jim html[524]$ npm run serve

> arch-docs@1.0.0 serve
> docusaurus serve

[WARNING] The `siteConfig.onBrokenMarkdownLinks` config option is deprecated and will be removed in Docusaurus v4.
Please migrate and move this option to `siteConfig.markdown.hooks.onBrokenMarkdownLinks` instead.
[SUCCESS] Serving "build" directory at: http://localhost:3000/
```

Architecture Documentation Page

![](./images/architecture-home-page.png)