---
id: fraud-rejection-flow
title: Fraud Rejection Flow
---

## Details
<div className="table-container">
| Field               | Value                    |
|---------------------|--------------------------|
| **Unique ID**       | fraud-rejection-flow                   |
| **Name**            | Fraud Rejection Flow                 |
| **Description**     | Flow when a transaction is rejected due to fraud detection          |
</div>

## Sequence Diagram
```mermaid
sequenceDiagram
            Customer ->> Payment Gateway: Customer submits payment request
            Payment Gateway ->> Fraud Detection Service: Gateway sends transaction for fraud check
            Fraud Detection Service ->> Transaction Database: Fraud service logs rejection with risk score
            Payment Gateway ->> Notification Service: Gateway triggers rejection notification to customer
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
                  <b>Fraud Detection Rate</b>
              </td>
              <td>
                  98.5%
                      </td>
          </tr>
          <tr>
              <td>
                  <b>False Positive Rate</b>
              </td>
              <td>
                  0.3%
                      </td>
          </tr>
          </tbody>
      </table>
  </div>
