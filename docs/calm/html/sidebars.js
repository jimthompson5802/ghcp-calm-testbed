module.exports = {
    docs: [
        {
            type: 'doc',
            id: 'index',
            label: 'Home',
        },
        {
            type: 'category',
            label: 'Nodes',
            items: [
                'nodes/customer',
                'nodes/payment-gateway',
                'nodes/fraud-detection',
                'nodes/payment-processor',
                'nodes/transaction-db',
                'nodes/notification-service'
            ],
        },
        {
            type: 'category',
            label: 'Relationships',
            items: [
                'relationships/customer-to-gateway',
                'relationships/gateway-to-fraud',
                'relationships/gateway-to-processor',
                'relationships/processor-to-db',
                'relationships/fraud-to-db',
                'relationships/gateway-to-notification'
            ],
        },
        {
            type: 'category',
            label: 'Flows',
            items: [
                'flows/successful-payment-flow',
                'flows/fraud-rejection-flow'
            ],
        }
    ]
};
