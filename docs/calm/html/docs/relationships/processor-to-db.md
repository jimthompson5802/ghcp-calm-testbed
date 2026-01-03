---
id: processor-to-db
title: Processor To Db
---

## Details
<div className="table-container">
| Field               | Value                    |
|---------------------|--------------------------|
| **Unique ID**       | processor-to-db                   |
| **Description**      |  Stores transaction records and retrieves transaction history from   |
</div>

## Related Nodes
```mermaid
graph TD;
payment-processor -- Connects --> transaction-db;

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
                  <b>Connection Pool Size</b>
              </td>
              <td>
                  50
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Connection Timeout</b>
              </td>
              <td>
                  30 seconds
                      </td>
          </tr>
          </tbody>
      </table>
  </div>
