# Agentic Developer Portal 🤖

An AI-native Developer Portal that enables developers to interact with repositories, trigger AI-powered automation, and monitor real-time agent activity in real-time. This project showcases a modern approach to developer experience design with mock data and simulated agent execution.

## 📋 Overview

The Agentic Developer Portal is a React + TypeScript application that demonstrates how developers can:
- Browse and search repositories
- View repository insights and metadata
- Trigger AI-powered agent tasks (refactoring, testing, dependency updates, etc.)
- Monitor agent progress with real-time streaming logs
- Retry failed tasks with a detailed information modal

## ✨ Features

### 1. **Repository Management**
- 📂 Mocked list of repositories with metadata
- 🔍 Search and filter by name, language, and status
- 👁️ Select repositories to view details

### 2. **Repository Insights**
- 📊 Repository metadata (stars, forks, issues, PRs)
- 🏷️ Technology stack and language distribution
- 📈 Activity metrics and contributor information
- ⚡ Recent commits and branch information

### 3. **Agent Task Execution**
- 🤖 Trigger multiple types of AI agent tasks:
  - Code refactoring
  - Automated testing
  - Dependency scanning & updates
  - Security vulnerability analysis
  - Documentation generation
  - PR creation

### 4. **Real-time Monitoring**
- 📡 Simulated streaming logs with agent activity
- ⏱️ Status progression: Pending → Running → Success/Failure
- 🔄 Retry capability for failed tasks
- 📋 Detailed modal showing full task execution details

## 🏗️ Project Structure

```
agentic-dev-portal/
├── src/
│   ├── components/
│   │   ├── RepositoryList.tsx          # Repository list with search
│   │   ├── RepositoryOverview.tsx      # Repo details and metadata
│   │   ├── AgentExecutionPanel.tsx     # Agent task execution UI
│   │   ├── AgentStreamingLogs.tsx      # Real-time log display
│   │   ├── TaskDetailsModal.tsx        # Task details & retry
│   │   └── SearchBar.tsx               # Reusable search component
│   ├── hooks/
│   │   ├── useAgentExecution.ts        # Agent execution logic
│   │   └── useDebounce.ts              # Search debouncing
│   ├── services/
│   │   ├── mockData.ts                 # Mock repositories & tasks
│   │   └── agentService.ts             # Agent simulation service
│   ├── types/
│   │   └── index.ts                    # TypeScript interfaces
│   ├── App.tsx                         # Main application
│   ├── main.tsx                        # Entry point
│   └── index.css                       # Global styles
├── docs/
│   ├── README.md                       # (this file)
│   ├── SETUP.md                        # Setup & installation guide
│   ├── ARCHITECTURE.md                 # Technical architecture
│   ├── UX_DESIGN.md                    # UX decisions & wireframes
│   └── COMPONENTS.md                   # Component documentation
├── public/
│   └── index.html                      # HTML template
├── vite.config.ts                      # Vite configuration
├── tsconfig.json                       # TypeScript configuration
├── eslint.config.mjs                   # ESLint configuration
└── package.json                        # Project dependencies
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18.x or higher
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/anusha-payidiparthi/agentic-dev-portal.git
   cd agentic-dev-portal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

## 🔨 Development Commands

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Lint code
npm run lint

# Type check
npm run type-check
```

## 📚 Documentation

- [**SETUP.md**](./docs/SETUP.md) - Detailed setup and installation instructions
- [**ARCHITECTURE.md**](./docs/ARCHITECTURE.md) - Technical architecture and design patterns
- [**UX_DESIGN.md**](./docs/UX_DESIGN.md) - UX decision rationale and wireframes
- [**COMPONENTS.md**](./docs/COMPONENTS.md) - Component API and usage guide

## 🎨 UI/UX Design

The application follows a clean, modern design with:
- **Responsive Layout** - Works on desktop and tablet screens
- **Intuitive Navigation** - Clear workflow from repo selection to agent execution
- **Real-time Feedback** - Streaming logs and status updates
- **Error Handling** - User-friendly error messages and retry options
- **Accessibility** - Semantic HTML and ARIA labels

See [UX_DESIGN.md](./docs/UX_DESIGN.md) for detailed design decisions and wireframes.

## 🤖 Mock Data

The application uses comprehensive mock data for:
- 12 sample repositories with realistic metadata
- 5 different types of AI agent tasks
- Simulated streaming logs with realistic agent behavior
- Mock status transitions and completion scenarios

See [mockData.ts](./src/services/mockData.ts) for the data structure.

## 🔌 Agent Task Types

1. **Code Refactoring** - Analyzes and suggests code improvements
2. **Test Generation** - Creates comprehensive test suites
3. **Dependency Scanning** - Identifies and updates dependencies
4. **Security Analysis** - Scans for vulnerabilities
5. **Documentation** - Auto-generates documentation
6. **PR Creation** - Automates PR creation with changes

## 💻 Tech Stack

- **React 18** - UI library
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool
- **Lucide React** - Icon library
- **CSS3** - Styling (no external CSS framework)

## 🎯 Key Features Demo

### 1. Repository Selection
- Search and filter repositories
- View repository metadata at a glance
- Select a repository to view details

### 2. Task Execution
- Click "Run Agent Task" to start an agent
- Select task type from dropdown
- Monitor progress with streaming logs

### 3. Real-time Monitoring
- Watch logs stream in real-time
- See status updates (pending, running, success, failure)
- View execution time and resource usage

### 4. Error Recovery
- Retry failed tasks
- View detailed error information
- Access task execution details in modal

## 🧪 Mock Agent Behavior

The application simulates realistic agent behavior:
- Random task duration (2-8 seconds)
- Realistic log messages
- Status transitions (pending → running → complete)
- Random success/failure outcomes (80% success rate)
- Proper error handling and recovery

## 📱 Responsive Design

- Desktop (1920px+): Full sidebar layout
- Tablet (768px - 1919px): Collapsible sidebar
- Mobile (< 768px): Stack layout (future enhancement)

## 🔐 Security Considerations

- No sensitive data in mock repositories
- All data is client-side only
- No external API calls in this demo
- XSS protection through React's built-in sanitization

## 🚀 Future Enhancements

- [ ] Backend integration with real GitHub API
- [ ] WebSocket support for true real-time logs
- [ ] User authentication and multi-project support
- [ ] Custom agent task definitions
- [ ] Execution history and analytics
- [ ] Dark mode theme
- [ ] Mobile responsive design
- [ ] Export/share task results
- [ ] Webhook integration
- [ ] Notification system

## 📝 Contributing

This is a take-home exercise project. For contributions:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Anusha Payidiparthi**
- GitHub: [@anusha-payidiparthi](https://github.com/anusha-payidiparthi)

## 🙋 Support

If you encounter issues or have questions:

1. Check [SETUP.md](./docs/SETUP.md) for common issues
2. Review [ARCHITECTURE.md](./docs/ARCHITECTURE.md) for technical details
3. Open an issue on GitHub

---

**Happy coding! 🎉**
