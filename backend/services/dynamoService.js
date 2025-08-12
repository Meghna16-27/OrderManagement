const AWS = require('aws-sdk');
const dynamoDb = new AWS.DynamoDB.DocumentClient();
const TABLE_NAME = process.env.DYNAMODB_TABLE_NAME;

exports.saveOrder = async (order) => {
  const params = {
    TableName: TABLE_NAME,
    Item: order,
  };
  await dynamoDb.put(params).promise();
};

exports.getOrder = async (orderId) => {
  const params = {
    TableName: TABLE_NAME,
    Key: { orderId },
  };
  const result = await dynamoDb.get(params).promise();
  return result.Item;
};

exports.listOrders = async () => {
  const params = { TableName: TABLE_NAME };
  const result = await dynamoDb.scan(params).promise();
  return result.Items;
};
