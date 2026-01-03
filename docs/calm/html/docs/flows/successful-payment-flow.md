---
id: successful-payment-flow
title: Successful Payment Flow
---

## Details
<div className="table-container">
| Field               | Value                    |
|---------------------|--------------------------|
| **Unique ID**       | successful-payment-flow                   |
| **Name**            | Successful Payment Flow                 |
| **Description**     | End-to-end flow for a successful payment transaction from customer submission to confirmation          |
</div>

## Sequence Diagram
```mermaid
sequenceDiagram
            Customer ->> Payment Gateway: Customer submits payment request
            Payment Gateway ->> Fraud Detection Service: Gateway sends transaction for fraud check
            Fraud Detection Service ->> Transaction Database: Fraud service logs analysis results
            Payment Gateway ->> Payment Processor: Gateway forwards approved transaction to processor
            Payment Processor ->> Transaction Database: Processor stores completed transaction
            Payment Gateway ->> Notification Service: Gateway triggers success notification to customer
```
## Controls
    _No controls defined._

## Metadata
  <div className="table-container">
      <table>
          <thead>
          <tr>
              <th>Key</th>
              <th>Value</th>
          </tr>
          </thead>
          <tbody>
          <tr>
              <td>
                  <b>Sla</b>
              </td>
              <td>
                  &lt; 3 seconds end-to-end
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Success Rate</b>
              </td>
              <td>
                  99.95%
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Average Throughput</b>
              </td>
              <td>
                  5000 transactions per second
                      </td>
          </tr>
          </tbody>
      </table>
  </div>
