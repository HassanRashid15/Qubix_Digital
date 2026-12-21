import '@testing-library/jest-dom'

// Mock Next.js router
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      push: jest.fn(),
      replace: jest.fn(),
      prefetch: jest.fn(),
      back: jest.fn(),
      pathname: '/',
      query: {},
      asPath: '/',
    }
  },
  usePathname() {
    return '/'
  },
  useSearchParams() {
    return new URLSearchParams()
  },
}))

// Mock Next.js image component
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...props} />
  },
}))

// Mock GSAP
jest.mock('gsap', () => ({
  context: jest.fn(() => ({
    revert: jest.fn(),
  })),
  set: jest.fn(),
  timeline: jest.fn(() => ({
    to: jest.fn().mockReturnThis(),
    fromTo: jest.fn().mockReturnThis(),
    from: jest.fn().mockReturnThis(),
    eventCallback: jest.fn().mockReturnThis(),
    play: jest.fn(),
    kill: jest.fn(),
  })),
  to: jest.fn(),
  killTweensOf: jest.fn(),
}))
