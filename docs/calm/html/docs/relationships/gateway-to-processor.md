---
id: gateway-to-processor
title: Gateway To Processor
---

## Details
<div className="table-container">
| Field               | Value                    |
|---------------------|--------------------------|
| **Unique ID**       | gateway-to-processor                   |
| **Description**      |  Forwards approved transactions to   |
</div>

## Related Nodes
```mermaid
graph TD;
payment-gateway -- Connects --> payment-processor;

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
                  10 seconds
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Retry Policy</b>
              </td>
              <td>
                  retry-with-idempotency
                      </td>
          </tr>
          </tbody>
      </table>
  </div>
