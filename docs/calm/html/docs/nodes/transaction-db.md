---
id: transaction-db
title: Transaction Database
---

## Details
<div className="table-container">
| Field               | Value                    |
|---------------------|--------------------------|
| **Unique ID**       | transaction-db                   |
| **Node Type**       | database             |
| **Name**            | Transaction Database                 |
| **Description**     | PostgreSQL database storing all payment transaction records and audit logs          |

</div>

## Interfaces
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
                        <b>UniqueId</b>
                    </td>
                    <td>
                        db-connection
                            </td>
                </tr>
                <tr>
                    <td>
                        <b>AdditionalProperties</b>
                    </td>
                    <td>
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
                                        <b>Host</b>
                                    </td>
                                    <td>
                                        txn-db.internal.local
                                            </td>
                                </tr>
                                <tr>
                                    <td>
                                        <b>Port</b>
                                    </td>
                                    <td>
                                        5432
                                            </td>
                                </tr>
                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>
                </tbody>
            </table>
        </div>


## Related Nodes
```mermaid
graph TD;
transaction-db[transaction-db]:::highlight;
payment-processor -- Connects --> transaction-db;
fraud-detection -- Connects --> transaction-db;
classDef highlight fill:#f2bbae;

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
                  <b>Version</b>
              </td>
              <td>
                  PostgreSQL 15
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Storage</b>
              </td>
              <td>
                  2TB SSD
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Backup Frequency</b>
              </td>
              <td>
                  15 minutes
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Retention Period</b>
              </td>
              <td>
                  7 years
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Owner</b>
              </td>
              <td>
                  Database Team
                      </td>
          </tr>
          </tbody>
      </table>
  </div>
