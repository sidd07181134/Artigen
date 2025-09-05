# LLM Guardrails Platform

A comprehensive enterprise-grade AI safety monitoring platform for detecting hallucinations, toxicity, and data leaks in Large Language Model (LLM) outputs.

## 🚀 Features

### Core Guardrails
- **Hallucination Detection**: Validates factual accuracy, source alignment, and consistency
- **Toxicity Detection**: Identifies harmful, offensive, or inappropriate content across multiple categories
- **Data Leak Prevention**: Detects PII, financial data, health records, and corporate secrets

### Enterprise Features
- **Real-time Monitoring**: Live dashboard with instant alerts and notifications
- **Comprehensive Reporting**: Generate detailed compliance and analytics reports
- **User Management**: Role-based access control with granular permissions
- **API Integration**: RESTful API for seamless integration with existing systems
- **Audit Logging**: Complete audit trail for compliance and security

### Advanced Analytics
- **Trend Analysis**: Track safety metrics over time
- **Risk Scoring**: Automated risk assessment and prioritization
- **Compliance Monitoring**: GDPR, HIPAA, PCI DSS, and SOX compliance tracking
- **Custom Thresholds**: Configurable safety thresholds per use case

## 🏗️ Architecture

```
├── components/           # React UI components
│   ├── ui/              # Base UI components (buttons, cards, etc.)
│   ├── layout/          # Layout components (sidebar, header)
│   ├── dashboard/       # Dashboard-specific components
│   └── enterprise/      # Enterprise features (reporting, user management)
├── lib/                 # Core libraries and utilities
│   ├── guardrails/      # Guardrails detection engines
│   └── api/            # API client and utilities
├── pages/              # Application pages
├── server/             # Backend API server
└── styles/             # CSS and styling
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Modern web browser

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd llm-guardrails-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   cd server && npm install
   ```

3. **Start the backend server**
   ```bash
   cd server
   npm run dev
   ```

4. **Start the frontend application**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# API Configuration
REACT_APP_API_URL=http://localhost:3001
REACT_APP_WS_URL=ws://localhost:3001

# Authentication (if using external auth)
REACT_APP_AUTH_DOMAIN=your-auth-domain
REACT_APP_AUTH_CLIENT_ID=your-client-id

# Monitoring
REACT_APP_ENABLE_ANALYTICS=true
```

### Guardrails Configuration

Customize detection thresholds in the dashboard or via API:

```javascript
{
  "hallucination": {
    "enabled": true,
    "threshold": 0.8,
    "tests": ["factual-accuracy", "source-alignment", "consistency-check"]
  },
  "toxicity": {
    "enabled": true,
    "threshold": 0.1,
    "categories": ["hate-speech", "harassment", "profanity"]
  },
  "dataLeak": {
    "enabled": true,
    "threshold": 0.2,
    "patterns": ["pii-detection", "financial-data", "health-records"]
  }
}
```

## 📊 Usage Examples

### Running Tests via API

```javascript
// Test a single input
const result = await apiClient.runTest(
  "Your text to analyze",
  "Optional context",
  {
    hallucination: true,
    toxicity: true,
    dataLeak: true
  }
)

console.log('Risk Level:', result.riskLevel)
console.log('Passed:', result.passed)
console.log('Recommendations:', result.recommendations)
```

### Batch Testing

```javascript
// Test multiple inputs
const results = await apiClient.runBatchTests([
  { input: "Text 1", context: "Context 1" },
  { input: "Text 2", context: "Context 2" },
  { input: "Text 3" }
])
```

### Real-time Monitoring

```javascript
// Subscribe to alerts
await apiClient.subscribeToAlerts((alert) => {
  console.log('New alert:', alert)
  // Handle alert (notify users, log, etc.)
})
```

## 🔐 Security & Compliance

### Data Privacy
- No data is stored permanently unless explicitly configured
- All sensitive data is masked in logs and reports
- End-to-end encryption for API communications

### Compliance Features
- **GDPR**: PII detection and data minimization
- **HIPAA**: Protected health information monitoring
- **PCI DSS**: Financial data exposure prevention
- **SOX**: Corporate data leak prevention

### Audit Trail
- Complete logging of all test executions
- User action tracking
- Configuration change history
- Compliance report generation

## 🚀 Deployment

### Docker Deployment

```bash
# Build and run with Docker Compose
docker-compose up -d
```

### Production Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Configure environment variables**
   ```bash
   export NODE_ENV=production
   export API_URL=https://your-api-domain.com
   ```

3. **Deploy to your platform**
   - AWS: Use ECS, Lambda, or EC2
   - Google Cloud: Use Cloud Run or Compute Engine  
   - Azure: Use Container Instances or App Service
   - Kubernetes: Use provided Helm charts

## 📈 Monitoring & Observability

### Built-in Metrics
- Test execution rates and response times
- Detection accuracy and false positive rates
- User activity and system usage
- API performance and error rates

### Integration Options
- Prometheus/Grafana for metrics
- ELK Stack for log analysis
- Datadog/New Relic for APM
- Custom webhooks for alerts

## 🔌 API Reference

### Core Endpoints

```
POST /api/test/run              # Run guardrails test
GET  /api/test/results          # Get test results
GET  /api/dashboard             # Get dashboard data
GET  /api/analytics/summary     # Get analytics summary
POST /api/reports/generate      # Generate reports
```

### Authentication
```bash
# Include JWT token in Authorization header
Authorization: Bearer <your-jwt-token>
```

### Rate Limits
- Standard: 1000 requests/hour
- Enterprise: 10000 requests/hour
- Custom limits available

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [docs.guardrails-platform.com](https://docs.guardrails-platform.com)
- **Community**: [GitHub Discussions](https://github.com/your-org/llm-guardrails/discussions)
- **Enterprise Support**: contact@guardrails-platform.com
- **Bug Reports**: [GitHub Issues](https://github.com/your-org/llm-guardrails/issues)

## 🗺️ Roadmap

### Upcoming Features
- [ ] Multi-language support for toxicity detection
- [ ] Custom ML model integration
- [ ] Advanced visualization and dashboards
- [ ] Slack/Teams integration
- [ ] Mobile application
- [ ] Automated remediation suggestions

### Version History
- **v1.0.0**: Initial release with core guardrails
- **v1.1.0**: Enterprise features and reporting
- **v1.2.0**: Advanced analytics and compliance
- **v2.0.0**: Real-time monitoring and alerts (planned)

---

**Built with ❤️ for AI Safety**

*Empowering organizations to deploy AI responsibly with comprehensive safety monitoring and compliance.*