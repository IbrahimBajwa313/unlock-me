"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { MessageCircle, Check, Clock, X } from "lucide-react"

const transactions = [
  { id: 1, user: "John D.", file: "Product Photo.jpg", amount: 50, status: "completed", time: "2 hours ago" },
  { id: 2, user: "Sarah M.", file: "Tutorial Video.mp4", amount: 100, status: "pending", time: "5 hours ago" },
  { id: 3, user: "Mike R.", file: "Design Template.docx", amount: 25, status: "completed", time: "1 day ago" },
  { id: 4, user: "Lisa K.", file: "Product Photo.jpg", amount: 50, status: "failed", time: "2 days ago" },
  { id: 5, user: "Tom B.", file: "Tutorial Video.mp4", amount: 100, status: "completed", time: "3 days ago" },
]

const statusConfig = {
  completed: { icon: Check, color: "text-green-600", bg: "bg-green-100" },
  pending: { icon: Clock, color: "text-yellow-600", bg: "bg-yellow-100" },
  failed: { icon: X, color: "text-red-600", bg: "bg-red-100" },
}

export default function TransactionsPage() {
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto px-0">
        <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-[#EFF6FF] rounded-lg flex items-center justify-center">
            <MessageCircle className="w-4 h-4 md:w-5 md:h-5 text-[#2563EB]" />
          </div>
          <h1 className="text-lg md:text-2xl font-semibold text-gray-900">Recent Transactions</h1>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="divide-y divide-gray-100">
            {transactions.map((tx) => {
              const status = statusConfig[tx.status as keyof typeof statusConfig]
              const StatusIcon = status.icon
              return (
                <div
                  key={tx.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-3 md:p-4 hover:bg-gray-50 transition-colors gap-3 sm:gap-4"
                >
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 font-medium text-sm md:text-base flex-shrink-0">
                      {tx.user.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-gray-900 text-sm md:text-base">{tx.user}</p>
                      <p className="text-xs md:text-sm text-gray-500 truncate">Purchased {tx.file}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 md:gap-6 ml-11 sm:ml-0">
                    <div
                      className={`flex items-center gap-1 md:gap-1.5 px-2 md:px-2.5 py-0.5 md:py-1 rounded-full ${status.bg}`}
                    >
                      <StatusIcon className={`w-3 h-3 md:w-3.5 md:h-3.5 ${status.color}`} />
                      <span className={`text-[10px] md:text-xs font-medium capitalize ${status.color}`}>
                        {tx.status}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900 text-sm md:text-base">Rs {tx.amount.toFixed(2)}</p>
                      <p className="text-[10px] md:text-xs text-gray-500">{tx.time}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
