const AWS = require('aws-sdk');
const sns = new AWS.SNS();

exports.publishOrderNotification = async (order) => {
  const message = `New order created: ${order.orderId} by ${order.customerName}`;
  const params = {
    Message: message,
    TopicArn: process.env.SNS_TOPIC_ARN,
  };
  await sns.publish(params).promise();
};
