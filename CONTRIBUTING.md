# Contributing to Orbix

Thank you for your interest in contributing to Orbix! This document provides guidelines and instructions for contributing to the project.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Testing Guidelines](#testing-guidelines)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)

## 🤝 Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community
- Show empathy towards other community members

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Git

### Setup

1. Fork the repository
2. Clone your fork:
```bash
git clone https://github.com/yourusername/orbix.git
cd orbix
```

3. Install dependencies:
```bash
npm install
```

4. Create a feature branch:
```bash
git checkout -b feature/your-feature-name
```

5. Make your changes and test them:
```bash
npm run dev
npm test
npm run lint
npm run typecheck
```

## 🔄 Development Workflow

### Branch Naming

Use the following branch naming conventions:

- `feature/` - New features
- `bugfix/` - Bug fixes
- `hotfix/` - Critical production fixes
- `refactor/` - Code refactoring
- `docs/` - Documentation updates
- `test/` - Test additions or updates

Examples:
- `feature/add-dark-mode`
- `bugfix/fix-navigation-issue`
- `refactor/optimize-image-loading`

### Making Changes

1. Write clear, descriptive commit messages (see [Commit Guidelines](#commit-guidelines))
2. Include tests for new functionality
3. Update documentation as needed
4. Ensure all tests pass
5. Run linting and type checking

## 📐 Coding Standards

### TypeScript

- Use TypeScript for all new code
- Avoid `any` types - use proper typing
- Use interfaces for object shapes
- Use type aliases for unions and primitives
- Enable strict mode checks

### React

- Use functional components with hooks
- Follow the Rules of Hooks
- Use TypeScript for props
- Keep components small and focused
- Use proper key props for lists

### Styling

- Use TailwindCSS for styling
- Follow the existing design system
- Use responsive design patterns
- Ensure accessibility (ARIA attributes, keyboard navigation)

### File Organization

- Keep related files together
- Use index files for exports
- Follow the existing directory structure
- Use descriptive file names

## 🧪 Testing Guidelines

### Writing Tests

- Write tests for all new features
- Test both happy paths and error cases
- Use descriptive test names
- Mock external dependencies
- Keep tests independent

### Test Structure

```typescript
describe('ComponentName', () => {
  describe('when user does X', () => {
    it('should do Y', () => {
      // Arrange
      // Act
      // Assert
    })
  })
})
```

### Running Tests

```bash
npm test                    # Run all tests
npm run test:watch         # Watch mode
npm run test:coverage      # With coverage
```

## 📝 Commit Guidelines

### Commit Message Format

Follow the Conventional Commits specification:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Test additions/changes
- `chore`: Build process or auxiliary tool changes
- `perf`: Performance improvements
- `ci`: CI/CD changes

### Examples

```
feat(auth): add OAuth login support

Implement OAuth authentication with Google and GitHub providers.
Includes new components and API routes.

Closes #123
```

```
fix(search): handle empty query gracefully

Prevents error when search query is empty by returning empty results
instead of throwing an error.
```

## 🔄 Pull Request Process

### Before Submitting

1. Update documentation
2. Add/update tests
3. Ensure all tests pass
4. Run linting and type checking
5. Rebase your branch on the latest main

### PR Description Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tests added/updated
- [ ] All tests pass

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings generated
- [ ] Tests added/updated
- [ ] All tests passing
```

### Review Process

1. Automated checks must pass
2. At least one maintainer approval required
3. Address all review comments
4. Update PR as needed
5. Squash and merge when approved

## 🐛 Reporting Bugs

### Bug Report Template

```markdown
## Description
Clear description of the bug

## Steps to Reproduce
1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

## Expected Behavior
What you expected to happen

## Screenshots
If applicable, add screenshots

## Environment
- OS: [e.g. Windows 10]
- Browser: [e.g. Chrome 90]
- Node version: [e.g. 18.0.0]

## Additional Context
Any other context about the problem
```

## 💡 Feature Requests

### Feature Request Template

```markdown
## Problem Description
Clear description of the problem

## Proposed Solution
Describe the solution you'd like

## Alternatives
Describe any alternative solutions or features you've considered

## Additional Context
Any other context or screenshots
```

## 📚 Documentation

- Update README.md for user-facing changes
- Update inline code comments
- Add JSDoc comments for public APIs
- Update CONTRIBUTING.md for process changes

## ❓ Questions?

If you have questions about contributing, please:
- Open an issue with the "question" label
- Contact maintainers directly
- Join our community discussions

## 🙏 Thank You

Thank you for contributing to Orbix! Your contributions help make this project better for everyone.
