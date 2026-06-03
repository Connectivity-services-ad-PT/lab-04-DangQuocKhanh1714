const express = require('express');
const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    service: 'core-business', 
    timestamp: new Date().toISOString() 
  });
});

// POST /access/check
app.post('/access/check', (req, res) => {
  const { cardId, gateId, timestamp } = req.body;
  
  // Validation - missing cardId
  if (!cardId) {
    return res.status(422).json({
      type: 'https://campus.local/errors/validation',
      title: 'Validation error',
      status: 422,
      detail: 'cardId is required'
    });
  }
  
  // Validation - cardId length
  if (cardId.length < 1 || cardId.length > 50) {
    return res.status(422).json({
      type: 'https://campus.local/errors/validation',
      title: 'Validation error',
      status: 422,
      detail: 'cardId must be between 1 and 50 characters'
    });
  }
  
  // Business logic: ALLOW for CARD_001, DENY otherwise
  const decision = cardId === 'CARD_001' ? 'ALLOW' : 'DENY';
  const reasonCode = decision === 'ALLOW' ? 'VALID_CARD' : 'CARD_NOT_FOUND';
  
  res.json({
    decision: decision,
    reasonCode: reasonCode,
    policyId: 'POL_ACCESS_EMPLOYEE',
    evaluatedAt: new Date().toISOString(),
    traceId: `trace-${Date.now()}`
  });
});

// GET /policies/access/{policyId}
app.get('/policies/access/:policyId', (req, res) => {
  const { policyId } = req.params;
  
  if (policyId === 'INVALID_POLICY') {
    return res.status(404).json({
      type: 'https://campus.local/errors/not-found',
      title: 'Policy not found',
      status: 404,
      detail: `Policy ${policyId} does not exist`
    });
  }
  
  res.json({
    policyId: policyId,
    name: 'Employee Access Policy',
    effect: 'ALLOW',
    priority: 10,
    description: 'Allow employees to access during working hours'
  });
});

// GET /decisions/{decisionId}
app.get('/decisions/:decisionId', (req, res) => {
  const { decisionId } = req.params;
  
  res.json({
    decisionId: decisionId,
    policyId: 'POL_ACCESS_EMPLOYEE',
    subjectId: 'CARD_001',
    decision: 'ALLOW',
    timestamp: new Date().toISOString(),
    gateId: 'GATE_A01'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Core Business API running on port ${PORT}`);
});