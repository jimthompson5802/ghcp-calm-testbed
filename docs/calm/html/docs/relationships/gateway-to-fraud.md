---
id: gateway-to-fraud
title: Gateway To Fraud
---

## Details
<div className="table-container">
| Field               | Value                    |
|---------------------|--------------------------|
| **Unique ID**       | gateway-to-fraud                   |
| **Description**      |  Sends transaction details for risk assessment to   |
</div>

## Related Nodes
```mermaid
graph TD;
payment-gateway -- Connects --> fraud-detection;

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
                  <b>Timeout</b>
              </td>
              <td>
                  2 seconds
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Retry Policy</b>
              </td>
              <td>
                  exponential-backoff
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Circuit Breaker</b>
              </td>
              <td>
                  enabled
                      </td>
          </tr>
          </tbody>
      </table>
  </div>
