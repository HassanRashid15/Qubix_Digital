'use client'

import React, { useState, useEffect } from 'react'
import { Layout } from '@/components/admin/Layout'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'

export default function AdminPage() {
  const { user, loading, isAuthenticated } = useAuth()
  const router = useRouter()
  const [stats, setStats] = useState({
    projects: 0,
    services: 0,
    blogPosts: 0,
    teamMembers: 0,
    contactSubmissions: 0,
    newsletterSubscribers: 0,
  })

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/auth/signin')
    }
  }, [loading, isAuthenticated, router])

  useEffect(() => {
    if (isAuthenticated) {
      // Fetch admin stats
      fetchStats()
    }
  }, [isAuthenticated])

  const fetchStats = async () => {
    try {
      // Fetch stats from API
      const response = await fetch('/api/admin/stats')
      if (response.ok) {
        const data = await response.json()
        setStats(data)
      }
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back, {user?.email}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatCard title="Projects" value={stats.projects} icon="📁" href="/admin/projects" />
          <StatCard title="Services" value={stats.services} icon="⚡" href="/admin/services" />
          <StatCard title="Blog Posts" value={stats.blogPosts} icon="📝" href="/admin/blog" />
          <StatCard title="Team Members" value={stats.teamMembers} icon="👥" href="/admin/team" />
          <StatCard title="Contact Submissions" value={stats.contactSubmissions} icon="📧" href="/admin/contact" />
          <StatCard title="Newsletter Subscribers" value={stats.newsletterSubscribers} icon="📬" href="/admin/newsletter" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RecentActivity />
          <QuickActions />
        </div>
      </div>
    </Layout>
  )
}

function StatCard({ title, value, icon, href }: { title: string; value: number; icon: string; href: string }) {
  return (
    <a
      href={href}
      className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
        </div>
        <div className="text-4xl">{icon}</div>
      </div>
    </a>
  )
}

function RecentActivity() {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
          <div>
            <p className="text-sm font-medium text-gray-900">New contact submission</p>
            <p className="text-xs text-gray-500">2 minutes ago</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
          <div>
            <p className="text-sm font-medium text-gray-900">New blog post published</p>
            <p className="text-xs text-gray-500">1 hour ago</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
          <div>
            <p className="text-sm font-medium text-gray-900">Project updated</p>
            <p className="text-xs text-gray-500">3 hours ago</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function QuickActions() {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
      <div className="space-y-3">
        <a
          href="/admin/projects/new"
          className="block w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <span className="font-medium text-gray-900">Add New Project</span>
        </a>
        <a
          href="/admin/blog/new"
          className="block w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <span className="font-medium text-gray-900">Write Blog Post</span>
        </a>
        <a
          href="/admin/settings"
          className="block w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <span className="font-medium text-gray-900">Site Settings</span>
        </a>
      </div>
    </div>
  )
}
