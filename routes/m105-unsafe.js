// M105 test file: deliberately unsafe so the SourceBastion check has something to find.
const express = require('express')
const { exec } = require('child_process')
const app = express()

app.get('/ping', (req, res) => {
  exec('ping -c 1 ' + req.query.host, (err, stdout) => res.send(stdout))
})

app.get('/calc', (req, res) => {
  res.send(String(eval(req.query.expression)))
})
// rerun
