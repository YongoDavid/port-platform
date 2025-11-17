'use client'

import { CheckCircle, Clock } from 'lucide-react'
import Link from 'next/link'

interface ApplicationStatusProps {
  status: 'review' | 'approved'
  data?: any
  onApprove?: () => void
}

export function ApplicationStatus({ status, data, onApprove }: ApplicationStatusProps) {
  if (status === 'approved') {
    return (
      <div className="card-gradient p-8 text-center">
        <div className="mb-6 flex justify-center">
          <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-secondary" />
          </div>
        </div>
        <h2 className="text-2xl font-bold mb-2">Application Approved!</h2>
        <p className="text-muted-foreground mb-6">
          Your credit line of ${data?.creditAmount.toLocaleString() || '$5,000'} has been approved
        </p>
        <div className="p-4 bg-secondary/10 border border-secondary/30 rounded-lg mb-6">
          <p className="text-sm text-foreground">
            <span className="font-semibold">Credit Limit:</span> ${data?.creditAmount.toLocaleString() || '$5,000'}
          </p>
          <p className="text-sm text-foreground mt-2">
            <span className="font-semibold">Interest Rate:</span> 5.99% - 12.99% APR
          </p>
          <p className="text-sm text-foreground mt-2">
            <span className="font-semibold">Status:</span> Active
          </p>
        </div>
        <Link
          href="/dashboard"
          className="inline-block px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-colors"
        >
          Go to Dashboard
        </Link>
      </div>
    )
  }

  return (
    <div className="card-gradient p-8">
      <div className="mb-6 flex justify-center">
        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center animate-pulse">
          <Clock className="w-8 h-8 text-primary" />
        </div>
      </div>
      <h2 className="text-2xl font-bold text-center mb-2">Application Under Review</h2>
      <p className="text-muted-foreground text-center mb-8">
        We're reviewing your application. This usually takes 1-5 minutes.
      </p>

      <div className="space-y-4 mb-8">
        <div className="p-4 bg-muted/40 rounded-lg border border-border">
          <p className="text-sm text-muted-foreground">Credit Amount Requested</p>
          <p className="text-xl font-bold mt-1">${data?.creditAmount.toLocaleString()}</p>
        </div>
        <div className="p-4 bg-muted/40 rounded-lg border border-border">
          <p className="text-sm text-muted-foreground">Annual Income</p>
          <p className="text-xl font-bold mt-1">${data?.annualIncome.toLocaleString()}</p>
        </div>
        <div className="p-4 bg-muted/40 rounded-lg border border-border">
          <p className="text-sm text-muted-foreground">Credit Score</p>
          <p className="text-xl font-bold mt-1">{data?.creditScore}</p>
        </div>
      </div>

      <button
        onClick={onApprove}
        className="w-full py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-colors"
      >
        Approve Instantly
      </button>
    </div>
  )
}
