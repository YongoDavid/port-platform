'use client'

import { mockTransactions } from '@/lib/mock-data'
import { DataTable } from './data-table'
import { ArrowUpRight, ArrowDownLeft, ArrowDownUp } from 'lucide-react'

export function TransactionHistory() {
  const getIcon = (type: string) => {
    switch (type) {
      case 'BUY':
        return <ArrowDownLeft className="w-4 h-4 text-destructive" />
      case 'SELL':
        return <ArrowUpRight className="w-4 h-4 text-secondary" />
      default:
        return <ArrowDownUp className="w-4 h-4 text-primary" />
    }
  }

  const columns = [
    {
      header: 'Type',
      accessor: 'type' as const,
      cell: (value: string) => (
        <div className="flex items-center gap-2">
          {getIcon(value)}
          <span className="font-medium">{value}</span>
        </div>
      ),
    },
    {
      header: 'Amount',
      accessor: 'total' as const,
      cell: (value: number) => `$${value.toLocaleString('en-US', { maximumFractionDigits: 2 })}`,
      align: 'right' as const,
    },
    {
      header: 'Date',
      accessor: 'date' as const,
    },
    {
      header: 'Status',
      accessor: 'status' as const,
      cell: (value: string) => (
        <span className="text-xs bg-secondary/20 text-secondary px-2 py-1 rounded">
          {value}
        </span>
      ),
    },
  ]

  return (
    <div className="card-gradient p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Transaction History</h2>
        <a href="#" className="text-primary text-sm hover:underline">
          Export
        </a>
      </div>
      <DataTable columns={columns} data={mockTransactions} rowKey="id" />
    </div>
  )
}
