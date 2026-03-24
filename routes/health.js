var express = require('express');

var router = express.Router();

router.get('/', function healthCheck(req, res) {
  res.status(200).json({ status: 'ok' });
});

module.exports = router;
