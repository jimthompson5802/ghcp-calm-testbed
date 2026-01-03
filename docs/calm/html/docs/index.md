---
id: index
title: Welcome to CALM Documentation
sidebar_position: 1
slug: /
---

# Welcome to CALM Documentation

This documentation is generated from the **CALM Architecture-as-Code** model.

## High Level Architecture
```mermaid
C4Deployment

    Deployment_Node(deployment, "Architecture", ""){
        Person(customer, "Customer", "External customer initiating payment transactions")
        Container(payment-gateway, "Payment Gateway", "", "API gateway that receives payment requests from customers and orchestrates the payment flow")
        Container(fraud-detection, "Fraud Detection Service", "", "Real-time fraud detection and risk assessment service using machine learning models")
        Container(payment-processor, "Payment Processor", "", "Core service that processes approved payment transactions and communicates with external payment networks")
        Container(transaction-db, "Transaction Database", "", "PostgreSQL database storing all payment transaction records and audit logs")
        Container(notification-service, "Notification Service", "", "Service that sends payment confirmation and failure notifications to customers via email and SMS")
    }

    Rel(customer,payment-gateway,"Interacts With")
    Rel(payment-gateway,fraud-detection,"Connects To")
    Rel(payment-gateway,payment-processor,"Connects To")
    Rel(payment-processor,transaction-db,"Connects To")
    Rel(fraud-detection,transaction-db,"Connects To")
    Rel(payment-gateway,notification-service,"Connects To")

    UpdateLayoutConfig($c4ShapeInRow="3", $c4BoundaryInRow="2")
```
## Nodes
    - [Customer](nodes/customer)
    - [Payment Gateway](nodes/payment-gateway)
    - [Fraud Detection Service](nodes/fraud-detection)
    - [Payment Processor](nodes/payment-processor)
    - [Transaction Database](nodes/transaction-db)
    - [Notification Service](nodes/notification-service)

## Relationships
    - [Customer To Gateway](relationships/customer-to-gateway)
    - [Gateway To Fraud](relationships/gateway-to-fraud)
    - [Gateway To Processor](relationships/gateway-to-processor)
    - [Processor To Db](relationships/processor-to-db)
    - [Fraud To Db](relationships/fraud-to-db)
    - [Gateway To Notification](relationships/gateway-to-notification)


## Flows
    - [Successful Payment Flow](flows/successful-payment-flow)
    - [Fraud Rejection Flow](flows/fraud-rejection-flow)

## Controls
  _No Controls defined._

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
                  1.0.0
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Created By</b>
              </td>
              <td>
                  Architecture Team
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Created Date</b>
              </td>
              <td>
                  2026-01-03
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Environment</b>
              </td>
              <td>
                  production
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Business Domain</b>
              </td>
              <td>
                  Financial Services
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Criticality</b>
              </td>
              <td>
                  high
                      </td>
          </tr>
          </tbody>
      </table>
  </div>

## Adrs
  _No Adrs defined._
