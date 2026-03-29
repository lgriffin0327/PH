import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import OfficeSidebar from './OfficeSidebar'

export const metadata = {
  title: "The Office — Pastor's Heart",
}

export default async function OfficeLayout({
  children,
}: {
  children: React.ReactNode
}) {
  try {
    const { sessionClaims } = auth()
    const role = (sessionClaims?.publicMetadata as Record<string, unknown>)?.role
    if (role !== 'admin') {
      redirect('/dashboard')
    }
  } catch {
    // If Clerk is not configured, allow access in development
    if (process.env.NODE_ENV === 'production') {
      redirect('/dashboard')
    }
  }

  return (
    <div className="flex min-h-screen bg-[#0f1720]">
      <OfficeSidebar />
      <main className="flex-1 md:ml-60 p-4 md:p-6">
        {children}
      </main>
    </div>
  )
}
