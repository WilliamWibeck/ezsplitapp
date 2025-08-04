const { getDataConnect, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'default',
  service: 'ezsplit',
  location: 'us-central1'
};
exports.connectorConfig = connectorConfig;

