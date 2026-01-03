---
id: gateway-to-notification
title: Gateway To Notification
---

## Details
<div className="table-container">
| Field               | Value                    |
|---------------------|--------------------------|
| **Unique ID**       | gateway-to-notification                   |
| **Description**      |  Triggers payment status notifications via   |
</div>

## Related Nodes
```mermaid
graph TD;
payment-gateway -- Connects --> notification-service;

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
                  <b>Async</b>
              </td>
              <td>
                  true
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Message Queue</b>
              </td>
              <td>
                  RabbitMQ
                      </td>
          </tr>
          </tbody>
      </table>
  </div>
